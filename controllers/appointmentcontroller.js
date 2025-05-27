const Appointment = require("../models/appointment");
const Doctor = require("../models/doctor");
const User = require("../models/user"); // Import User model

//  Book an Appointment (Patient)
const bookAppointment = async (req, res) => {
  try {
    console.log(" Booking appointment for user:", req.user.id);
    console.log(" Request Body:", req.body);

    const { doctorId, date, time, age, gender, allergies, description, contactInfo } = req.body;
    const patientId = req.user.id; // Extract user ID from token

    //  Validate required fields
    if (!doctorId || !date || !time || !age || !gender || !contactInfo) {
      return res.status(400).json({ message: "All fields (doctorId, date, time, age, gender, contactInfo) are required" });
    }

    //  Create appointment in database
    const appointment = await Appointment.create({
      doctorId,
      patientId,
      date,
      time,
      age,
      gender,
      allergies,
      description,
      contactInfo,
      status: "pending"
    });

    res.status(201).json({ message: "Appointment booked successfully", appointment });
  } catch (error) {
    console.error(" Error booking appointment:", error);
    res.status(500).json({ message: "Server Error: Unable to book appointment", error: error.message });
  }
};

//  Get All Appointments for Logged-in Patient
const getAppointments = async (req, res) => {
  try {
    console.log("Fetching appointments for user:", req.user.id);

    const patientId = req.user.id;

    // Fetch user's appointments and include doctor name
    const appointments = await Appointment.findAll({
      where: { patientId },
      include: [
        {
          model: Doctor,
          as: "doctor",
          attributes: ["name", "specialty", "availability", "hospitalName", "branchName", "contactInfo"],
        },
      ],
    });

    if (appointments.length === 0) {
      return res.status(404).json({ message: "No appointments found" });
    }

    res.json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ message: "Server Error: Unable to fetch appointments", error: error.message });
  }
};

//  Get All Appointments for Logged-in Doctor (Now Includes Patient Name)
const getDoctorAppointments = async (req, res) => {
  try {
    console.log("Fetching appointments for doctor userId:", req.user.id);

    //  Fetch doctor details using userId
    const doctor = await Doctor.findOne({ where: { userId: req.user.id } });

    if (!doctor) {
      console.log(" Doctor not found for userId:", req.user.id);
      return res.status(404).json({ message: "Doctor not found" });
    }

    console.log(" Doctor found:", doctor.id);

    //  Fetch appointments assigned to this doctor and join `users` table
    const appointments = await Appointment.findAll({
      where: { doctorId: doctor.id },
      include: [
        {
          model: User, // Join with User table
          as: "patient", // Alias for clarity
          attributes: ["name"], // Fetch only the patient's name
          where: { role: "patient" }, // Ensure only patient data is fetched
        }
      ]
    });

    if (appointments.length === 0) {
      return res.status(404).json({ message: "No appointments found" });
    }

    res.json(appointments);
  } catch (error) {
    console.error(" Error fetching doctor's appointments:", error);
    res.status(500).json({ message: "Server Error: Unable to fetch doctor's appointments", error: error.message });
  }
};

//  Update Appointment Status (Accept/Decline/Complete)
const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params; // Appointment ID
    const { status } = req.body; // New status

    console.log(`Updating appointment ${id} to status: ${status}`);

    //  Validate allowed statuses
    const validStatuses = ["accepted", "declined", "completed"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status update" });
    }

    //  Find appointment
    const appointment = await Appointment.findByPk(id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    //  Ensure only the assigned doctor can update
    const doctor = await Doctor.findOne({ where: { userId: req.user.id } });

    if (!doctor || appointment.doctorId !== doctor.id) {
      return res.status(403).json({ message: "Unauthorized: You can only update your own appointments" });
    }

    //  Update status
    appointment.status = status;
    await appointment.save();

    res.json({ message: `Appointment ${status} successfully`, appointment });

  } catch (error) {
    console.error(" Error updating appointment status:", error);
    res.status(500).json({ message: "Server Error: Unable to update appointment status", error: error.message });
  }
};

module.exports = { 
  bookAppointment, 
  getAppointments, 
  getDoctorAppointments, 
  updateAppointmentStatus 
};



