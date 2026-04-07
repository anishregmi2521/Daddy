-- IT Training Group Database - Test Data Script
-- This script populates the database with sample data as provided in requirements

-- Clear existing data (WARNING: This will delete all data!)
-- DELETE FROM Enrollment;
-- DELETE FROM Instructor_Team;
-- DELETE FROM Teaching_Team;
-- DELETE FROM Training_Session;
-- DELETE FROM Trainee;
-- DELETE FROM Course;
-- DELETE FROM Instructor;

-- ===== INSERT COURSES =====
-- 4 Advanced Technology Courses
INSERT INTO Course VALUES
(1, 'AI', 6),
(2, 'Cyber Security', 6),
(3, 'Data Science', 6),
(4, 'Cloud Computing', 6);

-- ===== INSERT INSTRUCTORS =====
-- 10 Instructors total
-- 8 Teaching, 2 Research (as per sample data)
INSERT INTO Instructor VALUES
(1, 'A', 'AI', 'Teaching'),
(2, 'B', 'Cloud', 'Teaching'),
(3, 'C', 'Data', 'Teaching'),
(4, 'D', 'Cyber', 'Teaching'),
(5, 'E', 'AI', 'Teaching'),
(6, 'F', 'Cloud', 'Teaching'),
(7, 'G', 'Data', 'Teaching'),
(8, 'H', 'Cyber', 'Teaching'),
(9, 'I', 'AI', 'Research'),
(10, 'J', 'Cloud', 'Research');

-- ===== INSERT TRAINING SESSIONS =====
-- Sample training session for 2026
INSERT INTO Training_Session VALUES
(1, '2026-01-01', '2026-03-01', 100);

-- Additional sessions can be added
-- INSERT INTO Training_Session VALUES
-- (2, '2026-03-15', '2026-05-15', 100),
-- (3, '2026-06-01', '2026-08-01', 100),
-- (4, '2026-09-01', '2026-11-01', 100);

-- ===== INSERT TRAINEES =====
-- Sample trainee data
INSERT INTO Trainee VALUES
(1, 'Anish', 'anish@mail.com', '9999999999');

-- Add more trainees
-- INSERT INTO Trainee VALUES
-- (2, 'John Doe', 'john@example.com', '9988776655'),
-- (3, 'Jane Smith', 'jane@example.com', '9876543210'),
-- (4, 'Alex Johnson', 'alex@example.com', '9765432109'),
-- (5, 'Sarah Williams', 'sarah@example.com', '9654321098');

-- ===== INSERT TEACHING TEAMS =====
-- Create teaching team for AI course
-- Minimum 4 instructors per team required
INSERT INTO Teaching_Team VALUES
(1, 1);

-- Additional teams can be created for other courses
-- INSERT INTO Teaching_Team VALUES
-- (2, 2),  -- Cloud Computing team
-- (3, 3),  -- Data Science team
-- (4, 4);  -- Cyber Security team

-- ===== INSERT TEAM MEMBERS =====
-- Add instructors to Team 1 (AI team)
-- Team 1 has 4 members: Instructors 1, 2, 3, 4
INSERT INTO Instructor_Team VALUES
(1, 1),  -- Instructor 1 (A) to Team 1
(2, 1),  -- Instructor 2 (B) to Team 1 --NOTE: B specializes in Cloud, added to AI team for team formation
(3, 1),  -- Instructor 3 (C) to Team 1 -- NOTE: C specializes in Data
(4, 1);  -- Instructor 4 (D) to Team 1 -- NOTE: D specializes in Cyber

-- Additional team members can be added
-- Note: Max 2 teams per instructor due to trigger constraint
-- INSERT INTO Instructor_Team VALUES
-- (5, 2),  -- Instructor 5 to Team 2
-- (6, 2),  -- Instructor 6 to Team 2
-- (7, 2),  -- Instructor 7 to Team 2
-- (8, 2);  -- Instructor 8 to Team 2

-- ===== INSERT ENROLLMENTS =====
-- Enroll Anish (Trainee 1) in AI course (Course 1), Session 1
INSERT INTO Enrollment VALUES
(1, 1, 1, 1);

-- Additional enrollments can be added
-- INSERT INTO Enrollment VALUES
-- (2, 2, 1, 1),  -- John in AI
-- (3, 3, 2, 1),  -- Jane in Cloud
-- (4, 4, 3, 1),  -- Alex in Data
-- (5, 5, 4, 1);  -- Sarah in Cyber

-- ===== VERIFICATION QUERIES =====

-- View all instructors
SELECT * FROM Instructor;

-- View all courses
SELECT * FROM Course;

-- View all training sessions
SELECT * FROM Training_Session;

-- View all trainees
SELECT * FROM Trainee;

-- View all teaching teams
SELECT * FROM Teaching_Team;

-- View team memberships
SELECT 
    tt.team_id,
    c.course_name,
    i.instructor_id,
    i.name as instructor_name,
    i.specialization
FROM Instructor_Team it
JOIN Teaching_Team tt ON it.team_id = tt.team_id
JOIN Course c ON tt.course_id = c.course_id
JOIN Instructor i ON it.instructor_id = i.instructor_id
ORDER BY tt.team_id, i.instructor_id;

-- View enrollments
SELECT 
    e.enrollment_id,
    t.name as trainee_name,
    c.course_name,
    ts.session_id,
    ts.start_date,
    ts.end_date
FROM Enrollment e
JOIN Trainee t ON e.trainee_id = t.trainee_id
JOIN Course c ON e.course_id = c.course_id
JOIN Training_Session ts ON e.session_id = ts.session_id
ORDER BY e.enrollment_id;

-- Check team member count (minimum 4 required)
SELECT 
    tt.team_id,
    c.course_name,
    COUNT(it.instructor_id) as member_count,
    GROUP_CONCAT(i.name SEPARATOR ', ') as members
FROM Teaching_Team tt
JOIN Course c ON tt.course_id = c.course_id
LEFT JOIN Instructor_Team it ON tt.team_id = it.team_id
LEFT JOIN Instructor i ON it.instructor_id = i.instructor_id
GROUP BY tt.team_id, c.course_name;

-- Check for incomplete teams (less than 4 members)
SELECT tt.team_id, COUNT(it.instructor_id) AS total_instructors
FROM Instructor_Team it
RIGHT JOIN Teaching_Team tt ON it.team_id = tt.team_id
GROUP BY tt.team_id
HAVING total_instructors < 4;

-- Count current instructors (should be 10 max)
SELECT COUNT(*) as total_instructors FROM Instructor;

-- Count enrollments per session (should be max 100)
SELECT 
    ts.session_id,
    c.course_name,
    COUNT(e.trainee_id) as enrolled_trainees,
    ts.max_trainees as session_capacity
FROM Training_Session ts
JOIN Course c ON ts.course_id = c.course_id
LEFT JOIN Enrollment e ON ts.session_id = e.session_id
GROUP BY ts.session_id, c.course_name, ts.max_trainees;

-- View instructor team assignments
SELECT 
    i.instructor_id,
    i.name,
    i.specialization,
    i.status,
    COUNT(it.team_id) as teams_assigned,
    GROUP_CONCAT(DISTINCT c.course_name SEPARATOR ', ') as assigned_courses
FROM Instructor i
LEFT JOIN Instructor_Team it ON i.instructor_id = it.instructor_id
LEFT JOIN Teaching_Team tt ON it.team_id = tt.team_id
LEFT JOIN Course c ON tt.course_id = c.course_id
GROUP BY i.instructor_id, i.name, i.specialization, i.status;

-- System Statistics
SELECT 
    (SELECT COUNT(*) FROM Instructor) as total_instructors,
    (SELECT COUNT(*) FROM Course) as total_courses,
    (SELECT COUNT(*) FROM Training_Session) as total_sessions,
    (SELECT COUNT(*) FROM Trainee) as total_trainees,
    (SELECT COUNT(*) FROM Teaching_Team) as total_teams,
    (SELECT COUNT(*) FROM Enrollment) as total_enrollments;
