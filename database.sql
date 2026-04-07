CREATE DATABASE IF NOT EXISTS TRAINING;
USE TRAINING;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS Enrollment;
DROP TABLE IF EXISTS Instructor_Team;
DROP TABLE IF EXISTS Teaching_Team;
DROP TABLE IF EXISTS Trainee;
DROP TABLE IF EXISTS Training_Session;
DROP TABLE IF EXISTS Course;
DROP TABLE IF EXISTS Instructor;

-- Instructor Table
CREATE TABLE Instructor (
    instructor_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    specialization VARCHAR(50),
    status ENUM('Teaching', 'Research') NOT NULL,
    email VARCHAR(50) UNIQUE,
    phone VARCHAR(15)
);

-- Course Table
CREATE TABLE Course (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(50) NOT NULL,
    description TEXT,
    duration INT,
    level ENUM('Beginner', 'Intermediate', 'Advanced')
);

-- Training_Session Table
CREATE TABLE Training_Session (
    session_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    session_name VARCHAR(100),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    max_trainees INT DEFAULT 100 CHECK (max_trainees <= 100),
    location VARCHAR(100),
    status ENUM('Scheduled', 'Ongoing', 'Completed'),
    FOREIGN KEY (course_id) REFERENCES Course(course_id) ON DELETE CASCADE
);

-- Trainee Table
CREATE TABLE Trainee (
    trainee_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) UNIQUE,
    phone VARCHAR(15),
    company VARCHAR(100),
    registration_date DATE DEFAULT (CURRENT_DATE),
    status ENUM('Active', 'Inactive')
);

-- Teaching_Team Table
CREATE TABLE Teaching_Team (
    team_id INT PRIMARY KEY AUTO_INCREMENT,
    team_name VARCHAR(100),
    course_id INT NOT NULL,
    created_date DATE DEFAULT (CURRENT_DATE),
    FOREIGN KEY (course_id) REFERENCES Course(course_id) ON DELETE CASCADE
);

-- Instructor_Team Table (Junction table for Many-to-Many relationship)
CREATE TABLE Instructor_Team (
    instructor_id INT NOT NULL,
    team_id INT NOT NULL,
    role ENUM('Lead Instructor', 'Co-Instructor'),
    join_date DATE DEFAULT (CURRENT_DATE),
    PRIMARY KEY (instructor_id, team_id),
    FOREIGN KEY (instructor_id) REFERENCES Instructor(instructor_id) ON DELETE CASCADE,
    FOREIGN KEY (team_id) REFERENCES Teaching_Team(team_id) ON DELETE CASCADE
);

-- Enrollment Table
CREATE TABLE Enrollment (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    trainee_id INT NOT NULL,
    course_id INT NOT NULL,
    session_id INT NOT NULL,
    enrollment_date DATE DEFAULT (CURRENT_DATE),
    completion_status ENUM('Enrolled', 'In Progress', 'Completed', 'Dropped'),
    grade INT,
    attendance DECIMAL(5,2),
    FOREIGN KEY (trainee_id) REFERENCES Trainee(trainee_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES Course(course_id) ON DELETE CASCADE,
    FOREIGN KEY (session_id) REFERENCES Training_Session(session_id) ON DELETE CASCADE,
    UNIQUE (trainee_id, session_id)
);

-- TRIGGER 1: Limit maximum 10 instructors
DELIMITER $$
CREATE TRIGGER limit_instructors
BEFORE INSERT ON Instructor
FOR EACH ROW
BEGIN
    DECLARE total INT;
    SELECT COUNT(*) INTO total FROM Instructor;
    
    IF total >= 10 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Cannot add more than 10 instructors';
    END IF;
END$$
DELIMITER ;

-- TRIGGER 2: Max 2 teams per instructor
DELIMITER $$
CREATE TRIGGER max_two_teams
BEFORE INSERT ON Instructor_Team
FOR EACH ROW
BEGIN
    DECLARE team_count INT;
    SELECT COUNT(*) INTO team_count
    FROM Instructor_Team
    WHERE instructor_id = NEW.instructor_id;
    
    IF team_count >= 2 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Instructor cannot join more than 2 teams';
    END IF;
END$$
DELIMITER ;

-- TRIGGER 3: Max 100 trainees per session
DELIMITER $$
CREATE TRIGGER max_trainees_session
BEFORE INSERT ON Enrollment
FOR EACH ROW
BEGIN
    DECLARE total INT;
    SELECT COUNT(*) INTO total
    FROM Enrollment
    WHERE session_id = NEW.session_id;
    
    IF total >= 100 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Session is full (100 trainees)';
    END IF;
END$$
DELIMITER ;

-- SEED DATA
INSERT INTO Course (course_name, duration) VALUES
('AI', 6),
('Cyber Security', 6),
('Data Science', 6),
('Cloud Computing', 6);

INSERT INTO Instructor (name, specialization, status) VALUES
('A', 'AI', 'Teaching'),
('B', 'Cloud', 'Teaching'),
('C', 'Data', 'Teaching'),
('D', 'Cyber', 'Teaching'),
('E', 'AI', 'Teaching'),
('F', 'Cloud', 'Teaching'),
('G', 'Data', 'Teaching'),
('H', 'Cyber', 'Teaching'),
('I', 'AI', 'Research'),
('J', 'Cloud', 'Research');

INSERT INTO Training_Session (course_id, start_date, end_date, max_trainees) VALUES
(1, '2026-01-01', '2026-03-01', 100);

INSERT INTO Trainee (name, email, phone) VALUES
('Anish', 'anish@mail.com', '9999999999');

INSERT INTO Teaching_Team (course_id) VALUES
(1),
(2),
(3),
(4);

INSERT INTO Instructor_Team (instructor_id, team_id) VALUES
(1, 1),
(2, 1),
(3, 1),
(4, 1);

INSERT INTO Enrollment (trainee_id, course_id, session_id) VALUES
(1, 1, 1);

-- VERIFICATION QUERIES
SELECT * FROM Instructor;
SELECT * FROM Course;
SELECT * FROM Training_Session;
SELECT * FROM Trainee;
SELECT * FROM Teaching_Team;
SELECT * FROM Instructor_Team;
SELECT * FROM Enrollment;