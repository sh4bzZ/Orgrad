
import { PGlite } from "https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js";

// PGlite runs inside this browser tab. IndexedDB keeps the database between reloads
// for the same browser profile + origin. It is not a shared/server database.
const DATABASE_DIR = "idb://orgrad-local-v1";
const BACKEND_SCHEMA_URL = new URL("/src/backend/db/schema.sql", import.meta.url);
const FRONTEND_SCHEMA_URL = new URL("/src/frontend/scripts/schema.sql", import.meta.url);
const DEMO_SEED_URL = new URL("/src/frontend/scripts/seed.sql", import.meta.url);

const REQUIRED_TABLES = [
  "person", "student", "employee", "alumnus", "department", "staff", "faculty",
  "studentassistant", "graduatestudent", "undergraduatestudent", "degreeprogram",
  "degreehistory", "semester", "curriculum", "course", "topic", "teaches",
  "enrollment", "teachingassistant", "researchassistant", "scorable", "assignment",
  "project", "homework", "test", "quiz", "exam", "question", "deliverable",
  "transcript", "score"
];

let db = null;
let initPromise = null;
let schemaSource = "";

export function getSchemaSource() {
  return schemaSource;
}

async function fetchSchema(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Could not load ${url.pathname} (HTTP ${response.status}).`);
  const sql = await response.text();
  if (!sql.trim()) throw new Error(`Schema file ${url.pathname} is empty.`);
  return sql;
}

async function loadSchemaSql() {
  try {
    schemaSource = "backend/db/schema.sql";
    return await fetchSchema(BACKEND_SCHEMA_URL);
  } catch (backendError) {
    try {
      schemaSource = "frontend/scripts/schema.sql (bundled fallback)";
      return await fetchSchema(FRONTEND_SCHEMA_URL);
    } catch (fallbackError) {
      throw new Error(
        `Unable to load the database schema. Expected backend/db/schema.sql or the bundled frontend/scripts/schema.sql. ` +
        `Backend schema error: ${backendError.message} Fallback error: ${fallbackError.message}`
      );
    }
  }
}

async function getPublicTables() {
  const result = await db.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    ORDER BY table_name
  `);
  return result.rows.map(row => row.table_name);
}

async function bootstrapSchema() {
  const existing = await getPublicTables();
  if (existing.length === 0) {
    const sql = await loadSchemaSql();
    // Schema DDL is executed as one transaction so a failed first install does not
    // leave a half-created schema behind.
    await db.exec("BEGIN;");
    try {
      await db.exec(sql);
      await db.exec("COMMIT;");
    } catch (error) {
      try { await db.exec("ROLLBACK;"); } catch { /* preserve the original error */ }
      throw new Error(`Schema initialization failed: ${error.message}`);
    }
    return { created: true, tables: await getPublicTables() };
  }

  const missing = REQUIRED_TABLES.filter(name => !existing.includes(name));
  if (missing.length) {
    throw new Error(
      `An existing Orgrad database is incomplete. Missing tables: ${missing.join(", ")}. ` +
      `This build does not auto-migrate existing databases. Use a new database name or add a migration.`
    );
  }
  schemaSource = "existing IndexedDB database";
  return { created: false, tables: existing };
}

async function seedDemoDataIfEmpty() {
  // Do not mix demo rows into a browser database that already contains user data.
  // Checking every Orgrad table also catches orphan-free records such as transcripts.
  const counts = [];
  for (const tableName of REQUIRED_TABLES) {
    const result = await db.query(`SELECT COUNT(*)::int AS count FROM "${tableName}"`);
    counts.push(Number(result.rows[0].count || 0));
  }
  const existingRows = counts.reduce((total, count) => total + count, 0);
  if (existingRows > 0) {
    return { inserted: false, reason: "existing-records", rowCount: existingRows };
  }

  const response = await fetch(DEMO_SEED_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Could not load the demo dataset (${DEMO_SEED_URL.pathname}, HTTP ${response.status}).`);
  }
  const seedSql = await response.text();
  if (!seedSql.trim()) throw new Error("The bundled demo dataset is empty.");

  await db.exec("BEGIN;");
  try {
    await db.exec(seedSql);
    await db.exec("COMMIT;");
  } catch (error) {
    try { await db.exec("ROLLBACK;"); } catch { /* preserve the original error */ }
    throw new Error(`Demo dataset could not be loaded: ${error.message}`);
  }
  return { inserted: true, reason: "fresh-database", rowCount: counts.reduce((a, b) => a + b, 0) };
}

export async function initializeDatabase() {
  if (!initPromise) {
    initPromise = (async () => {
      db = await PGlite.create(DATABASE_DIR);
      const activeDb = db;
      let bootstrap;
      let demoSeed;
      try {
        bootstrap = await bootstrapSchema();
        demoSeed = await seedDemoDataIfEmpty();
      } catch (error) {
        try { await activeDb.close(); } catch { /* ignore close errors during failed startup */ }
        throw error;
      }
      return {
        database: "Orgrad local PostgreSQL",
        storage: "Browser IndexedDB",
        schemaSource,
        created: bootstrap.created,
        tableCount: bootstrap.tables.length,
        seededDemoData: demoSeed.inserted,
        demoSeedReason: demoSeed.reason,
        existingRowCount: demoSeed.rowCount
      };
    })().catch(error => {
      initPromise = null;
      db = null;
      throw error;
    });
  }
  return initPromise;
}

export function isDatabaseReady() {
  return Boolean(db);
}

export async function query(sql, params = []) {
  if (!db) throw new Error("The local database is not ready yet.");
  return db.query(sql, params);
}

function value(data, key) {
  const raw = data[key];
  return raw === undefined || raw === "" ? null : raw;
}

function num(data, key) {
  const raw = value(data, key);
  if (raw === null) return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) throw new Error(`${key} must be a valid number.`);
  return parsed;
}

async function transaction(work) {
  if (!db) throw new Error("The local database is not ready yet.");
  await db.exec("BEGIN;");
  try {
    const result = await work();
    await db.exec("COMMIT;");
    return result;
  } catch (error) {
    try { await db.exec("ROLLBACK;"); } catch { /* preserve original failure */ }
    throw error;
  }
}

async function insertPerson(data) {
  const result = await db.query(`
    INSERT INTO Person (FirstName, LastName, Email, Phone, DateOfBirth, Address)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING PersonID AS id
  `, [data.FirstName, data.LastName, value(data, "Email"), value(data, "Phone"), value(data, "DateOfBirth"), value(data, "Address")]);
  return result.rows[0].id;
}

async function saveStudent(data) {
  return transaction(async () => {
    const personId = await insertPerson(data);
    await db.query(`
      INSERT INTO Student (StudID, RegistrationNumber, AdmissionDate, CurrentCGPA)
      VALUES ($1, $2, $3, $4)
    `, [personId, data.RegistrationNumber, data.AdmissionDate, num(data, "CurrentCGPA")]);
    return { id: personId, message: `Student registered (PersonID / StudID ${personId}).` };
  });
}

async function saveFaculty(data) {
  return transaction(async () => {
    const personId = await insertPerson(data);
    await db.query(`
      INSERT INTO Employee (EmpID, EmployeeNumber, HireDate, EmploymentStatus, Salary)
      VALUES ($1, $2, $3, $4, $5)
    `, [personId, data.EmployeeNumber, data.HireDate, data.EmploymentStatus, num(data, "Salary")]);
    await db.query(`
      INSERT INTO Faculty (PersonID, Specialization, OfficeNumber, AcademicRank, JobTitle, Shift)
      VALUES ($1, $2, $3, $4, $5, $6)
    `, [personId, value(data, "Specialization"), value(data, "OfficeNumber"), value(data, "AcademicRank"), value(data, "JobTitle"), value(data, "Shift")]);
    return { id: personId, message: `Faculty member created (PersonID ${personId}).` };
  });
}

async function saveStaff(data) {
  return transaction(async () => {
    const personId = await insertPerson(data);
    await db.query(`
      INSERT INTO Employee (EmpID, EmployeeNumber, HireDate, EmploymentStatus, Salary)
      VALUES ($1, $2, $3, $4, $5)
    `, [personId, data.EmployeeNumber, data.HireDate, data.EmploymentStatus, num(data, "Salary")]);
    await db.query(`
      INSERT INTO Staff (PersonID, DepartmentID, JobTitle, Shift)
      VALUES ($1, $2, $3, $4)
    `, [personId, num(data, "DepartmentID"), value(data, "JobTitle"), value(data, "Shift")]);
    return { id: personId, message: `Staff member created (PersonID ${personId}).` };
  });
}

async function saveDepartment(data) {
  const result = await db.query(`
    INSERT INTO Department (DepartmentName, DepartmentCode, OfficeLocation, ContactMail, ChairID, ChairStartDate, ChairEndDate)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING DepartmentID AS id
  `, [data.DepartmentName, data.DepartmentCode, value(data, "OfficeLocation"), value(data, "ContactMail"), num(data, "ChairID"), value(data, "ChairStartDate"), value(data, "ChairEndDate")]);
  return { id: result.rows[0].id, message: `Department created (ID ${result.rows[0].id}).` };
}

async function saveProgram(data) {
  const result = await db.query(`
    INSERT INTO DegreeProgram (DepartmentID, ProgramCode, ProgramName, TotalCreditHours, Duration)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING DegreeProgramID AS id
  `, [num(data, "DepartmentID"), data.ProgramCode, data.ProgramName, num(data, "TotalCreditHours"), value(data, "Duration")]);
  return { id: result.rows[0].id, message: `Degree program created (ID ${result.rows[0].id}).` };
}

async function saveCurriculum(data) {
  const result = await db.query(`
    INSERT INTO Curriculum (DegreeProgramID, SemesterID, Version, PrimaryBook, SecondaryBook)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING CurriculumID AS id
  `, [num(data, "DegreeProgramID"), num(data, "SemesterID"), data.Version, value(data, "PrimaryBook"), value(data, "SecondaryBook")]);
  return { id: result.rows[0].id, message: `Curriculum version created (ID ${result.rows[0].id}).` };
}

async function saveCourse(data) {
  const result = await db.query(`
    INSERT INTO Course (SemesterID, CurriculumID, PrerequisiteCourse, CourseCode, CourseName, CreditHours, Description)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING CourseID AS id
  `, [num(data, "SemesterID"), num(data, "CurriculumID"), num(data, "PrerequisiteCourse"), data.CourseCode, data.CourseName, num(data, "CreditHours"), value(data, "Description")]);
  return { id: result.rows[0].id, message: `Course created (ID ${result.rows[0].id}).` };
}

async function saveSemester(data) {
  const result = await db.query(`
    INSERT INTO Semester (SemesterName, StartDate, EndDate, SemesterStatus)
    VALUES ($1, $2, $3, $4)
    RETURNING SemesterID AS id
  `, [data.SemesterName, data.StartDate, data.EndDate, value(data, "SemesterStatus")]);
  return { id: result.rows[0].id, message: `Semester created (ID ${result.rows[0].id}).` };
}

async function saveDegreeHistory(data) {
  const result = await db.query(`
    INSERT INTO DegreeHistory (PersonID, DegreeProgramID, StartDate, EndDate)
    VALUES ($1, $2, $3, $4)
    RETURNING HistoryID AS id
  `, [num(data, "PersonID"), num(data, "DegreeProgramID"), value(data, "StartDate"), value(data, "EndDate")]);
  return { id: result.rows[0].id, message: `Student program history created (ID ${result.rows[0].id}).` };
}

async function saveEnrollment(data) {
  await db.query(`INSERT INTO Enrollment (StudID, CourseID) VALUES ($1, $2)`, [num(data, "StudID"), num(data, "CourseID")]);
  return { message: "Student enrolled in the course." };
}

async function saveTeaching(data) {
  await db.query(`INSERT INTO Teaches (PersonID, CourseID) VALUES ($1, $2)`, [num(data, "PersonID"), num(data, "CourseID")]);
  return { message: "Faculty teaching assignment created." };
}

async function createScorable(data) {
  const result = await db.query(`
    INSERT INTO Scorable (CourseID, CurriculumID, UploadedBy, TopicName, Description, DueDate, MaxMarks, Weightage)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING ScorableID AS id
  `, [num(data, "CourseID"), num(data, "CurriculumID"), num(data, "UploadedBy"), value(data, "TopicName"), value(data, "Description"), value(data, "DueDate"), num(data, "MaxMarks"), num(data, "Weightage")]);
  return result.rows[0].id;
}

async function createAssignmentSubtype(scorableId, data, kind) {
  const instructions = value(data, "Instructions") ?? value(data, "Description");
  await db.query(`INSERT INTO Assignment (AsgnID, FileFormat, Instructions) VALUES ($1, $2, $3)`, [scorableId, value(data, "FileFormat"), instructions]);
  if (kind === "Homework") {
    await db.query(`INSERT INTO Homework (HomeworkID) VALUES ($1)`, [scorableId]);
  } else if (kind === "Project") {
    const groupSize = num(data, "GroupSize");
    if (!groupSize || groupSize < 1) throw new Error("Project group size is required and must be at least 1.");
    await db.query(`INSERT INTO Project (ProjectID, GroupSize) VALUES ($1, $2)`, [scorableId, groupSize]);
  }
}

async function createTestSubtype(scorableId, data, kind) {
  const duration = num(data, "Duration");
  const totalQuestions = num(data, "TotalQuestions");
  if (!duration || duration < 1) throw new Error("Test duration is required and must be at least 1 minute.");
  if (!totalQuestions || totalQuestions < 1) throw new Error("Total questions is required and must be at least 1.");
  await db.query(`INSERT INTO Test (TestID, Duration, TotalQuestions) VALUES ($1, $2, $3)`, [scorableId, duration, totalQuestions]);
  if (kind === "Quiz") {
    await db.query(`INSERT INTO Quiz (QuizID, Duration, QuizType) VALUES ($1, $2, $3)`, [scorableId, num(data, "Duration"), value(data, "QuizType")]);
  } else if (kind === "Exam") {
    await db.query(`INSERT INTO Exam (ExamID, ExamDate, Type) VALUES ($1, $2, $3)`, [scorableId, value(data, "ExamDate"), value(data, "Type")]);
  }
}

async function saveAssessment(data, forcedKind = null) {
  const kind = forcedKind || data.AssessmentKind;
  return transaction(async () => {
    const scorableId = await createScorable(data);
    if (["Assignment", "Homework", "Project"].includes(kind)) {
      await createAssignmentSubtype(scorableId, data, kind);
    } else if (["Quiz", "Exam"].includes(kind)) {
      await createTestSubtype(scorableId, data, kind);
    } else {
      throw new Error("Select a supported assessment type.");
    }
    return { id: scorableId, message: `${kind} created (ScorableID ${scorableId}).` };
  });
}

async function saveMarks(data) {
  await db.query(`
    INSERT INTO Deliverable (StudID, AsgnID, ScoreGiven)
    VALUES ($1, $2, $3)
    ON CONFLICT (StudID, AsgnID)
    DO UPDATE SET ScoreGiven = EXCLUDED.ScoreGiven
  `, [num(data, "StudID"), num(data, "AsgnID"), num(data, "ScoreGiven")]);
  return { message: "Assignment score saved." };
}

async function saveTranscript(data) {
  const result = await db.query(`
    INSERT INTO Transcript (CGPA, IssueDate) VALUES ($1, $2)
    RETURNING TranscriptID AS id
  `, [num(data, "CGPA"), data.IssueDate]);
  return { id: result.rows[0].id, message: `Transcript summary created (ID ${result.rows[0].id}).` };
}

export async function saveRecord(pageKey, data) {
  if (!db) throw new Error("The local database is not ready yet.");
  switch (pageKey) {
    case "students": return saveStudent(data);
    case "faculty": return saveFaculty(data);
    case "staff": return saveStaff(data);
    case "departments": return saveDepartment(data);
    case "programs": return saveProgram(data);
    case "curriculum": return saveCurriculum(data);
    case "courses": return saveCourse(data);
    case "semesters": return saveSemester(data);
    case "degreeHistory": return saveDegreeHistory(data);
    case "enrollments": return saveEnrollment(data);
    case "teaching": return saveTeaching(data);
    case "assessments": return saveAssessment(data);
    case "exams": return saveAssessment(data, "Exam");
    case "marks": return saveMarks(data);
    case "transcripts": return saveTranscript(data);
    default: throw new Error(`Saving is not implemented for the '${pageKey}' workspace yet.`);
  }
}

const readQueries = {
  students: `
    SELECT s.StudID AS "Student ID", s.RegistrationNumber AS "Registration number",
           p.FirstName || ' ' || p.LastName AS "Student name", p.Email AS "Email",
           s.AdmissionDate AS "Admission date", s.CurrentCGPA AS "CGPA"
    FROM Student s JOIN Person p ON p.PersonID = s.StudID
    ORDER BY s.StudID DESC LIMIT 100`,
  faculty: `
    SELECT f.PersonID AS "Person ID", p.FirstName || ' ' || p.LastName AS "Faculty member",
           e.EmployeeNumber AS "Employee number", f.AcademicRank AS "Academic rank",
           f.Specialization AS "Specialization", f.OfficeNumber AS "Office"
    FROM Faculty f JOIN Person p ON p.PersonID = f.PersonID
    JOIN Employee e ON e.EmpID = f.PersonID
    ORDER BY f.PersonID DESC LIMIT 100`,
  staff: `
    SELECT st.PersonID AS "Person ID", p.FirstName || ' ' || p.LastName AS "Staff member",
           e.EmployeeNumber AS "Employee number", d.DepartmentName AS "Department",
           st.JobTitle AS "Job title", st.Shift AS "Shift"
    FROM Staff st JOIN Person p ON p.PersonID = st.PersonID
    JOIN Employee e ON e.EmpID = st.PersonID
    JOIN Department d ON d.DepartmentID = st.DepartmentID
    ORDER BY st.PersonID DESC LIMIT 100`,
  departments: `
    SELECT d.DepartmentID AS "Department ID", d.DepartmentCode AS "Code",
           d.DepartmentName AS "Department", d.OfficeLocation AS "Office",
           p.FirstName || ' ' || p.LastName AS "Chairperson", d.ContactMail AS "Contact email"
    FROM Department d LEFT JOIN Staff st ON st.PersonID = d.ChairID
    LEFT JOIN Person p ON p.PersonID = st.PersonID
    ORDER BY d.DepartmentID DESC LIMIT 100`,
  programs: `
    SELECT dp.DegreeProgramID AS "Program ID", dp.ProgramCode AS "Code",
           dp.ProgramName AS "Program", d.DepartmentName AS "Department",
           dp.TotalCreditHours AS "Credit hours", dp.Duration AS "Duration"
    FROM DegreeProgram dp JOIN Department d ON d.DepartmentID = dp.DepartmentID
    ORDER BY dp.DegreeProgramID DESC LIMIT 100`,
  curriculum: `
    SELECT cu.CurriculumID AS "Curriculum ID", dp.ProgramCode AS "Program",
           s.SemesterName AS "Semester", cu.Version AS "Version",
           cu.PrimaryBook AS "Primary book", cu.SecondaryBook AS "Secondary book"
    FROM Curriculum cu JOIN DegreeProgram dp ON dp.DegreeProgramID = cu.DegreeProgramID
    JOIN Semester s ON s.SemesterID = cu.SemesterID
    ORDER BY cu.CurriculumID DESC LIMIT 100`,
  courses: `
    SELECT c.CourseID AS "Course ID", c.CourseCode AS "Code", c.CourseName AS "Course",
           c.CreditHours AS "Credits", s.SemesterName AS "Semester",
           cu.Version AS "Curriculum version", pre.CourseCode AS "Prerequisite"
    FROM Course c JOIN Semester s ON s.SemesterID = c.SemesterID
    JOIN Curriculum cu ON cu.CurriculumID = c.CurriculumID
    LEFT JOIN Course pre ON pre.CourseID = c.PrerequisiteCourse
    ORDER BY c.CourseID DESC LIMIT 100`,
  semesters: `
    SELECT SemesterID AS "Semester ID", SemesterName AS "Semester", StartDate AS "Start date",
           EndDate AS "End date", SemesterStatus AS "Status"
    FROM Semester ORDER BY SemesterID DESC LIMIT 100`,
  degreeHistory: `
    SELECT dh.HistoryID AS "History ID", dh.PersonID AS "Student ID",
           p.FirstName || ' ' || p.LastName AS "Student", dp.ProgramCode AS "Program",
           dh.StartDate AS "Start date", dh.EndDate AS "End date"
    FROM DegreeHistory dh JOIN Student s ON s.StudID = dh.PersonID
    JOIN Person p ON p.PersonID = s.StudID
    JOIN DegreeProgram dp ON dp.DegreeProgramID = dh.DegreeProgramID
    ORDER BY dh.HistoryID DESC LIMIT 100`,
  enrollments: `
    SELECT e.StudID AS "Student ID", p.FirstName || ' ' || p.LastName AS "Student",
           c.CourseCode AS "Course code", c.CourseName AS "Course", c.CreditHours AS "Credits"
    FROM Enrollment e JOIN Student s ON s.StudID = e.StudID
    JOIN Person p ON p.PersonID = s.StudID JOIN Course c ON c.CourseID = e.CourseID
    ORDER BY e.StudID, c.CourseCode LIMIT 200`,
  teaching: `
    SELECT t.PersonID AS "Faculty ID", p.FirstName || ' ' || p.LastName AS "Faculty member",
           c.CourseCode AS "Course code", c.CourseName AS "Course", c.CreditHours AS "Credits"
    FROM Teaches t JOIN Faculty f ON f.PersonID = t.PersonID
    JOIN Person p ON p.PersonID = f.PersonID JOIN Course c ON c.CourseID = t.CourseID
    ORDER BY t.PersonID, c.CourseCode LIMIT 200`,
  assessments: `
    SELECT sc.ScorableID AS "Assessment ID", c.CourseCode AS "Course code",
           c.CourseName AS "Course",
           CASE WHEN ex.ExamID IS NOT NULL THEN 'Exam'
                WHEN q.QuizID IS NOT NULL THEN 'Quiz'
                WHEN pr.ProjectID IS NOT NULL THEN 'Project'
                WHEN hw.HomeworkID IS NOT NULL THEN 'Homework'
                WHEN a.AsgnID IS NOT NULL THEN 'Assignment' ELSE 'Scorable item' END AS "Type",
           sc.TopicName AS "Topic", sc.DueDate AS "Due date",
           sc.MaxMarks AS "Maximum marks", sc.Weightage AS "Weightage (%)"
    FROM Scorable sc JOIN Course c ON c.CourseID = sc.CourseID
    LEFT JOIN Assignment a ON a.AsgnID = sc.ScorableID
    LEFT JOIN Homework hw ON hw.HomeworkID = a.AsgnID
    LEFT JOIN Project pr ON pr.ProjectID = a.AsgnID
    LEFT JOIN Test ts ON ts.TestID = sc.ScorableID
    LEFT JOIN Quiz q ON q.QuizID = ts.TestID
    LEFT JOIN Exam ex ON ex.ExamID = ts.TestID
    ORDER BY sc.ScorableID DESC LIMIT 100`,
  exams: `
    SELECT ex.ExamID AS "Exam ID", c.CourseCode AS "Course code", c.CourseName AS "Course",
           ex.Type AS "Type", ex.ExamDate AS "Exam date", ts.Duration AS "Duration (minutes)",
           ts.TotalQuestions AS "Questions", sc.MaxMarks AS "Maximum marks"
    FROM Exam ex JOIN Test ts ON ts.TestID = ex.ExamID
    JOIN Scorable sc ON sc.ScorableID = ex.ExamID JOIN Course c ON c.CourseID = sc.CourseID
    ORDER BY ex.ExamID DESC LIMIT 100`,
  marks: `
    SELECT d.StudID AS "Student ID", p.FirstName || ' ' || p.LastName AS "Student",
           d.AsgnID AS "Assignment ID", c.CourseCode AS "Course code",
           sc.TopicName AS "Assessment", d.ScoreGiven AS "Score"
    FROM Deliverable d JOIN Student s ON s.StudID = d.StudID
    JOIN Person p ON p.PersonID = s.StudID JOIN Assignment a ON a.AsgnID = d.AsgnID
    JOIN Scorable sc ON sc.ScorableID = a.AsgnID JOIN Course c ON c.CourseID = sc.CourseID
    ORDER BY d.StudID, d.AsgnID LIMIT 200`,
  transcripts: `
    SELECT TranscriptID AS "Transcript ID", CGPA AS "CGPA", IssueDate AS "Issue date"
    FROM Transcript ORDER BY TranscriptID DESC LIMIT 100`,
  myCourses: `
    SELECT c.CourseID AS "Course ID", c.CourseCode AS "Code", c.CourseName AS "Course",
           c.CreditHours AS "Credits", s.SemesterName AS "Semester", pre.CourseCode AS "Prerequisite"
    FROM Enrollment e JOIN Course c ON c.CourseID = e.CourseID
    JOIN Semester s ON s.SemesterID = c.SemesterID
    LEFT JOIN Course pre ON pre.CourseID = c.PrerequisiteCourse
    WHERE e.StudID = $1 ORDER BY c.CourseCode`,
  myAssessments: `
    SELECT sc.ScorableID AS "Assessment ID", c.CourseCode AS "Course code",
           sc.TopicName AS "Assessment", sc.Description AS "Description",
           sc.DueDate AS "Due date", sc.MaxMarks AS "Maximum marks",
           CASE WHEN a.AsgnID IS NOT NULL THEN COALESCE(d.ScoreGiven::text, 'Not submitted / unmarked') ELSE 'Marks entry not supported by current schema' END AS "Assignment score"
    FROM Enrollment e JOIN Course c ON c.CourseID = e.CourseID
    JOIN Scorable sc ON sc.CourseID = c.CourseID
    LEFT JOIN Assignment a ON a.AsgnID = sc.ScorableID
    LEFT JOIN Deliverable d ON d.AsgnID = a.AsgnID AND d.StudID = e.StudID
    WHERE e.StudID = $1 ORDER BY sc.DueDate NULLS LAST, sc.ScorableID`,
  myRecord: `
    SELECT s.StudID AS "Student ID", s.RegistrationNumber AS "Registration number",
           p.FirstName || ' ' || p.LastName AS "Student", p.Email AS "Email",
           s.AdmissionDate AS "Admission date", s.CurrentCGPA AS "CGPA",
           dp.ProgramCode AS "Program code", dp.ProgramName AS "Program",
           dh.StartDate AS "Program start", dh.EndDate AS "Program end",
           (SELECT STRING_AGG(
             'Transcript #' || t.TranscriptID::text || ' · issued ' || t.IssueDate::text ||
             ' · CGPA ' || COALESCE(t.CGPA::text, 'not recorded'), '; ')
            FROM Score sc JOIN Transcript t ON t.TranscriptID = sc.TranscriptID
            WHERE sc.StudID = s.StudID) AS "Linked transcript summaries"
    FROM Student s JOIN Person p ON p.PersonID = s.StudID
    LEFT JOIN DegreeHistory dh ON dh.PersonID = s.StudID
    LEFT JOIN DegreeProgram dp ON dp.DegreeProgramID = dh.DegreeProgramID
    WHERE s.StudID = $1 ORDER BY dh.StartDate DESC NULLS LAST`,
  reports: `
    SELECT d.DepartmentCode AS "Department code", d.DepartmentName AS "Department",
           COUNT(DISTINCT dp.DegreeProgramID) AS "Degree programs",
           COUNT(DISTINCT c.CourseID) AS "Courses"
    FROM Department d LEFT JOIN DegreeProgram dp ON dp.DepartmentID = d.DepartmentID
    LEFT JOIN Curriculum cu ON cu.DegreeProgramID = dp.DegreeProgramID
    LEFT JOIN Course c ON c.CurriculumID = cu.CurriculumID
    GROUP BY d.DepartmentID, d.DepartmentCode, d.DepartmentName
    ORDER BY d.DepartmentName`
};

const studentContextPages = new Set(["myCourses", "myAssessments", "myRecord"]);

export async function listRecords(pageKey, studentId = null) {
  if (!db) throw new Error("The local database is not ready yet.");
  if (studentContextPages.has(pageKey)) {
    if (!studentId) return { rows: [], fields: [], requiresStudentId: true };
    return db.query(readQueries[pageKey], [Number(studentId)]);
  }
  const sql = readQueries[pageKey];
  if (!sql) return { rows: [], fields: [] };
  return db.query(sql);
}

export async function getDashboardSummary() {
  if (!db) throw new Error("The local database is not ready yet.");
  const result = await db.query(`
    SELECT (SELECT COUNT(*) FROM Student) AS students,
           (SELECT COUNT(*) FROM Faculty) AS faculty,
           (SELECT COUNT(*) FROM Department) AS departments,
           (SELECT COUNT(*) FROM Course) AS courses
  `);
  return result.rows[0];
}
