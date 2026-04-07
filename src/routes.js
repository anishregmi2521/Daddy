import express from "express";
import {
  getAllInstructors,
  getAllCourses,
  getAllTrainees,
  getAllTrainingSessions,
  getAllTeachingTeams,
  getAllEnrollments,
  getTeamMembers,
  getDashboardStats,
  addInstructor,
  addCourse,
  addTrainee,
  addTrainingSession,
  addTeachingTeam,
  addEnrollment,
  addTeamMember,
  updateInstructor,
  updateCourse,
  updateTrainee,
  updateTrainingSession,
  updateTeachingTeam,
  updateEnrollment,
  deleteInstructor,
  deleteCourse,
  deleteTrainee,
  deleteTrainingSession,
  deleteTeachingTeam,
  deleteEnrollment,
  removeTeamMember,
  getEnrollmentsBySession,
  getEnrollmentsByTrainee,
  getInstructorTeamCount,
  getSessionEnrollmentCount,
} from "./queries.js";

const router = express.Router();

// ===== DASHBOARD STATS =====
router.get("/api/dashboard/stats", async (req, res) => {
  try {
    const result = await getDashboardStats();
    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ===== INSTRUCTORS =====
router.get("/api/instructors", async (req, res) => {
  const result = await getAllInstructors();
  res.json({ success: true, data: result.data || [] });
});

router.post("/api/instructors", async (req, res) => {
  const { name, specialization, status, email, phone } = req.body;
  const result = await addInstructor(
    name,
    specialization,
    status,
    email,
    phone,
  );
  res.json(result);
});

router.put("/api/instructors/:id", async (req, res) => {
  const { name, specialization, status, email, phone } = req.body;
  const result = await updateInstructor(
    req.params.id,
    name,
    specialization,
    status,
    email,
    phone,
  );
  res.json(result);
});

router.delete("/api/instructors/:id", async (req, res) => {
  const result = await deleteInstructor(req.params.id);
  res.json(result);
});

// ===== COURSES =====
router.get("/api/courses", async (req, res) => {
  const result = await getAllCourses();
  res.json({ success: true, data: result.data || [] });
});

router.post("/api/courses", async (req, res) => {
  const { courseName, description, duration, level } = req.body;
  const result = await addCourse(courseName, description, duration, level);
  res.json(result);
});

router.put("/api/courses/:id", async (req, res) => {
  const { courseName, description, duration, level } = req.body;
  const result = await updateCourse(
    req.params.id,
    courseName,
    description,
    duration,
    level,
  );
  res.json(result);
});

router.delete("/api/courses/:id", async (req, res) => {
  const result = await deleteCourse(req.params.id);
  res.json(result);
});

// ===== TRAINEES =====
router.get("/api/trainees", async (req, res) => {
  const result = await getAllTrainees();
  res.json({ success: true, data: result.data || [] });
});

router.post("/api/trainees", async (req, res) => {
  const { name, email, phone, company, status } = req.body;
  const result = await addTrainee(name, email, phone, company, status);
  res.json(result);
});

router.put("/api/trainees/:id", async (req, res) => {
  const { name, email, phone, company, status } = req.body;
  const result = await updateTrainee(
    req.params.id,
    name,
    email,
    phone,
    company,
    status,
  );
  res.json(result);
});

router.delete("/api/trainees/:id", async (req, res) => {
  const result = await deleteTrainee(req.params.id);
  res.json(result);
});

// ===== TRAINING SESSIONS =====
router.get("/api/training-sessions", async (req, res) => {
  const result = await getAllTrainingSessions();
  res.json({ success: true, data: result.data || [] });
});

router.post("/api/training-sessions", async (req, res) => {
  const {
    courseId,
    sessionName,
    startDate,
    endDate,
    maxCapacity,
    location,
    status,
  } = req.body;
  const result = await addTrainingSession(
    courseId,
    sessionName,
    startDate,
    endDate,
    maxCapacity || 100,
    location,
    status || "Scheduled",
  );
  res.json(result);
});

router.put("/api/training-sessions/:id", async (req, res) => {
  const {
    courseId,
    sessionName,
    startDate,
    endDate,
    maxCapacity,
    location,
    status,
  } = req.body;
  const result = await updateTrainingSession(
    req.params.id,
    courseId,
    sessionName,
    startDate,
    endDate,
    maxCapacity,
    location,
    status,
  );
  res.json(result);
});

router.delete("/api/training-sessions/:id", async (req, res) => {
  const result = await deleteTrainingSession(req.params.id);
  res.json(result);
});

// ===== TEACHING TEAMS =====
router.get("/api/teaching-teams", async (req, res) => {
  const result = await getAllTeachingTeams();
  res.json({ success: true, data: result.data || [] });
});

router.post("/api/teaching-teams", async (req, res) => {
  const { courseId, teamName } = req.body;
  const result = await addTeachingTeam(courseId, teamName);
  res.json(result);
});

router.put("/api/teaching-teams/:id", async (req, res) => {
  const { courseId, teamName } = req.body;
  const result = await updateTeachingTeam(req.params.id, courseId, teamName);
  res.json(result);
});

router.delete("/api/teaching-teams/:id", async (req, res) => {
  const result = await deleteTeachingTeam(req.params.id);
  res.json(result);
});

// ===== TEAM MEMBERS =====
router.get("/api/team-members/:teamId", async (req, res) => {
  const result = await getTeamMembers(req.params.teamId);
  res.json({ success: true, data: result.data || [] });
});

router.post("/api/team-members", async (req, res) => {
  const { teamId, instructorId, role } = req.body;

  try {
    // Check if instructor can join (max 2 teams)
    const countResult = await getInstructorTeamCount(instructorId);
    const teamCount = countResult[0]?.count || 0;

    if (teamCount >= 2) {
      return res.status(400).json({ error: "Instructor already in 2 teams" });
    }

    const result = await addTeamMember(teamId, instructorId, role);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/api/team-members/:teamId/:instructorId", async (req, res) => {
  const result = await removeTeamMember(
    req.params.teamId,
    req.params.instructorId,
  );
  res.json(result);
});

// ===== ENROLLMENTS =====
router.get("/api/enrollments", async (req, res) => {
  const result = await getAllEnrollments();
  res.json({ success: true, data: result.data || [] });
});

router.get("/api/enrollments/session/:sessionId", async (req, res) => {
  const result = await getEnrollmentsBySession(req.params.sessionId);
  res.json({ success: true, data: result.data || [] });
});

router.get("/api/enrollments/trainee/:traineeId", async (req, res) => {
  const result = await getEnrollmentsByTrainee(req.params.traineeId);
  res.json({ success: true, data: result.data || [] });
});

router.post("/api/enrollments", async (req, res) => {
  try {
    const {
      traineeId,
      courseId,
      sessionId,
      completionStatus,
      grade,
      attendance,
    } = req.body;

    // Check if session is full (max 100 trainees)
    const enrollmentCount = await getSessionEnrollmentCount(sessionId);
    const count = enrollmentCount[0]?.count || 0;

    if (count >= 100) {
      return res.status(400).json({ error: "Session is full (100 trainees)" });
    }

    // Enroll trainee
    const result = await addEnrollment(
      traineeId,
      courseId,
      sessionId,
      completionStatus || "Enrolled",
      grade || null,
      attendance || 0,
    );
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/api/enrollments/:id", async (req, res) => {
  const {
    traineeId,
    courseId,
    sessionId,
    completionStatus,
    grade,
    attendance,
  } = req.body;
  const result = await updateEnrollment(
    req.params.id,
    traineeId,
    courseId,
    sessionId,
    completionStatus,
    grade,
    attendance,
  );
  res.json(result);
});

router.delete("/api/enrollments/:id", async (req, res) => {
  const result = await deleteEnrollment(req.params.id);
  res.json(result);
});

export default router;
