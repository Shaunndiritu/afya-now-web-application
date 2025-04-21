const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  bookAppointment,
  getAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
} = require("../controllers/appointmentcontroller");

const router = express.Router();

// Book an appointment (for patients)
router.post("/", authMiddleware, bookAppointment);

// Get all appointments for a patient
router.get("/", authMiddleware, getAppointments);

// Get all appointments for a doctor (now includes patient name)
router.get("/doctor", authMiddleware, getDoctorAppointments);

// Accept/Decline an appointment (doctor only)
router.patch("/:id/status", authMiddleware, updateAppointmentStatus);

// Mark an appointment as completed (doctor only)
router.patch("/:id/complete", authMiddleware, updateAppointmentStatus);

module.exports = router;


