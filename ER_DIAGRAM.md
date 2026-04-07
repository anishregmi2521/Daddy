# IT Training Group Database - ER Diagram & Design

## Scenario Summary

- 10 Instructors maximum
- Up to 100 trainees per training session
- 4 Advanced technology courses
- Each course taught by 4+ instructors (teaching teams)
- Each instructor: max 2 teaching teams OR research assignment
- Each trainee: 1 course per training session

## Entities and Attributes

### 1. INSTRUCTORS

- InstructorID (PK)
- FirstName
- LastName
- Email (UNIQUE)
- Specialization
- Phone
- HireDate
- Status (Active/Inactive)

### 2. COURSES

- CourseID (PK)
- CourseName
- Description
- Level (Beginner/Intermediate/Advanced)
- Duration (weeks)
- Prerequisites
- CreatedDate

### 3. TEACHING_TEAMS

- TeamID (PK)
- TeamName
- CourseID (FK → COURSES)
- CreatedDate
- (Constraint: Each course has multiple teams, min 1 team with 4+ instructors)

### 4. TEAM_MEMBERS (Junction Table)

- TeamMemberID (PK)
- TeamID (FK → TEACHING_TEAMS)
- InstructorID (FK → INSTRUCTORS)
- JoinDate
- Role (Lead Instructor / Co-Instructor)
- (Constraint: Each instructor max 2 teams OR research)

### 5. INSTRUCTOR_STATUS

- StatusID (PK)
- InstructorID (FK → INSTRUCTORS)
- AssignmentType (Teaching / Research)
- AssignmentDate
- EndDate (nullable)

### 6. TRAINING_SESSIONS

- SessionID (PK)
- CourseID (FK → COURSES)
- SessionName
- StartDate
- EndDate
- MaxCapacity (≤100)
- CurrentEnrollment
- Location
- Status (Scheduled/Ongoing/Completed)

### 7. TRAINEES

- TraineeID (PK)
- FirstName
- LastName
- Email (UNIQUE)
- Phone
- Company
- RegistrationDate
- Status (Active/Inactive)

### 8. ENROLLMENTS (Junction Table)

- EnrollmentID (PK)
- TraineeID (FK → TRAINEES)
- SessionID (FK → TRAINING_SESSIONS)
- EnrollmentDate
- CompletionStatus (Enrolled/In Progress/Completed/Dropped)
- Grade (nullable, 0-100)
- Attendance (%)

## Relationships

```
INSTRUCTORS
    ├── (1:M) → TEAM_MEMBERS
    ├── (1:M) → INSTRUCTOR_STATUS
    └── (M:N via TEAM_MEMBERS) ↔ TEACHING_TEAMS

COURSES
    ├── (1:M) → TEACHING_TEAMS
    └── (1:M) → TRAINING_SESSIONS

TEACHING_TEAMS
    ├── (M:N via TEAM_MEMBERS) ↔ INSTRUCTORS
    └── (M from TEAM_MEMBERS with constraint min 4)

TRAINING_SESSIONS
    ├── (M:N via ENROLLMENTS) ↔ TRAINEES
    └── (M from COURSES)

TRAINEES
    └── (M:N via ENROLLMENTS) ↔ TRAINING_SESSIONS
```

## Key Constraints

1. **Cardinality Constraints:**
   - Max 10 instructors in system
   - Max 100 trainees per training session
   - Min 4 instructors per teaching team
   - Max 2 teaching teams per instructor OR assignment to research
   - Each trainee in max 1 session at a time

2. **Business Rules:**
   - Each course must have at least 1 teaching team
   - Each teaching team must belong to exactly 1 course
   - Each instructor can be in multiple teams (max 2) or assigned to research
   - Each trainee enrolls in exactly 1 training session
   - Training session capacity ≤ 100 trainees
   - 4 courses total in the system

3. **Data Integrity:**
   - Unique emails for instructors and trainees
   - Status tracking for both instructors and trainees
   - Enrollment date tracking and completion status
   - Cascading updates for course/session deletions

## Mermaid ER Diagram

```mermaid
erDiagram
    INSTRUCTORS ||--o{ TEAM_MEMBERS : "1 Instructor to Many Teams"
    INSTRUCTORS ||--o{ INSTRUCTOR_STATUS : "has"
    COURSES ||--o{ TEACHING_TEAMS : "has"
    COURSES ||--o{ TRAINING_SESSIONS : "offers"
    TEACHING_TEAMS ||--o{ TEAM_MEMBERS : "contains"
    TRAINING_SESSIONS ||--o{ ENROLLMENTS : "has"
    TRAINEES ||--o{ ENROLLMENTS : "enrolls in"

    INSTRUCTORS {
        int instructorId PK
        string firstName
        string lastName
        string email UK
        string specialization
        string phone
        date hireDate
        string status
    }

    COURSES {
        int courseId PK
        string courseName
        string description
        string level
        int duration
        string prerequisites
        date createdDate
    }

    TEACHING_TEAMS {
        int teamId PK
        string teamName
        int courseId FK
        date createdDate
    }

    TEAM_MEMBERS {
        int teamMemberId PK
        int teamId FK
        int instructorId FK
        date joinDate
        string role
    }

    INSTRUCTOR_STATUS {
        int statusId PK
        int instructorId FK
        string assignmentType
        date assignmentDate
        date endDate
    }

    TRAINING_SESSIONS {
        int sessionId PK
        int courseId FK
        string sessionName
        date startDate
        date endDate
        int maxCapacity
        int currentEnrollment
        string location
        string status
    }

    TRAINEES {
        int traineeId PK
        string firstName
        string lastName
        string email UK
        string phone
        string company
        date registrationDate
        string status
    }

    ENROLLMENTS {
        int enrollmentId PK
        int traineeId FK
        int sessionId FK
        date enrollmentDate
        string completionStatus
        int grade
        int attendance
    }
```
