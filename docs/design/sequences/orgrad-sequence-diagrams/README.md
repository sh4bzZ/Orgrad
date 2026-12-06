# Orgrad sequence diagrams

This folder contains five independent PlantUML sequence diagrams inferred from the Orgrad project schema and use cases.

## Files

1. `01-student-registers-course.puml` — Student registers a course.
2. `02-admin-updates-curriculum.puml` — Academic administrator updates a curriculum.
3. `03-faculty-uploads-lecture.puml` — Faculty uploads lecture material.
4. `04-faculty-manages-attendance.puml` — Faculty creates, reads, updates, and deletes attendance.
5. `05-student-views-curriculum.puml` — Student views their programme curriculum.
6. `all-use-cases.puml` — all five diagrams concatenated into one source file (five separate `@startuml` blocks).

## Notation used

- Solid arrows (`->`) are function/method calls and are labelled in call notation.
- Dotted arrows (`-->`) are returned data, results, or status messages.
- `activate` / `deactivate` show participant execution/activation bars.
- `alt` / `else` / `end` show alternative success, validation, and failure paths.
- The database participant is PGlite running in the browser. There is no separate network API server in this architecture.

## Important schema assumptions and placeholders

The diagrams distinguish features supported by the supplied schema from features inferred as desired behaviour:

- Course registration can use `Student`, `Course`, `Semester`, and `Enrollment`. Registration windows, section capacity, and reliable prerequisite-completion checks are not modelled.
- Curriculum maintenance uses `Curriculum` and the `Course.CurriculumID` relationship. A dedicated curriculum-course association table, course categories, and course sequence are absent.
- Lecture uploading requires a `Lecture`/`LectureAttachment` metadata table and a browser-side file-storage component. Neither is in the supplied schema; both are shown as placeholders.
- Attendance CRUD requires attendance-session and attendance-record tables. They are not in the supplied schema. `Teaches` can support the faculty-course authorization check, and `Enrollment` can support a course roster.
- Student curriculum viewing can use `DegreeHistory`, `DegreeProgram`, `Curriculum`, `Semester`, and `Course`.

These are design-level sequence diagrams, not a claim that the placeholder operations are already implemented.

## Rendering

Open an individual `.puml` file in a PlantUML-capable editor or render it with PlantUML. The combined file contains multiple diagrams and can be rendered as multiple outputs by PlantUML.

Official syntax reference: https://plantuml.com/sequence-diagram
