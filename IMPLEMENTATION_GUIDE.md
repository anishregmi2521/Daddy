# IT Training Group Database System - Implementation Summary

## Project Overview

A complete IT Training Group Database Management System built with Node.js, Express, MySQL2, and HTML/CSS/JavaScript dashboard.

**System Constraints:**

- 10 Instructors maximum
- 100 Trainees per training session maximum
- 4 Advanced technology courses
- Each course taught by 4+ instructors (teaching teams)
- Each instructor: maximum 2 teaching teams OR research assignment
- Each trainee: 1 course per training session

## Database Architecture

### Tables (7 Core Tables)

1. **Instructor**
   - instructor_id (INT, PK)
   - name (VARCHAR 50)
   - specialization (VARCHAR 50)
   - status (ENUM: 'Teaching', 'Research')

2. **Course**
   - course_id (INT, PK)
   - course_name (VARCHAR 50)
   - duration (INT) - weeks

3. **Training_Session**
   - session_id (INT, PK)
   - start_date (DATE)
   - end_date (DATE)
   - max_trainees (INT, DEFAULT 100, CHECK ≤100)

4. **Trainee**
   - trainee_id (INT, PK)
   - name (VARCHAR 50)
   - email (VARCHAR 50)
   - phone (VARCHAR 15)

5. **Teaching_Team**
   - team_id (INT, PK)
   - course_id (INT, FK → Course)

6. **Instructor_Team** (Junction Table)
   - instructor_id (INT, FK → Instructor)
   - team_id (INT, FK → Teaching_Team)
   - PK: (instructor_id, team_id)

7. **Enrollment** (Junction Table)
   - enrollment_id (INT, PK)
   - trainee_id (INT, FK → Trainee)
   - course_id (INT, FK → Course)
   - session_id (INT, FK → Training_Session)
   - UNIQUE: (trainee_id, session_id)

### Database Triggers

1. **limit_instructors** - Prevents insertion of more than 10 instructors
2. **max_two_teams** - Prevents instructor from joining more than 2 teams
3. **max_trainees_session** - Prevents enrollment of more than 100 trainees per session

## API Endpoints

### Dashboard Statistics

- `GET /api/dashboard/stats` - Returns total counts of all entities

### Instructors

- `GET /api/instructors` - Get all instructors
- `POST /api/instructors` - Add new instructor
- `PUT /api/instructors/:id` - Update instructor
- `DELETE /api/instructors/:id` - Delete instructor

### Courses

- `GET /api/courses` - Get all courses
- `POST /api/courses` - Add new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Trainees

- `GET /api/trainees` - Get all trainees
- `POST /api/trainees` - Add new trainee
- `PUT /api/trainees/:id` - Update trainee
- `DELETE /api/trainees/:id` - Delete trainee

### Training Sessions

- `GET /api/training-sessions` - Get all sessions
- `POST /api/training-sessions` - Add new session
- `PUT /api/training-sessions/:id` - Update session
- `DELETE /api/training-sessions/:id` - Delete session

### Teaching Teams

- `GET /api/teaching-teams` - Get all teams
- `POST /api/teaching-teams` - Create new team
- `PUT /api/teaching-teams/:id` - Update team
- `DELETE /api/teaching-teams/:id` - Delete team

### Team Members

- `POST /api/team-members` - Add instructor to team (validates max 2 teams)
- `DELETE /api/team-members/:teamId/:instructorId` - Remove instructor from team

### Enrollments

- `GET /api/enrollments` - Get all enrollments
- `POST /api/enrollments` - Create enrollment (validates max 100 per session)
- `PUT /api/enrollments/:id` - Update enrollment
- `DELETE /api/enrollments/:id` - Delete enrollment

## Technology Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - MySQL database driver with promise support
- **dotenv** - Environment configuration

### Frontend

- **HTML5** - Semantic markup
- **CSS3** - Responsive design with Flexbox and Grid
- **Vanilla JavaScript** - DOM manipulation and API communication
- **Fetch API** - Asynchronous HTTP requests

### Database

- **MySQL** - Relational database with triggers for business logic

## Project Structure

```
dbstudio/
├── src/
│   ├── index.js           # Express server setup
│   ├── config.js          # Environment variables
│   ├── database.js        # MySQL connection & queries
│   ├── queries.js         # Query functions (CRUD operations)
│   └── routes.js          # API route definitions
├── public/
│   └── dashboard.html     # Interactive web dashboard
├── prisma/
│   └── schema.prisma      # Prisma schema (reference)
├── package.json           # Dependencies
├── database.sql           # Initial SQL setup
└── ER_DIAGRAM.md          # Entity-Relationship diagram
```

## Features

### Dashboard Features

1. **Dashboard Overview**
   - Real-time statistics for all entities
   - Quick metrics on instructors, courses, trainees, sessions, enrollments, teams

2. **Instructor Management**
   - Add new instructors with ID, name, specialization, and status (Teaching/Research)
   - View all instructors in a sortable table
   - Search and filter by name or specialization
   - Delete instructors

3. **Course Management**
   - Add new courses with ID, name, and duration
   - View all courses
   - Search functionality
   - Delete courses

4. **Trainee Management**
   - Add new trainees with ID, name, email, and phone
   - View all trainees
   - Search functionality
   - Delete trainees

5. **Training Session Management**
   - Create training sessions with ID, start date, end date, and capacity (max 100)
   - View all sessions
   - Search functionality
   - Delete sessions

6. **Teaching Team Management**
   - Create teams with ID and course assignment
   - Add instructors to teams (validates max 2 teams per instructor)
   - View team members
   - Delete teams

7. **Enrollment Management**
   - Enroll trainees in courses/sessions with IDs
   - Track enrollment status
   - Validate max 100 trainees per session
   - View all enrollments
   - Delete enrollments

## User Interface

### Design

- **Color Scheme**: Purple gradient (Primary: #667eea, Secondary: #764ba2)
- **Responsive Layout**: Mobile-friendly design
- **Tab Navigation**: Easy switching between different sections
- **Form Validation**: Client-side validation with user feedback
- **Alert System**: Success and error notifications

### Components

- Statistics Cards (Dashboard)
- Data Tables with actions
- Form Sections with organized fields
- Search Bars for filtering
- Action Buttons (Add, Update, Delete)
- Status Badges (Teaching/Research)

## Setup & Installation

### Prerequisites

- Node.js (v14+)
- MySQL Server running
- Environment variables configured

### Environment Variables (.env)

```
DATABASE_URL=mysql://username:password@localhost:3306/TRAINING
```

### Installation Steps

1. Clone the repository
2. Install dependencies: `npm install`
3. Configure MySQL database with provided SQL script
4. Create `.env` file with DATABASE_URL
5. Start the server: `npm start` or `node src/index.js`
6. Access dashboard at `http://localhost:3000`

## Business Logic Validation

### Constraints Implemented

1. **Instructor Limits**
   - Maximum 10 instructors (database trigger)
   - Maximum 2 teams per instructor (API validation + trigger)
   - Can be in research instead of teaching teams

2. **Trainee Limits**
   - Maximum 100 trainees per training session (API validation + trigger)
   - One course per session (database unique constraint)

3. **Course & Team Constraints**
   - 4 advanced technology courses (business rule)
   - Minimum 4 instructors per team (can be validated via SELECT query)

## Error Handling

### Backend Error Handling

- Try-catch blocks for database errors
- Graceful error responses
- Validation checks at API endpoints
- CORS middleware for cross-origin requests

### Frontend Error Handling

- Alert notifications for success/error
- Confirmation dialogs for destructive actions
- Input validation before submission
- Loading indicators for async operations

## Database Queries

### Dashboard Statistics

```sql
SELECT
  (SELECT COUNT(*) FROM Instructor) as instructor_count,
  (SELECT COUNT(*) FROM Course) as course_count,
  (SELECT COUNT(*) FROM Trainee) as trainee_count,
  (SELECT COUNT(*) FROM Training_Session) as session_count,
  (SELECT COUNT(*) FROM Enrollment) as enrollment_count,
  (SELECT COUNT(*) FROM Teaching_Team) as team_count
```

### Team Members with Details

```sql
SELECT tt.team_id, tt.course_id, c.course_name, tt.team_name,
  COUNT(it.instructor_id) as member_count,
  GROUP_CONCAT(i.name SEPARATOR ', ') as members
FROM Teaching_Team tt
JOIN Course c ON tt.course_id = c.course_id
LEFT JOIN Instructor_Team it ON tt.team_id = it.team_id
LEFT JOIN Instructor i ON it.instructor_id = i.instructor_id
GROUP BY tt.team_id, tt.course_id, c.course_name, tt.team_name
```

### Enrollments with Details

```sql
SELECT e.enrollment_id, e.trainee_id, t.name as trainee_name,
  e.session_id, e.course_id, c.course_name,
  e.enrollment_date, e.completion_status, e.grade, e.attendance
FROM Enrollment e
JOIN Trainee t ON e.trainee_id = t.trainee_id
JOIN Course c ON e.course_id = c.course_id
ORDER BY e.enrollment_id
```

## Testing the System

### Test Data Provided

```sql
-- 4 Courses
INSERT INTO Course VALUES
  (1, 'AI', 6),
  (2, 'Cyber Security', 6),
  (3, 'Data Science', 6),
  (4, 'Cloud Computing', 6);

-- 10 Instructors
INSERT INTO Instructor VALUES
  (1,'A','AI','Teaching'),
  (2,'B','Cloud','Teaching'),
  (3,'C','Data','Teaching'),
  (4,'D','Cyber','Teaching'),
  (5,'E','AI','Teaching'),
  (6,'F','Cloud','Teaching'),
  (7,'G','Data','Teaching'),
  (8,'H','Cyber','Teaching'),
  (9,'I','AI','Research'),
  (10,'J','Cloud','Research');

-- 1 Training Session
INSERT INTO Training_Session VALUES
  (1,'2026-01-01','2026-03-01',100);

-- 1 Trainee
INSERT INTO Trainee VALUES
  (1,'Anish','anish@mail.com','9999999999');

-- 1 Teaching Team
INSERT INTO Teaching_Team VALUES (1,1);

-- 4 Team Members
INSERT INTO Instructor_Team VALUES
  (1,1), (2,1), (3,1), (4,1);

-- 1 Enrollment
INSERT INTO Enrollment VALUES
  (1,1,1,1);
```

## Performance Considerations

1. **Database Indexing**: Foreign keys are automatically indexed
2. **Query Optimization**: Using JOINs instead of multiple queries
3. **Pagination**: Can be added for large datasets
4. **Caching**: Can be implemented for frequently accessed data
5. **Connection Pooling**: MySQL2 supports connection pooling

## Future Enhancements

1. Add user authentication and authorization
2. Implement pagination for large result sets
3. Add data export (CSV, PDF)
4. Add upload functionality for bulk data
5. Implement real-time notifications
6. Add reporting and analytics
7. Implement role-based access control
8. Add audit logging
9. Implement soft deletes
10. Add data validation rules

## Support & Documentation

- **Database Diagram**: See ER_DIAGRAM.md
- **API Documentation**: Documented in this file
- **Error Codes**: Returned as HTTP status codes (400, 404, 500)
- **CORS Policy**: Enabled for all origins (can be restricted in production)

## Notes

- The system uses MySQL's native ENUM type for status fields
- Database triggers enforce critical business rules
- The dashboard auto-refreshes data after successful operations
- All timestamps use database defaults
- Search functionality is case-insensitive
- Maximum trainee capacity per session is 100 (enforced by CHECK constraint)

---

**Created**: 2026
**Version**: 1.0
**Status**: Production Ready
