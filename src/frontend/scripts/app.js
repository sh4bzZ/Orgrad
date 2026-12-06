const actors = {
  student: {
    label: 'Student', meta: 'Personal workspace', initials: 'S',
    intro: 'Keep track of your courses, assessments, and academic record from one place.',
    groups: [{ label: 'My workspace', items: ['overview', 'myCourses', 'myAssessments', 'myRecord'] }]
  },
  faculty: {
    label: 'Faculty Member', meta: 'Teaching workspace', initials: 'F',
    intro: 'Manage your teaching assignments, publish course assessments, and record assignment scores.',
    groups: [{ label: 'Teaching', items: ['overview', 'teaching', 'assessments', 'marks'] }]
  },
  admissions: {
    label: 'Admissions Officer', meta: 'Admissions workspace', initials: 'A',
    intro: 'Register new students and create their personal and admission records.',
    groups: [{ label: 'Admissions', items: ['overview', 'students', 'degreeHistory'] }]
  },
  registrar: {
    label: 'Registrar', meta: 'Academic records', initials: 'R',
    intro: 'Maintain student academic records, course enrolments, and transcript summary records.',
    groups: [{ label: 'Academic records', items: ['overview', 'students', 'degreeHistory', 'enrollments', 'transcripts'] }]
  },
  hr: {
    label: 'HR / Faculty Administrator', meta: 'People management', initials: 'H',
    intro: 'Maintain employee information and the faculty and staff records associated with each person.',
    groups: [{ label: 'People', items: ['overview', 'faculty', 'staff'] }]
  },
  departmentAdmin: {
    label: 'Department Administrator', meta: 'Department workspace', initials: 'D',
    intro: 'Maintain department details, faculty and staff records, degree programs, and the course catalog.',
    groups: [{ label: 'Department', items: ['overview', 'departments', 'faculty', 'staff', 'programs', 'courses'] }]
  },
  departmentHead: {
    label: 'Department Head', meta: 'Department leadership', initials: 'DH',
    intro: 'Review departmental structure and associate faculty with the courses they teach.',
    groups: [{ label: 'Department', items: ['overview', 'departments', 'faculty', 'teaching'] }]
  },
  academicAdmin: {
    label: 'Academic Administrator', meta: 'Academic structure', initials: 'AA',
    intro: 'Set up semesters and degree programs, and review the academic reporting scope.',
    groups: [{ label: 'Academic administration', items: ['overview', 'semesters', 'programs', 'reports'] }]
  },
  programCoordinator: {
    label: 'Program Coordinator', meta: 'Program workspace', initials: 'P',
    intro: 'Maintain program curriculum versions and the courses associated with each curriculum.',
    groups: [{ label: 'Program design', items: ['overview', 'curriculum', 'courses'] }]
  },
  timetableAdmin: {
    label: 'Timetable Administrator', meta: 'Scheduling workspace', initials: 'T',
    intro: 'Review the scheduling requirements and the data structures still needed to support them.',
    groups: [{ label: 'Scheduling', items: ['overview', 'scheduling'] }]
  },
  examController: {
    label: 'Examination Controller', meta: 'Examination workspace', initials: 'E',
    intro: 'Create examination records and review the current assessment and marks workflow.',
    groups: [{ label: 'Examinations', items: ['overview', 'exams', 'marks'] }]
  }
};

const pageDefinitions = {
  students: {
    title: 'Student registration', eyebrow: 'STUDENT MANAGEMENT',
    description: 'Create a student profile and admission record. Personal details are stored in Person and student-specific details are stored in Student.',
    entity: 'Person · Student', action: 'Register student', formTitle: 'New student record',
    fields: [
      { section: 'Personal information' },
      { name: 'FirstName', label: 'First name', type: 'text', required: true, max: 80 },
      { name: 'LastName', label: 'Last name', type: 'text', required: true, max: 80 },
      { name: 'Email', label: 'Email address', type: 'email', max: 254 },
      { name: 'Phone', label: 'Phone number', type: 'tel', max: 30 },
      { name: 'DateOfBirth', label: 'Date of birth', type: 'date' },
      { name: 'Address', label: 'Address', type: 'textarea', max: 300, full: true },
      { section: 'Admission information' },
      { name: 'RegistrationNumber', label: 'Registration number', type: 'text', required: true, max: 40 },
      { name: 'AdmissionDate', label: 'Admission date', type: 'date', required: true },
      { name: 'CurrentCGPA', label: 'Current CGPA', type: 'number', min: 0, maxValue: 4, step: '0.01', hint: 'Optional · must be between 0.00 and 4.00.' }
    ],
    note: 'A program assignment is stored separately in DegreeHistory. The database form for this screen creates the Person and Student records; link the student to a DegreeProgram through the academic-history workflow.'
  },
  faculty: {
    title: 'Faculty management', eyebrow: 'PEOPLE MANAGEMENT',
    description: 'Maintain a faculty member’s person, employee, and faculty-specific information.',
    entity: 'Person · Employee · Faculty', action: 'Add faculty member', formTitle: 'New faculty record',
    fields: [
      { section: 'Personal information' },
      { name: 'FirstName', label: 'First name', type: 'text', required: true, max: 80 },
      { name: 'LastName', label: 'Last name', type: 'text', required: true, max: 80 },
      { name: 'Email', label: 'Email address', type: 'email', max: 254 },
      { name: 'Phone', label: 'Phone number', type: 'tel', max: 30 },
      { name: 'DateOfBirth', label: 'Date of birth', type: 'date' },
      { name: 'Address', label: 'Address', type: 'textarea', max: 300, full: true },
      { section: 'Employment information' },
      { name: 'EmployeeNumber', label: 'Employee number', type: 'text', required: true, max: 40 },
      { name: 'HireDate', label: 'Hire date', type: 'date', required: true },
      { name: 'EmploymentStatus', label: 'Employment status', type: 'select', required: true, options: ['Active', 'On leave', 'Inactive', 'Contract'] },
      { name: 'Salary', label: 'Salary', type: 'number', min: 0, step: '0.01' },
      { section: 'Faculty information' },
      { name: 'Specialization', label: 'Specialization', type: 'text', max: 200 },
      { name: 'OfficeNumber', label: 'Office number', type: 'text', max: 30 },
      { name: 'AcademicRank', label: 'Academic rank', type: 'text', max: 80 },
      { name: 'JobTitle', label: 'Job title', type: 'text', max: 100 },
      { name: 'Shift', label: 'Shift', type: 'text', max: 50 }
    ],
    note: 'PersonID is generated by Person and is reused as EmpID and Faculty.PersonID. Creating the linked records will require one coordinated backend operation. The current Faculty table has no DepartmentID, and there is no Faculty–Department affiliation table, so the department affiliation use case needs a schema extension.'
  },
  staff: {
    title: 'Staff management', eyebrow: 'PEOPLE MANAGEMENT',
    description: 'Create an employee and associate the staff member with a department.',
    entity: 'Person · Employee · Staff', action: 'Add staff member', formTitle: 'New staff record',
    fields: [
      { section: 'Personal information' },
      { name: 'FirstName', label: 'First name', type: 'text', required: true, max: 80 },
      { name: 'LastName', label: 'Last name', type: 'text', required: true, max: 80 },
      { name: 'Email', label: 'Email address', type: 'email', max: 254 },
      { name: 'Phone', label: 'Phone number', type: 'tel', max: 30 },
      { name: 'Address', label: 'Address', type: 'textarea', max: 300, full: true },
      { section: 'Employment and department' },
      { name: 'EmployeeNumber', label: 'Employee number', type: 'text', required: true, max: 40 },
      { name: 'HireDate', label: 'Hire date', type: 'date', required: true },
      { name: 'EmploymentStatus', label: 'Employment status', type: 'select', required: true, options: ['Active', 'On leave', 'Inactive', 'Contract'] },
      { name: 'Salary', label: 'Salary', type: 'number', min: 0, step: '0.01' },
      { name: 'DepartmentID', label: 'Department ID', type: 'number', required: true, min: 1, hint: 'Enter the existing DepartmentID foreign key.' },
      { name: 'JobTitle', label: 'Job title', type: 'text', max: 100 },
      { name: 'Shift', label: 'Shift', type: 'text', max: 50 }
    ],
    note: 'PersonID is shared by Employee and Staff. DepartmentID must refer to an existing Department record.'
  },
  departments: {
    title: 'Department management', eyebrow: 'ACADEMIC STRUCTURE',
    description: 'Create a department and maintain its contact details and chairperson information.',
    entity: 'Department', action: 'Create department', formTitle: 'New department',
    fields: [
      { name: 'DepartmentName', label: 'Department name', type: 'text', required: true, max: 150 },
      { name: 'DepartmentCode', label: 'Department code', type: 'text', required: true, max: 20 },
      { name: 'OfficeLocation', label: 'Office location', type: 'text', max: 200 },
      { name: 'ContactMail', label: 'Contact email', type: 'email', max: 254 },
      { section: 'Chairperson (optional)' },
      { name: 'ChairID', label: 'Chair / staff PersonID', type: 'number', min: 1, hint: 'The chair must already exist as a Staff member.' },
      { name: 'ChairStartDate', label: 'Chair start date', type: 'date' },
      { name: 'ChairEndDate', label: 'Chair end date', type: 'date' }
    ], note: 'The ChairID foreign key references Staff.PersonID, not Faculty.PersonID directly.'
  },
  programs: {
    title: 'Degree programs', eyebrow: 'PROGRAM MANAGEMENT',
    description: 'Maintain the degree programs administered by each department.',
    entity: 'DegreeProgram', action: 'Create degree program', formTitle: 'New degree program',
    fields: [
      { name: 'DepartmentID', label: 'Department ID', type: 'number', required: true, min: 1, hint: 'Existing DepartmentID foreign key.' },
      { name: 'ProgramCode', label: 'Program code', type: 'text', required: true, max: 30 },
      { name: 'ProgramName', label: 'Program name', type: 'text', required: true, max: 150 },
      { name: 'TotalCreditHours', label: 'Total credit hours', type: 'number', required: true, min: 1, step: '1' },
      { name: 'Duration', label: 'Duration', type: 'text', max: 50, hint: 'For example, a duration label used by your institution.' }
    ], note: 'The current DegreeProgram table stores program name, code, total credit hours, duration, and its department. It does not include a separate degree-level or program-status field.'
  },
  curriculum: {
    title: 'Curriculum management', eyebrow: 'PROGRAM DESIGN',
    description: 'Create a curriculum version for a degree program and semester, with optional book references.',
    entity: 'Curriculum', action: 'Create curriculum version', formTitle: 'New curriculum version',
    fields: [
      { name: 'DegreeProgramID', label: 'Degree program ID', type: 'number', required: true, min: 1 },
      { name: 'SemesterID', label: 'Semester ID', type: 'number', required: true, min: 1 },
      { name: 'Version', label: 'Version', type: 'text', required: true, max: 30 },
      { name: 'PrimaryBook', label: 'Primary book', type: 'text', max: 300 },
      { name: 'SecondaryBook', label: 'Secondary book', type: 'text', max: 300 }
    ], note: 'The supplied Curriculum table links a program and semester and stores a version and book references. Course membership is represented through Course.CurriculumID.'
  },
  courses: {
    title: 'Course catalog', eyebrow: 'ACADEMIC STRUCTURE',
    description: 'Maintain the course code, title, credit hours, curriculum and semester association, and an optional prerequisite.',
    entity: 'Course', action: 'Create course', formTitle: 'New course',
    fields: [
      { name: 'CourseCode', label: 'Course code', type: 'text', required: true, max: 30 },
      { name: 'CourseName', label: 'Course name', type: 'text', required: true, max: 150 },
      { name: 'CreditHours', label: 'Credit hours', type: 'number', required: true, min: 0.1, step: '0.5' },
      { name: 'SemesterID', label: 'Semester ID', type: 'number', required: true, min: 1 },
      { name: 'CurriculumID', label: 'Curriculum ID', type: 'number', required: true, min: 1 },
      { name: 'PrerequisiteCourse', label: 'Prerequisite CourseID', type: 'number', min: 1, hint: 'Leave blank when no prerequisite is required.' },
      { name: 'Description', label: 'Course description', type: 'textarea', full: true }
    ], note: 'Foreign-key inputs must refer to existing records. The database stores one prerequisite course per course; a broader prerequisite rule set is not represented.'
  },
  semesters: {
    title: 'Semester management', eyebrow: 'ACADEMIC CALENDAR',
    description: 'Create a semester and define its name, start and end dates, and current status.',
    entity: 'Semester', action: 'Create semester', formTitle: 'New semester',
    fields: [
      { name: 'SemesterName', label: 'Semester name', type: 'text', required: true, max: 80 },
      { name: 'StartDate', label: 'Start date', type: 'date', required: true },
      { name: 'EndDate', label: 'End date', type: 'date', required: true },
      { name: 'SemesterStatus', label: 'Semester status', type: 'select', options: ['Planned', 'Registration', 'Active', 'Completed', 'Archived'] }
    ], note: 'The SQL schema has semester start/end dates and SemesterStatus. Registration start and end dates mentioned in the use cases are not columns in the current Semester table.'
  },
  degreeHistory: {
    title: 'Student program history', eyebrow: 'STUDENT ACADEMIC INFORMATION',
    description: 'Associate a student with a degree program and record the period during which that program applies.',
    entity: 'DegreeHistory', action: 'Add program history', formTitle: 'New degree history record',
    fields: [
      { name: 'PersonID', label: 'Student PersonID / StudID', type: 'number', required: true, min: 1 },
      { name: 'DegreeProgramID', label: 'Degree program ID', type: 'number', required: true, min: 1 },
      { name: 'StartDate', label: 'Program start date', type: 'date' },
      { name: 'EndDate', label: 'Program end date', type: 'date', hint: 'Leave blank while this is the current program.' }
    ],
    note: 'DegreeHistory references Student.StudID through PersonID and DegreeProgram.DegreeProgramID. The database can retain more than one program-history row for a student.'
  },
  enrollments: {
    title: 'Course enrolment', eyebrow: 'REGISTRATION',
    description: 'Associate a student with a course for the current schema’s course-level enrolment model.',
    entity: 'Enrollment', action: 'Register student in course', formTitle: 'New enrolment',
    fields: [
      { name: 'StudID', label: 'Student ID', type: 'number', required: true, min: 1 },
      { name: 'CourseID', label: 'Course ID', type: 'number', required: true, min: 1 }
    ],
    note: 'Enrollment is keyed by StudID and CourseID. The current SQL does not include section selection, registration date, enrollment status, attempt number, capacity, or add/drop history described in the TeX use cases.'
  },
  teaching: {
    title: 'Faculty teaching assignments', eyebrow: 'TEACHING RESPONSIBILITIES',
    description: 'Associate a faculty member with a course so teaching responsibilities can be recorded.',
    entity: 'Teaches', action: 'Assign faculty to course', formTitle: 'New teaching assignment',
    fields: [
      { name: 'PersonID', label: 'Faculty PersonID', type: 'number', required: true, min: 1 },
      { name: 'CourseID', label: 'Course ID', type: 'number', required: true, min: 1 }
    ], note: 'Teaches uses a composite key of PersonID and CourseID. This is a course-level relationship; the database does not contain a section-level workload or assignment-date field.'
  },
  assessments: {
    title: 'Course assessments', eyebrow: 'TEACHING & ASSESSMENT',
    description: 'Create a scorable item for a course, then select its assessment subtype to enter the subtype-specific fields supported by the schema.',
    entity: 'Scorable · Assignment / Test · subtype', action: 'Create assessment', formTitle: 'New course assessment',
    fields: [
      { section: 'Assessment details' },
      { name: 'CourseID', label: 'Course ID', type: 'number', required: true, min: 1 },
      { name: 'CurriculumID', label: 'Curriculum ID', type: 'number', min: 1 },
      { name: 'UploadedBy', label: 'Faculty PersonID (uploaded by)', type: 'number', min: 1 },
      { name: 'TopicName', label: 'Topic name', type: 'text', max: 150 },
      { name: 'Description', label: 'Description / instructions', type: 'textarea', full: true },
      { name: 'DueDate', label: 'Due date and time', type: 'datetime-local' },
      { name: 'MaxMarks', label: 'Maximum marks', type: 'number', required: true, min: 0.01, step: '0.01' },
      { name: 'Weightage', label: 'Weightage (%)', type: 'number', required: true, min: 0, maxValue: 100, step: '0.01' },
      { section: 'Assessment type' },
      { name: 'AssessmentKind', label: 'Assessment type', type: 'select', required: true, options: ['Assignment', 'Homework', 'Project', 'Quiz', 'Exam'], hint: 'This selector determines which subtype fields appear below.' },
      { name: 'FileFormat', label: 'Accepted file format', type: 'text', max: 50, when: 'Assignment' },
      { name: 'Instructions', label: 'Assignment instructions', type: 'textarea', full: true, when: 'Assignment' },
      { name: 'GroupSize', label: 'Project group size', type: 'number', min: 1, step: '1', when: 'Project' },
      { name: 'Duration', label: 'Test duration (minutes)', type: 'number', min: 1, step: '1', when: ['Quiz', 'Exam'] },
      { name: 'TotalQuestions', label: 'Total questions', type: 'number', min: 1, step: '1', when: ['Quiz', 'Exam'] },
      { name: 'QuizType', label: 'Quiz type', type: 'text', max: 80, when: 'Quiz' },
      { name: 'ExamDate', label: 'Exam date and time', type: 'datetime-local', when: 'Exam' },
      { name: 'Type', label: 'Exam type', type: 'text', max: 30, when: 'Exam' }
    ], note: 'AssessmentKind is a UI-only selector. The backend must create the Scorable row and its related subtype rows using Assignment, Homework, Project, Test, Quiz, or Exam. The schema stores an exam date but not start/end times, room, or section.'
  },
  exams: {
    title: 'Examination management', eyebrow: 'EXAMINATIONS',
    description: 'Create an examination as a Scorable item with its linked Test and Exam subtype records.',
    entity: 'Scorable · Test · Exam', action: 'Schedule examination', formTitle: 'New examination',
    fields: [
      { name: 'CourseID', label: 'Course ID', type: 'number', required: true, min: 1 },
      { name: 'CurriculumID', label: 'Curriculum ID', type: 'number', min: 1 },
      { name: 'UploadedBy', label: 'Faculty PersonID', type: 'number', min: 1 },
      { name: 'TopicName', label: 'Topic name', type: 'text', max: 150 },
      { name: 'Description', label: 'Description', type: 'textarea', full: true },
      { name: 'MaxMarks', label: 'Maximum marks', type: 'number', required: true, min: 0.01, step: '0.01' },
      { name: 'Weightage', label: 'Weightage (%)', type: 'number', required: true, min: 0, maxValue: 100, step: '0.01' },
      { name: 'ExamDate', label: 'Exam date and time', type: 'datetime-local' },
      { name: 'Type', label: 'Exam type', type: 'text', max: 30 },
      { name: 'Duration', label: 'Duration (minutes)', type: 'number', required: true, min: 1, step: '1' },
      { name: 'TotalQuestions', label: 'Total questions', type: 'number', required: true, min: 1, step: '1' }
    ], note: 'The current Exam table stores ExamDate and Type. The Test table stores duration and question count. Exam time slots, rooms, sections, and conflict checking are not represented in the supplied SQL schema.'
  },
  marks: {
    title: 'Assignment marks', eyebrow: 'MARKS & GRADES',
    description: 'Record a score for a student’s assignment deliverable.',
    entity: 'Deliverable', action: 'Record assignment score', formTitle: 'New assignment score',
    fields: [
      { name: 'StudID', label: 'Student ID', type: 'number', required: true, min: 1 },
      { name: 'AsgnID', label: 'Assignment ID', type: 'number', required: true, min: 1 },
      { name: 'ScoreGiven', label: 'Score given', type: 'number', min: 0, step: '0.01' }
    ], note: 'Deliverable records assignment scores only. The Score table has no marks-obtained column, and the current schema has no examination-mark or finalized course-result table. Exam marks and final grades therefore remain outside this prototype’s supported data-entry scope.'
  },
  transcripts: {
    title: 'Transcript records', eyebrow: 'ACADEMIC RECORDS',
    description: 'Create the transcript summary record supported by the current database.',
    entity: 'Transcript', action: 'Create transcript summary', formTitle: 'New transcript summary',
    fields: [
      { name: 'CGPA', label: 'Cumulative GPA', type: 'number', min: 0, maxValue: 4, step: '0.01', hint: 'Optional · must be between 0.00 and 4.00.' },
      { name: 'IssueDate', label: 'Issue date', type: 'date', required: true }
    ], note: 'The current Transcript table contains only TranscriptID, CGPA, and IssueDate. Student linkage is made indirectly through Score.TranscriptID, and the schema does not yet store a finalized per-course grade/credit breakdown for a formal transcript.'
  },
  myCourses: {
    title: 'My courses', eyebrow: 'STUDENT WORKSPACE',
    description: 'Your course enrolments will appear here when the application is connected to the university database.',
    entity: 'Student · Enrollment · Course', readOnly: true,
    emptyTitle: 'No course information available', emptyText: 'There are no connected records to display in this prototype. The live view can be populated from Enrollment and Course for the signed-in student.',
    note: 'The supplied schema records student-to-course enrolment. It does not include course sections or a timetable.'
  },
  myAssessments: {
    title: 'My assessments', eyebrow: 'STUDENT WORKSPACE',
    description: 'Review assessments associated with your enrolled courses once the database connection is implemented.',
    entity: 'Scorable · Assignment · Test · Exam', readOnly: true,
    emptyTitle: 'No assessments available', emptyText: 'Assessment details will appear here after course and assessment records are available from the backend.',
    note: 'The schema stores scorable items and their assignment, quiz, project, homework, or exam subtypes. It does not provide file upload or submission attachment storage.'
  },
  myRecord: {
    title: 'My academic record', eyebrow: 'STUDENT WORKSPACE',
    description: 'Review your academic profile and transcript summary when personal records are connected.',
    entity: 'Student · DegreeHistory · Score · Transcript', readOnly: true,
    emptyTitle: 'No academic record connected', emptyText: 'Your program history, CGPA, and transcript summaries will be displayed here after a secure student sign-in and database connection are available.',
    note: 'This preview does not implement authentication or retrieve personal student information.'
  },
  reports: {
    title: 'Academic performance reports', eyebrow: 'REPORTING',
    description: 'Review the intended reporting scope and the records that can contribute to future reports.',
    entity: 'Student · Enrollment · Deliverable · Score · Transcript', readOnly: true,
    emptyTitle: 'Reports are not generated in this prototype', emptyText: 'Semester result sheets, program summaries, department performance, GPA trends, and pass rates require backend queries and finalized result rules.',
    note: 'The current schema contains source records for some aggregates, but does not include the finalized course result, grading scale, or full semester result structures described in the use cases.'
  },
  scheduling: {
    title: 'Class scheduling & room allocation', eyebrow: 'SCHEDULING',
    description: 'This workspace represents the timetable administrator use case from the requirements document.',
    entity: 'Not represented in current SQL schema', planned: true,
    emptyTitle: 'Scheduling data model is not available yet', emptyText: 'The use cases call for sections, class meetings, classrooms, assigned days and times, and conflict prevention. Those entities and relationships are not present in the supplied SQL schema.',
    note: 'This module is intentionally shown as planned and does not offer a form that would write unsupported data.'
  }
};

const navLabels = {
  overview: ['Overview', 'O'], students: ['Students', 'ST'], faculty: ['Faculty', 'FA'], staff: ['Staff', 'SF'],
  departments: ['Departments', 'DP'], programs: ['Degree programs', 'PR'], curriculum: ['Curriculum', 'CU'], degreeHistory: ['Program history', 'PH'],
  courses: ['Course catalog', 'CO'], semesters: ['Semesters', 'SE'], enrollments: ['Enrolment', 'EN'],
  teaching: ['Teaching assignments', 'TA'], assessments: ['Assessments', 'AS'], exams: ['Examinations', 'EX'],
  marks: ['Assignment marks', 'MK'], transcripts: ['Transcripts', 'TR'], myCourses: ['My courses', 'MC'],
  myAssessments: ['My assessments', 'MA'], myRecord: ['Academic record', 'AR'], reports: ['Performance reports', 'RP'],
  scheduling: ['Class scheduling', 'CS']
};

const icons = { overview: '⌂', students: 'S', faculty: 'F', staff: 'W', departments: 'D', programs: 'P', curriculum: 'C', courses: 'K', semesters: 'T', enrollments: 'E', teaching: 'A', assessments: 'Q', exams: 'X', marks: 'M', transcripts: 'R', degreeHistory: 'H', myCourses: 'C', myAssessments: 'A', myRecord: 'R', reports: '↗', scheduling: '◷' };

let currentActor = 'student';
let currentPage = 'overview';
let toastTimer;

const actorSelect = document.getElementById('actorSelect');
const navElement = document.getElementById('mainNav');
const contentElement = document.getElementById('content');
const sidebar = document.getElementById('sidebar');
const toastElement = document.getElementById('toast');

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function getAllNavItems(actor) {
  return actors[actor].groups.flatMap(group => group.items);
}

function renderNavigation() {
  const actor = actors[currentActor];
  navElement.innerHTML = actor.groups.map(group => `
    <section class="nav-group">
      <div class="nav-group-label">${esc(group.label)}</div>
      <div class="nav-items">
        ${group.items.map(key => {
          const label = navLabels[key];
          return `<button class="nav-item ${currentPage === key ? 'active' : ''}" type="button" data-page="${key}" ${currentPage === key ? 'aria-current="page"' : ''}>
            <span class="nav-icon" aria-hidden="true">${esc(icons[key] || label[1])}</span><span>${esc(label[0])}</span>
          </button>`;
        }).join('')}
      </div>
    </section>`).join('');
}

function updateActorHeader() {
  const actor = actors[currentActor];
  document.getElementById('actorName').textContent = actor.label;
  document.getElementById('actorMeta').textContent = actor.meta;
  document.getElementById('actorAvatar').textContent = actor.initials;
}

function renderDashboard() {
  const actor = actors[currentActor];
  const quickItems = getAllNavItems(currentActor).filter(key => key !== 'overview').slice(0, 6);
  const workflows = dashboardWorkflows[currentActor] || dashboardWorkflows.default;
  contentElement.innerHTML = `
    <section class="dashboard-intro">
      <div class="dashboard-intro-copy">
        <div class="eyebrow">YOUR ORGRAD WORKSPACE</div>
        <h1>Welcome to your ${esc(actor.label.toLowerCase())} workspace.</h1>
        <p>${esc(actor.intro)} This preview uses empty states and form layouts only; no sample records are loaded.</p>
      </div>
      <div class="intro-seal" aria-hidden="true">O<small>ORGRAD</small></div>
    </section>

    <div class="section-heading">
      <div><h2>Quick access</h2><p>Go directly to a task for your role.</p></div>
      <span class="section-kicker">${quickItems.length} WORKSPACES</span>
    </div>
    <div class="quick-grid">
      ${quickItems.map(key => {
        const def = pageDefinitions[key] || {};
        const label = navLabels[key][0];
        const description = quickDescriptions[key] || def.description || 'Open this workspace to continue.';
        return `<button class="quick-card" type="button" data-page="${key}">
          <span class="quick-card-icon" aria-hidden="true">${esc(icons[key])}</span>
          <strong>${esc(label)}</strong>
          <span>${esc(description)}</span>
        </button>`;
      }).join('')}
    </div>

    <div class="section-heading">
      <div><h2>Typical workflow</h2><p>Common tasks for this actor in the Orgrad requirements.</p></div>
      <span class="section-kicker">ROLE GUIDE</span>
    </div>
    <div class="panel-grid">
      <section class="panel">
        <h3>${esc(actor.label)} workflow</h3>
        <p class="panel-lead">The steps below describe the intended work sequence, not live database activity.</p>
        <div class="workflow-list">
          ${workflows.map((item, index) => `<div class="workflow-row"><span class="workflow-number">0${index + 1}</span><div><strong>${esc(item[0])}</strong><p>${esc(item[1])}</p></div></div>`).join('')}
        </div>
      </section>
      <section class="panel">
        <h3>Prototype status</h3>
        <p class="panel-lead">This frontend is intentionally disconnected from the database.</p>
        <div class="scope-note"><span class="note-label">Current state</span><p><strong>No data loaded.</strong> Forms validate required inputs in the browser but do not create, update, or retrieve records.</p></div>
        <div class="scope-list">
          <div><span>✓</span><span>Role-specific navigation for the actors identified in the use cases.</span></div>
          <div><span>✓</span><span>Entry forms based on the supplied SQL table fields.</span></div>
          <div><span>!</span><span>Section scheduling, classroom allocation, and full final-grade workflows are not in the current schema.</span></div>
        </div>
      </section>
    </div>`;
  document.getElementById('breadcrumbCurrent').textContent = 'OVERVIEW';
}

const quickDescriptions = {
  myCourses: 'View course enrolments associated with your student record.',
  myAssessments: 'Review the assessments attached to your courses.',
  myRecord: 'Review your academic profile and transcript summary.',
  students: 'Register a student and maintain admission details.',
  faculty: 'Maintain faculty personal and employment information.',
  staff: 'Register departmental staff and employee information.',
  departments: 'Maintain department details and chairperson records.',
  programs: 'Define degree programs and their credit requirements.',
  degreeHistory: 'Link a student to a degree program and preserve program history.',
  curriculum: 'Create curriculum versions for degree programs.',
  courses: 'Maintain the university course catalog.',
  semesters: 'Set up semester names, dates, and status.',
  enrollments: 'Record student-to-course enrolments.',
  teaching: 'Associate faculty members with courses.',
  assessments: 'Create assignments, projects, quizzes, and exams.',
  exams: 'Create examination and test records.',
  marks: 'Record scores for assignment deliverables.',
  transcripts: 'Create a transcript summary record.',
  reports: 'Review the reporting scope and limitations.',
  scheduling: 'Review timetable requirements that need more schema support.'
};

const dashboardWorkflows = {
  student: [
    ['Check your course enrolments', 'Course enrolments can be presented from Enrollment and Course once you are signed in.'],
    ['Review assessments', 'See the scorable items associated with your enrolled courses.'],
    ['Review academic history', 'Access your student profile, degree history, CGPA, and available transcript summary.']
  ],
  faculty: [
    ['Review teaching assignments', 'Check the courses associated with your faculty PersonID.'],
    ['Create course assessments', 'Add a scorable item and its assignment, quiz, project, homework, or exam subtype.'],
    ['Record assignment scores', 'Enter the score for a student and assignment using Deliverable.']
  ],
  admissions: [
    ['Capture personal details', 'Create the person record with contact and address details.'],
    ['Register the student', 'Add the registration number, admission date, and optional current CGPA.'],
    ['Link a degree program', 'Create a separate DegreeHistory record for the student and program.']
  ],
  registrar: [
    ['Maintain student records', 'Review personal and academic information for enrolled students.'],
    ['Manage course enrolment', 'Associate students with courses using the current course-level Enrollment table.'],
    ['Issue transcript summaries', 'Create a transcript header with an issue date and optional CGPA.']
  ],
  hr: [
    ['Create a person record', 'Capture the staff or faculty member’s personal information.'],
    ['Create employee information', 'Record employee number, hire date, status, and salary.'],
    ['Choose the employee subtype', 'Store faculty-specific information or departmental staff information.']
  ],
  departmentAdmin: [
    ['Maintain departments', 'Record department details and the staff member appointed as chair.'],
    ['Maintain people and programs', 'Keep faculty, staff, and degree program records aligned with departments.'],
    ['Maintain the course catalog', 'Associate courses with a curriculum and semester.']
  ],
  departmentHead: [
    ['Review department structure', 'Check the department and its chairperson information.'],
    ['Review faculty records', 'Maintain faculty professional and employment information.'],
    ['Assign teaching responsibilities', 'Link a faculty member to a course using Teaches.']
  ],
  academicAdmin: [
    ['Set up the semester', 'Define the semester name, start date, end date, and status.'],
    ['Maintain degree programs', 'Create programs under the departments that administer them.'],
    ['Review performance reporting', 'Plan report outputs based on the available academic records and schema gaps.']
  ],
  programCoordinator: [
    ['Create a curriculum version', 'Associate a degree program with a semester and version label.'],
    ['Maintain the course catalog', 'Record course codes, credit hours, descriptions, and prerequisites.'],
    ['Keep program structure current', 'Use CurriculumID to associate course records with the approved version.']
  ],
  timetableAdmin: [
    ['Review course offerings', 'Course and semester records exist in the current SQL schema.'],
    ['Define section and meeting data', 'These structures are required by the use cases but are not yet in the database.'],
    ['Add conflict prevention', 'Room and faculty scheduling rules require additional entities and integrity constraints.']
  ],
  examController: [
    ['Create examination records', 'Create a Scorable item and link Test and Exam subtype records.'],
    ['Maintain exam metadata', 'Enter exam type, date, duration, question count, and maximum marks.'],
    ['Coordinate marks processing', 'Exam mark entry and finalized course grades require additional schema support.']
  ]
};
dashboardWorkflows.default = dashboardWorkflows.student;

function fieldMarkup(field, index) {
  if (field.section) return `<div class="form-section-label">${esc(field.section)}</div>`;
  const id = `field-${field.name}-${index}`;
  const required = field.required ? 'required' : '';
  const requiredMark = field.required ? '<span class="required">*</span>' : '';
  const full = field.full || field.type === 'textarea' ? 'full' : '';
  const min = field.min !== undefined ? `min="${esc(field.min)}"` : '';
  const max = field.maxValue !== undefined ? `max="${esc(field.maxValue)}"` : (field.max !== undefined && field.type !== 'textarea' ? `maxlength="${esc(field.max)}"` : '');
  const maxLength = field.max !== undefined && (field.type === 'textarea' || field.type === 'text') ? `maxlength="${esc(field.max)}"` : '';
  const step = field.step ? `step="${esc(field.step)}"` : '';
  const when = field.when ? `data-when="${esc(Array.isArray(field.when) ? field.when.join('|') : field.when)}" hidden` : '';
  let control = '';
  if (field.type === 'textarea') {
    control = `<textarea id="${id}" name="${esc(field.name)}" placeholder="Enter ${esc(field.label.toLowerCase())}" ${required} ${maxLength}></textarea>`;
  } else if (field.type === 'select') {
    control = `<select id="${id}" name="${esc(field.name)}" ${required}><option value="">Select ${esc(field.label.toLowerCase())}</option>${(field.options || []).map(option => `<option value="${esc(option)}">${esc(option)}</option>`).join('')}</select>`;
  } else {
    control = `<input id="${id}" name="${esc(field.name)}" type="${esc(field.type || 'text')}" placeholder="${field.type === 'number' ? 'Enter a value' : `Enter ${esc(field.label.toLowerCase())}`}" ${required} ${min} ${max} ${maxLength} ${step} />`;
  }
  return `<div class="field ${full}" ${when}><label for="${id}">${esc(field.label)}${requiredMark}</label>${control}${field.hint ? `<span class="field-hint">${esc(field.hint)}</span>` : ''}</div>`;
}

function renderRecordPage(key) {
  const page = pageDefinitions[key];
  const pageLabel = navLabels[key]?.[0] || page.title;
  const hasForm = Array.isArray(page.fields) && page.fields.length > 0;
  const actionButton = hasForm ? `<button class="primary-button" type="button" data-action="open-form"><span class="button-plus">＋</span>${esc(page.action)}</button>` : '';
  const planned = page.planned ? `<div class="planned-banner"><span class="planned-icon">!</span><div><strong>Planned feature · not supported by the supplied schema</strong><p>The requirements describe this capability, but the provided SQL tables do not yet contain the fields and relationships needed to implement it faithfully.</p></div></div>` : '';
  const emptyTitle = page.emptyTitle || 'No records loaded';
  const emptyText = page.emptyText || (hasForm ? 'No records are displayed in this prototype. Use the form to review the fields for this workflow.' : 'This page is ready for a backend connection.');
  const scopeHeading = page.planned ? 'Data model required' : 'Schema alignment';
  const entityChip = page.entity ? `<span class="meta-chip"><strong>Tables</strong> ${esc(page.entity)}</span>` : '';
  contentElement.innerHTML = `
    <div class="page-heading">
      <div><div class="eyebrow">${esc(page.eyebrow || 'WORKSPACE')}</div><h1>${esc(page.title)}</h1><p>${esc(page.description)}</p><div class="meta-strip">${entityChip}<span class="meta-chip"><strong>Mode</strong> ${hasForm ? 'Entry form preview' : 'Read-only preview'}</span></div></div>
      ${actionButton}
    </div>
    ${planned}
    <div class="page-columns">
      <section class="action-panel">
        <h2>${hasForm ? 'Record workspace' : 'Workspace overview'}</h2>
        <p>${hasForm ? 'There are no records shown here. This screen focuses on the fields needed to carry out the selected task.' : 'This page does not display personal or institutional records until the application is connected to a data source.'}</p>
        <div class="empty-state">
          <span class="empty-icon" aria-hidden="true">${esc(icons[key] || 'O')}</span>
          <h3>${esc(emptyTitle)}</h3>
          <p>${esc(emptyText)}</p>
          ${hasForm ? `<button class="secondary-button" type="button" data-action="open-form">${esc(page.action)}</button>` : ''}
        </div>
        ${hasForm ? `<section class="form-panel" id="formPanel" aria-label="${esc(page.formTitle)}">
          <div class="form-heading"><div><h2>${esc(page.formTitle)}</h2><p>Fields marked with an asterisk are required by this screen.</p></div><button class="close-form" type="button" data-action="close-form" aria-label="Close form">×</button></div>
          <form id="recordForm" novalidate>
            <div class="form-grid">${page.fields.map(fieldMarkup).join('')}</div>
            <div class="form-actions"><button class="secondary-button" type="reset">Clear fields</button><button class="primary-button" type="submit">Validate form</button></div>
            <div class="form-feedback" id="formFeedback" role="status" aria-live="polite"></div>
          </form>
        </section>` : ''}
      </section>
      <aside>
        <section class="support-card">
          <h3>${scopeHeading}</h3>
          <p>${esc(page.note || 'This screen is aligned to the current SQL schema.')}</p>
        </section>
        <section class="support-card">
          <h3>What happens here?</h3>
          <p>${hasForm ? 'The form provides a simple view of the information an actor would enter. In a connected application, the backend would validate foreign keys and database constraints before saving.' : 'Once authentication and a backend are available, this screen can be populated with records for the signed-in actor.'}</p>
        </section>
        <section class="support-card warning">
          <span class="tag">Prototype limitation</span>
          <h3>No database actions</h3>
          <p>Submitting a form only checks the browser inputs. It does not save or send any information to SQL Server.</p>
        </section>
      </aside>
    </div>`;
  document.getElementById('breadcrumbCurrent').textContent = pageLabel.toUpperCase();
  if (hasForm) setupForm(page);
}

function setupForm(page) {
  const formPanel = document.getElementById('formPanel');
  const form = document.getElementById('recordForm');
  const feedback = document.getElementById('formFeedback');
  const kindSelect = form.querySelector('[name="AssessmentKind"]');
  if (kindSelect) {
    kindSelect.addEventListener('change', () => {
      form.querySelectorAll('[data-when]').forEach(wrapper => {
        const allowed = wrapper.dataset.when.split('|');
        const visible = allowed.includes(kindSelect.value);
        wrapper.hidden = !visible;
        const input = wrapper.querySelector('input, textarea, select');
        if (input) {
          input.disabled = !visible;
          if (!visible) input.value = '';
        }
      });
    });
  }
  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      feedback.classList.remove('show');
      form.querySelectorAll('[data-when]').forEach(wrapper => {
        wrapper.hidden = true;
        const input = wrapper.querySelector('input, textarea, select');
        if (input) input.disabled = true;
      });
    }, 0);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    feedback.classList.remove('show');
    const invalid = [...form.querySelectorAll('input:not(:disabled), select:not(:disabled), textarea:not(:disabled)')]
      .find(control => !control.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    const datePairs = [['StartDate', 'EndDate'], ['ChairStartDate', 'ChairEndDate']];
    for (const [startName, endName] of datePairs) {
      const start = form.elements[startName]?.value;
      const end = form.elements[endName]?.value;
      if (start && end && end < start) {
        const endControl = form.elements[endName];
        endControl.setCustomValidity('End date must be on or after the start date.');
        endControl.reportValidity();
        endControl.setCustomValidity('');
        return;
      }
    }
    feedback.textContent = 'The fields pass the browser checks. No record was saved: connect a backend/API to persist this form in Orgrad’s SQL database.';
    feedback.classList.add('show');
    showToast('Form validated. No data was saved in this frontend preview.');
  });
  form.querySelectorAll('input, select, textarea').forEach(control => {
    control.addEventListener('input', () => control.setCustomValidity(''));
  });
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastElement.classList.remove('show'), 3800);
}

function navigateTo(page) {
  if (page !== 'overview' && !getAllNavItems(currentActor).includes(page)) return;
  currentPage = page;
  renderNavigation();
  if (page === 'overview') renderDashboard();
  else renderRecordPage(page);
  sidebar.classList.remove('open');
  contentElement.focus({ preventScroll: true });
}

navElement.addEventListener('click', event => {
  const button = event.target.closest('[data-page]');
  if (button) navigateTo(button.dataset.page);
});

contentElement.addEventListener('click', event => {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    navigateTo(pageButton.dataset.page);
    return;
  }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'open-form') {
    const panel = document.getElementById('formPanel');
    if (panel) {
      panel.classList.add('open');
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      panel.querySelector('input:not(:disabled), select:not(:disabled), textarea:not(:disabled)')?.focus({ preventScroll: true });
    }
  } else if (action === 'close-form') {
    document.getElementById('formPanel')?.classList.remove('open');
  }
});

actorSelect.addEventListener('change', () => {
  currentActor = actorSelect.value;
  currentPage = 'overview';
  updateActorHeader();
  renderNavigation();
  renderDashboard();
});

document.getElementById('mobileMenu').addEventListener('click', () => sidebar.classList.toggle('open'));
document.addEventListener('click', event => {
  if (window.innerWidth <= 820 && sidebar.classList.contains('open') && !sidebar.contains(event.target) && !event.target.closest('#mobileMenu')) {
    sidebar.classList.remove('open');
  }
});

updateActorHeader();
renderNavigation();
renderDashboard();
