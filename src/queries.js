import { queryDatabase } from "./database.js";

// INSTRUCTOR QUERIES
export async function getAllInstructors() {
  return queryDatabase(
    "SELECT instructor_id, name, specialization, status, email, phone FROM Instructor ORDER BY instructor_id",
  );
}

export async function getInstructorById(id) {
  return queryDatabase("SELECT * FROM Instructor WHERE instructor_id = ?", [
    id,
  ]);
}

export async function addInstructor(
  name,
  specialization,
  status,
  email,
  phone,
) {
  return queryDatabase(
    "INSERT INTO Instructor (name, specialization, status, email, phone) VALUES (?, ?, ?, ?, ?)",
    [name, specialization, status, email, phone],
  );
}

export async function updateInstructor(
  id,
  name,
  specialization,
  status,
  email,
  phone,
) {
  return queryDatabase(
    "UPDATE Instructor SET name = ?, specialization = ?, status = ?, email = ?, phone = ? WHERE instructor_id = ?",
    [name, specialization, status, email, phone, id],
  );
}

export async function deleteInstructor(id) {
  return queryDatabase("DELETE FROM Instructor WHERE instructor_id = ?", [id]);
}

// COURSE QUERIES
export async function getAllCourses() {
  return queryDatabase(
    "SELECT course_id, course_name, description, duration, level FROM Course ORDER BY course_id",
  );
}

export async function getCourseById(id) {
  return queryDatabase("SELECT * FROM Course WHERE course_id = ?", [id]);
}

export async function addCourse(courseName, description, duration, level) {
  return queryDatabase(
    "INSERT INTO Course (course_name, description, duration, level) VALUES (?, ?, ?, ?)",
    [courseName, description, duration, level],
  );
}

export async function updateCourse(
  id,
  courseName,
  description,
  duration,
  level,
) {
  return queryDatabase(
    "UPDATE Course SET course_name = ?, description = ?, duration = ?, level = ? WHERE course_id = ?",
    [courseName, description, duration, level, id],
  );
}

export async function deleteCourse(id) {
  return queryDatabase("DELETE FROM Course WHERE course_id = ?", [id]);
}

// TRAINEE QUERIES
export async function getAllTrainees() {
  return queryDatabase(
    "SELECT trainee_id, name, email, phone, company, status FROM Trainee ORDER BY trainee_id",
  );
}

export async function getTraineeById(id) {
  return queryDatabase("SELECT * FROM Trainee WHERE trainee_id = ?", [id]);
}

export async function addTrainee(name, email, phone, company, status) {
  return queryDatabase(
    "INSERT INTO Trainee (name, email, phone, company, status) VALUES (?, ?, ?, ?, ?)",
    [name, email, phone, company, status],
  );
}

export async function updateTrainee(id, name, email, phone, company, status) {
  return queryDatabase(
    "UPDATE Trainee SET name = ?, email = ?, phone = ?, company = ?, status = ? WHERE trainee_id = ?",
    [name, email, phone, company, status, id],
  );
}

export async function deleteTrainee(id) {
  return queryDatabase("DELETE FROM Trainee WHERE trainee_id = ?", [id]);
}

// TRAINING SESSION QUERIES
export async function getAllTrainingSessions() {
  return queryDatabase(
    "SELECT ts.session_id, ts.course_id, ts.session_name, ts.start_date, ts.end_date, ts.max_trainees as max_capacity, ts.location, ts.status FROM Training_Session ts ORDER BY ts.session_id",
  );
}

export async function getSessionById(id) {
  return queryDatabase("SELECT * FROM Training_Session WHERE session_id = ?", [
    id,
  ]);
}

export async function addTrainingSession(
  courseId,
  sessionName,
  startDate,
  endDate,
  maxTrainees,
  location,
  status,
) {
  return queryDatabase(
    "INSERT INTO Training_Session (course_id, session_name, start_date, end_date, max_trainees, location, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [courseId, sessionName, startDate, endDate, maxTrainees, location, status],
  );
}

export async function updateTrainingSession(
  id,
  courseId,
  sessionName,
  startDate,
  endDate,
  maxTrainees,
  location,
  status,
) {
  return queryDatabase(
    "UPDATE Training_Session SET course_id = ?, session_name = ?, start_date = ?, end_date = ?, max_trainees = ?, location = ?, status = ? WHERE session_id = ?",
    [
      courseId,
      sessionName,
      startDate,
      endDate,
      maxTrainees,
      location,
      status,
      id,
    ],
  );
}

export async function deleteTrainingSession(id) {
  return queryDatabase("DELETE FROM Training_Session WHERE session_id = ?", [
    id,
  ]);
}

// TEACHING TEAM QUERIES
export async function getAllTeachingTeams() {
  return queryDatabase(
    "SELECT tt.team_id, tt.course_id, c.course_name, tt.team_name, COUNT(it.instructor_id) as member_count, GROUP_CONCAT(i.name SEPARATOR ', ') as members FROM Teaching_Team tt JOIN Course c ON tt.course_id = c.course_id LEFT JOIN Instructor_Team it ON tt.team_id = it.team_id LEFT JOIN Instructor i ON it.instructor_id = i.instructor_id GROUP BY tt.team_id, tt.course_id, c.course_name, tt.team_name ORDER BY tt.team_id",
  );
}

export async function getTeamById(id) {
  return queryDatabase(
    "SELECT tt.*, c.course_name, COUNT(it.instructor_id) as instructor_count FROM Teaching_Team tt JOIN Course c ON tt.course_id = c.course_id LEFT JOIN Instructor_Team it ON tt.team_id = it.team_id WHERE tt.team_id = ? GROUP BY tt.team_id",
    [id],
  );
}

export async function addTeachingTeam(courseId, teamName) {
  return queryDatabase(
    "INSERT INTO Teaching_Team (course_id, team_name, created_date) VALUES (?, ?, CURRENT_DATE)",
    [courseId, teamName],
  );
}

export async function updateTeachingTeam(id, courseId, teamName) {
  return queryDatabase(
    "UPDATE Teaching_Team SET course_id = ?, team_name = ? WHERE team_id = ?",
    [courseId, teamName, id],
  );
}

export async function deleteTeachingTeam(id) {
  return queryDatabase("DELETE FROM Teaching_Team WHERE team_id = ?", [id]);
}

// TEAM MEMBERS QUERIES
export async function getTeamMembers(teamId) {
  return queryDatabase(
    "SELECT it.instructor_id, i.name, i.specialization, i.status, it.role, it.join_date FROM Instructor_Team it JOIN Instructor i ON it.instructor_id = i.instructor_id WHERE it.team_id = ? ORDER BY it.instructor_id",
    [teamId],
  );
}

export async function addTeamMember(teamId, instructorId, role) {
  return queryDatabase(
    "INSERT INTO Instructor_Team (team_id, instructor_id, role, join_date) VALUES (?, ?, ?, CURRENT_DATE)",
    [teamId, instructorId, role],
  );
}

export async function removeTeamMember(teamId, instructorId) {
  return queryDatabase(
    "DELETE FROM Instructor_Team WHERE team_id = ? AND instructor_id = ?",
    [teamId, instructorId],
  );
}

// ENROLLMENT QUERIES
export async function getAllEnrollments() {
  return queryDatabase(
    "SELECT e.enrollment_id, e.trainee_id, t.name as trainee_name, e.session_id, e.course_id, c.course_name, e.enrollment_date, e.completion_status, e.grade, e.attendance FROM Enrollment e JOIN Trainee t ON e.trainee_id = t.trainee_id JOIN Course c ON e.course_id = c.course_id ORDER BY e.enrollment_id",
  );
}

export async function getEnrollmentsBySession(sessionId) {
  return queryDatabase(
    "SELECT e.enrollment_id, e.trainee_id, t.name as trainee_name, e.enrollment_date, e.completion_status, e.grade, e.attendance FROM Enrollment e JOIN Trainee t ON e.trainee_id = t.trainee_id WHERE e.session_id = ? ORDER BY t.name",
    [sessionId],
  );
}

export async function getEnrollmentsByTrainee(traineeId) {
  return queryDatabase(
    "SELECT e.enrollment_id, e.session_id, c.course_name, e.enrollment_date, e.completion_status, e.grade, e.attendance FROM Enrollment e JOIN Course c ON e.course_id = c.course_id WHERE e.trainee_id = ? ORDER BY e.enrollment_date DESC",
    [traineeId],
  );
}

export async function addEnrollment(
  traineeId,
  courseId,
  sessionId,
  completionStatus,
  grade = null,
  attendance = 0,
) {
  return queryDatabase(
    "INSERT INTO Enrollment (trainee_id, course_id, session_id, enrollment_date, completion_status, grade, attendance) VALUES (?, ?, ?, CURRENT_DATE, ?, ?, ?)",
    [
      traineeId,
      courseId,
      sessionId,
      completionStatus || "Enrolled",
      grade,
      attendance,
    ],
  );
}

export async function updateEnrollment(
  enrollmentId,
  traineeId,
  courseId,
  sessionId,
  completionStatus,
  grade,
  attendance,
) {
  return queryDatabase(
    "UPDATE Enrollment SET trainee_id = ?, course_id = ?, session_id = ?, completion_status = ?, grade = ?, attendance = ? WHERE enrollment_id = ?",
    [
      traineeId,
      courseId,
      sessionId,
      completionStatus,
      grade,
      attendance,
      enrollmentId,
    ],
  );
}

export async function deleteEnrollment(enrollmentId) {
  return queryDatabase("DELETE FROM Enrollment WHERE enrollment_id = ?", [
    enrollmentId,
  ]);
}

// DASHBOARD STATISTICS QUERIES
export async function getDashboardStats() {
  try {
    const result = await queryDatabase(
      "SELECT (SELECT COUNT(*) FROM Instructor) as instructor_count, (SELECT COUNT(*) FROM Course) as course_count, (SELECT COUNT(*) FROM Trainee) as trainee_count, (SELECT COUNT(*) FROM Training_Session) as session_count, (SELECT COUNT(*) FROM Enrollment) as enrollment_count, (SELECT COUNT(*) FROM Teaching_Team) as team_count",
    );

    if (result.success && result.data && result.data.length > 0) {
      return result.data[0];
    }
    return {
      instructor_count: 0,
      course_count: 0,
      trainee_count: 0,
      session_count: 0,
      enrollment_count: 0,
      team_count: 0,
    };
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return {
      instructor_count: 0,
      course_count: 0,
      trainee_count: 0,
      session_count: 0,
      enrollment_count: 0,
      team_count: 0,
    };
  }
}

// VALIDATION QUERIES
export async function getInstructorTeamCount(instructorId) {
  const result = await queryDatabase(
    "SELECT COUNT(*) as count FROM Instructor_Team WHERE instructor_id = ?",
    [instructorId],
  );
  return result.data || [];
}

export async function getSessionEnrollmentCount(sessionId) {
  const result = await queryDatabase(
    "SELECT COUNT(*) as count FROM Enrollment WHERE session_id = ?",
    [sessionId],
  );
  return result.data || [];
}

export async function checkTeamMinimumMembers(teamId) {
  return queryDatabase(
    "SELECT COUNT(*) as count FROM Instructor_Team WHERE team_id = ?",
    [teamId],
  );
}
