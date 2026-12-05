CREATE DATABASE OrgradDB;
GO

USE OrgradDB
GO

CREATE TABLE Person (
    PersonID INT IDENTITY(1,1) PRIMARY KEY,
    FirstName NVARCHAR(80) NOT NULL,
    LastName NVARCHAR(80) NOT NULL,
    Email NVARCHAR(254) UNIQUE,
    Phone NVARCHAR(30),
    DateOfBirth DATE,
    Address NVARCHAR(300)
);
GO

CREATE TABLE Student (
    StudID INT PRIMARY KEY,
    RegistrationNumber NVARCHAR(40) NOT NULL UNIQUE,
    AdmissionDate DATE NOT NULL,
    CurrentCGPA DECIMAL(4,2),

    CONSTRAINT FK_Student_Person
        FOREIGN KEY (StudID)
        REFERENCES Person(PersonID),

    CONSTRAINT CK_Student_CGPA
        CHECK (CurrentCGPA IS NULL OR CurrentCGPA BETWEEN 0 AND 4)
);
GO

CREATE TABLE Employee (
    EmpID INT PRIMARY KEY,
    EmployeeNumber NVARCHAR(40) NOT NULL UNIQUE,
    HireDate DATE NOT NULL,
    EmploymentStatus NVARCHAR(30) NOT NULL,
    Salary DECIMAL(12,2),

    CONSTRAINT FK_Employee_Person
        FOREIGN KEY (EmpID)
        REFERENCES Person(PersonID),

    CONSTRAINT CK_Employee_Salary
        CHECK (Salary IS NULL OR Salary >= 0)
);
GO

CREATE TABLE Alumnus (
    StudID INT PRIMARY KEY,
    GPA DECIMAL(4,2),
    GraduationDate DATE,
    GraduationYear SMALLINT,

    CONSTRAINT FK_Alumnus_Person
        FOREIGN KEY (StudID)
        REFERENCES Person(PersonID),

    CONSTRAINT CK_Alumnus_GPA
        CHECK (GPA IS NULL OR GPA BETWEEN 0 AND 4)
);
GO

CREATE TABLE Department (
    DepartmentID INT IDENTITY(1,1) PRIMARY KEY,
    DepartmentName NVARCHAR(150) NOT NULL,
    DepartmentCode NVARCHAR(20) NOT NULL UNIQUE,
    OfficeLocation NVARCHAR(200),
    ContactMail NVARCHAR(254),
    ChairID INT,
    ChairStartDate DATE,
    ChairEndDate DATE,

    CONSTRAINT CK_Department_ChairDates
        CHECK (
            ChairEndDate IS NULL
            OR ChairStartDate IS NULL
            OR ChairEndDate >= ChairStartDate
        )
);
GO

CREATE TABLE Staff (
    PersonID INT PRIMARY KEY,
    DepartmentID INT NOT NULL,
    JobTitle NVARCHAR(100),
    Shift NVARCHAR(50),

    CONSTRAINT FK_Staff_Employee
        FOREIGN KEY (PersonID)
        REFERENCES Employee(EmpID),

    CONSTRAINT FK_Staff_Department
        FOREIGN KEY (DepartmentID)
        REFERENCES Department(DepartmentID)
);
GO

CREATE TABLE Faculty (
    PersonID INT PRIMARY KEY,
    Specialization NVARCHAR(200),
    OfficeNumber NVARCHAR(30),
    AcademicRank NVARCHAR(80),
    JobTitle NVARCHAR(100),
    Shift NVARCHAR(50),

    CONSTRAINT FK_Faculty_Employee
        FOREIGN KEY (PersonID)
        REFERENCES Employee(EmpID)
);
GO

-- A department chair must be a member of Staff.
ALTER TABLE Department
ADD CONSTRAINT FK_Department_Chair
    FOREIGN KEY (ChairID)
    REFERENCES Staff(PersonID);
GO

CREATE TABLE StudentAssistant (
    PersonID INT PRIMARY KEY,
    DepartmentID INT NOT NULL,
    Description NVARCHAR(500),
    TotalHours DECIMAL(8,2),
    HourlyRate DECIMAL(10,2) NOT NULL,
    EmploymentEnd DATE,

    CONSTRAINT FK_StudentAssistant_Student
        FOREIGN KEY (PersonID)
        REFERENCES Student(StudID),

    CONSTRAINT FK_StudentAssistant_Employee
        FOREIGN KEY (PersonID)
        REFERENCES Employee(EmpID),

    CONSTRAINT FK_StudentAssistant_Department
        FOREIGN KEY (DepartmentID)
        REFERENCES Department(DepartmentID),

    CONSTRAINT CK_StudentAssistant_HourlyRate
        CHECK (HourlyRate >= 0),

    CONSTRAINT CK_StudentAssistant_TotalHours
        CHECK (TotalHours IS NULL OR TotalHours >= 0)
);
GO

CREATE TABLE GraduateStudent (
    PersonID INT PRIMARY KEY,
    ResearchArea NVARCHAR(200),
    ThesisTitle NVARCHAR(300),
    SuperVisor NVARCHAR(200),

    CONSTRAINT FK_GraduateStudent_Student
        FOREIGN KEY (PersonID)
        REFERENCES Student(StudID)
);
GO

CREATE TABLE UndergraduateStudent (
    PersonID INT PRIMARY KEY,
    StudyYear SMALLINT,
    Major NVARCHAR(100),
    Minor NVARCHAR(100),

    CONSTRAINT FK_UndergraduateStudent_Student
        FOREIGN KEY (PersonID)
        REFERENCES Student(StudID)
);
GO

CREATE TABLE DegreeProgram (
    DegreeProgramID INT IDENTITY(1,1) PRIMARY KEY,
    DepartmentID INT NOT NULL,
    ProgramCode NVARCHAR(30) NOT NULL UNIQUE,
    ProgramName NVARCHAR(150) NOT NULL,
    TotalCreditHours INT NOT NULL,
    Duration NVARCHAR(50),

    CONSTRAINT FK_DegreeProgram_Department
        FOREIGN KEY (DepartmentID)
        REFERENCES Department(DepartmentID),

    CONSTRAINT CK_DegreeProgram_CreditHours
        CHECK (TotalCreditHours > 0)
);
GO

CREATE TABLE DegreeHistory (
    HistoryID INT IDENTITY(1,1) PRIMARY KEY,
    PersonID INT NOT NULL,
    DegreeProgramID INT NOT NULL,
    StartDate DATE,
    EndDate DATE,

    CONSTRAINT FK_DegreeHistory_Student
        FOREIGN KEY (PersonID)
        REFERENCES Student(StudID),

    CONSTRAINT FK_DegreeHistory_DegreeProgram
        FOREIGN KEY (DegreeProgramID)
        REFERENCES DegreeProgram(DegreeProgramID),

    CONSTRAINT CK_DegreeHistory_Dates
        CHECK (
            EndDate IS NULL
            OR StartDate IS NULL
            OR EndDate >= StartDate
        )
);
GO

CREATE TABLE Semester (
    SemesterID INT IDENTITY(1,1) PRIMARY KEY,
    SemesterName NVARCHAR(80) NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    SemesterStatus NVARCHAR(30),

    CONSTRAINT CK_Semester_Dates
        CHECK (EndDate >= StartDate)
);
GO

CREATE TABLE Curriculum (
    CurriculumID INT IDENTITY(1,1) PRIMARY KEY,
    DegreeProgramID INT NOT NULL,
    SemesterID INT NOT NULL,
    Version NVARCHAR(30) NOT NULL,
    PrimaryBook NVARCHAR(300),
    SecondaryBook NVARCHAR(300),

    CONSTRAINT FK_Curriculum_DegreeProgram
        FOREIGN KEY (DegreeProgramID)
        REFERENCES DegreeProgram(DegreeProgramID),

    CONSTRAINT FK_Curriculum_Semester
        FOREIGN KEY (SemesterID)
        REFERENCES Semester(SemesterID)
);
GO

CREATE TABLE Course (
    CourseID INT IDENTITY(1,1) PRIMARY KEY,
    SemesterID INT NOT NULL,
    CurriculumID INT NOT NULL,
    PrerequisiteCourse INT,
    CourseCode NVARCHAR(30) NOT NULL UNIQUE,
    CourseName NVARCHAR(150) NOT NULL,
    CreditHours DECIMAL(4,1) NOT NULL,
    Description NVARCHAR(MAX),

    CONSTRAINT FK_Course_Semester
        FOREIGN KEY (SemesterID)
        REFERENCES Semester(SemesterID),

    CONSTRAINT FK_Course_Curriculum
        FOREIGN KEY (CurriculumID)
        REFERENCES Curriculum(CurriculumID),

    CONSTRAINT FK_Course_Prerequisite
        FOREIGN KEY (PrerequisiteCourse)
        REFERENCES Course(CourseID),

    CONSTRAINT CK_Course_CreditHours
        CHECK (CreditHours > 0),

    CONSTRAINT CK_Course_Prerequisite
        CHECK (
            PrerequisiteCourse IS NULL
            OR PrerequisiteCourse <> CourseID
        )
);
GO


CREATE TABLE Topic (
    TopicID INT IDENTITY(1,1) PRIMARY KEY,
    CourseID INT NOT NULL,
    TopicName NVARCHAR(150) NOT NULL,
    CourseCode NVARCHAR(30),
    Description NVARCHAR(MAX),

    CONSTRAINT FK_Topic_Course
        FOREIGN KEY (CourseID)
        REFERENCES Course(CourseID)
);
GO


CREATE TABLE Teaches (
    PersonID INT NOT NULL,
    CourseID INT NOT NULL,

    PRIMARY KEY (PersonID, CourseID),

    CONSTRAINT FK_Teaches_Faculty
        FOREIGN KEY (PersonID)
        REFERENCES Faculty(PersonID),

    CONSTRAINT FK_Teaches_Course
        FOREIGN KEY (CourseID)
        REFERENCES Course(CourseID)
);
GO


CREATE TABLE Enrollment (
    StudID INT NOT NULL,
    CourseID INT NOT NULL,

    PRIMARY KEY (StudID, CourseID),

    CONSTRAINT FK_Enrollment_Student
        FOREIGN KEY (StudID)
        REFERENCES Student(StudID),

    CONSTRAINT FK_Enrollment_Course
        FOREIGN KEY (CourseID)
        REFERENCES Course(CourseID)
);
GO


CREATE TABLE TeachingAssistant (
    PersonID INT PRIMARY KEY,
    DepartmentID INT NOT NULL,
    CourseID INT NOT NULL,
    TeachingHours DECIMAL(8,2),
    OfficeHours NVARCHAR(200),

    CONSTRAINT FK_TeachingAssistant_StudentAssistant
        FOREIGN KEY (PersonID)
        REFERENCES StudentAssistant(PersonID),

    CONSTRAINT FK_TeachingAssistant_Department
        FOREIGN KEY (DepartmentID)
        REFERENCES Department(DepartmentID),

    CONSTRAINT FK_TeachingAssistant_Course
        FOREIGN KEY (CourseID)
        REFERENCES Course(CourseID)
);
GO


CREATE TABLE ResearchAssistant (
    PersonID INT PRIMARY KEY,
    DepartmentID INT NOT NULL,
    ResearchProject NVARCHAR(300),
    ResearchArea NVARCHAR(200),
    ResearchHours DECIMAL(8,2),

    CONSTRAINT FK_ResearchAssistant_StudentAssistant
        FOREIGN KEY (PersonID)
        REFERENCES StudentAssistant(PersonID),

    CONSTRAINT FK_ResearchAssistant_Department
        FOREIGN KEY (DepartmentID)
        REFERENCES Department(DepartmentID)
);
GO


CREATE TABLE Scorable (
    ScorableID INT IDENTITY(1,1) PRIMARY KEY,
    CourseID INT NOT NULL,
    CurriculumID INT,
    UploadedBy INT,
    TopicName NVARCHAR(150),
    Description NVARCHAR(MAX),
    DueDate DATETIME2,
    MaxMarks DECIMAL(8,2) NOT NULL,
    Weightage DECIMAL(5,2) NOT NULL,

    CONSTRAINT FK_Scorable_Course
        FOREIGN KEY (CourseID)
        REFERENCES Course(CourseID),

    CONSTRAINT FK_Scorable_Curriculum
        FOREIGN KEY (CurriculumID)
        REFERENCES Curriculum(CurriculumID),

    CONSTRAINT FK_Scorable_Faculty
        FOREIGN KEY (UploadedBy)
        REFERENCES Faculty(PersonID),

    CONSTRAINT CK_Scorable_MaxMarks
        CHECK (MaxMarks > 0),

    CONSTRAINT CK_Scorable_Weightage
        CHECK (Weightage BETWEEN 0 AND 100)
);
GO


CREATE TABLE Assignment (
    AsgnID INT PRIMARY KEY,
    FileFormat NVARCHAR(50),
    Instructions NVARCHAR(MAX),

    CONSTRAINT FK_Assignment_Scorable
        FOREIGN KEY (AsgnID)
        REFERENCES Scorable(ScorableID)
);
GO


CREATE TABLE Project (
    ProjectID INT PRIMARY KEY,
    GroupSize INT NOT NULL,

    CONSTRAINT FK_Project_Assignment
        FOREIGN KEY (ProjectID)
        REFERENCES Assignment(AsgnID),

    CONSTRAINT CK_Project_GroupSize
        CHECK (GroupSize > 0)
);
GO

CREATE TABLE Homework (
    HomeworkID INT PRIMARY KEY,

    CONSTRAINT FK_Homework_Assignment
        FOREIGN KEY (HomeworkID)
        REFERENCES Assignment(AsgnID)
);
GO


CREATE TABLE Test (
    TestID INT PRIMARY KEY,
    Duration INT NOT NULL,
    TotalQuestions INT NOT NULL,

    CONSTRAINT FK_Test_Scorable
        FOREIGN KEY (TestID)
        REFERENCES Scorable(ScorableID),

    CONSTRAINT CK_Test_Duration
        CHECK (Duration > 0),

    CONSTRAINT CK_Test_TotalQuestions
        CHECK (TotalQuestions > 0)
);
GO


CREATE TABLE Quiz (
    QuizID INT PRIMARY KEY,
    Duration INT,
    QuizType NVARCHAR(80),

    CONSTRAINT FK_Quiz_Test
        FOREIGN KEY (QuizID)
        REFERENCES Test(TestID)
);
GO

CREATE TABLE Exam (
    ExamID INT PRIMARY KEY,
    ExamDate DATETIME2,
    Type NVARCHAR(30),

    CONSTRAINT FK_Exam_Test
        FOREIGN KEY (ExamID)
        REFERENCES Test(TestID)
);
GO


CREATE TABLE Question (
    QuestionID INT IDENTITY(1,1) PRIMARY KEY,
    TestID INT NOT NULL,

    CONSTRAINT FK_Question_Test
        FOREIGN KEY (TestID)
        REFERENCES Test(TestID)
);
GO

CREATE TABLE Deliverable (
    StudID INT NOT NULL,
    AsgnID INT NOT NULL,
    ScoreGiven DECIMAL(8,2),

    PRIMARY KEY (StudID, AsgnID),

    CONSTRAINT FK_Deliverable_Student
        FOREIGN KEY (StudID)
        REFERENCES Student(StudID),

    CONSTRAINT FK_Deliverable_Assignment
        FOREIGN KEY (AsgnID)
        REFERENCES Assignment(AsgnID),

    CONSTRAINT CK_Deliverable_Score
        CHECK (ScoreGiven IS NULL OR ScoreGiven >= 0)
);
GO

CREATE TABLE Transcript (
    TranscriptID INT IDENTITY(1,1) PRIMARY KEY,
    CGPA DECIMAL(4,2),
    IssueDate DATE NOT NULL,

    CONSTRAINT CK_Transcript_CGPA
        CHECK (CGPA IS NULL OR CGPA BETWEEN 0 AND 4)
);
GO


CREATE TABLE Score (
    ScoreID INT IDENTITY(1,1) PRIMARY KEY,
    StudID INT NOT NULL,
    GradableID INT NOT NULL,
    TranscriptID INT,

    CONSTRAINT FK_Score_Student
        FOREIGN KEY (StudID)
        REFERENCES Student(StudID),

    CONSTRAINT FK_Score_Scorable
        FOREIGN KEY (GradableID)
        REFERENCES Scorable(ScorableID),

    CONSTRAINT FK_Score_Transcript
        FOREIGN KEY (TranscriptID)
        REFERENCES Transcript(TranscriptID)
);
GO
