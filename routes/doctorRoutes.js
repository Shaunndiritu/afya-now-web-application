const express = require("express");
const { check, validationResult } = require("express-validator");
const authMiddleware = require("../middleware/authMiddleware"); // Import middleware
const { Op } = require("sequelize");
const Doctor = require("../models/Doctor");
const User = require("../models/User");

const router = express.Router();

//  Doctor Profile Registration
router.post(
  "/register",
  authMiddleware, // Require authentication
  [
    check("name", "Name is required").not().isEmpty(),
    check("specialty", "Specialty is required").not().isEmpty(),
    check("availability", "Availability is required").not().isEmpty(),
    check("hospitalName", "Hospital Name is required").not().isEmpty(),
    check("branchName", "Branch Name is required").not().isEmpty(),
    check("contactInfo", "Contact Info is required").not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const userId = req.user.id; // Extract userId from JWT
      const { name, specialty, availability, hospitalName, branchName, contactInfo } = req.body;

      //  Ensure user is a doctor
      const user = await User.findOne({ where: { id: userId, role: "doctor" } });
      if (!user) {
        return res.status(403).json({ msg: "Only doctors can register a profile" });
      }

      //  Check if doctor profile already exists
      let doctor = await Doctor.findOne({ where: { userId } });
      if (doctor) {
        return res.status(400).json({ msg: "Doctor profile already exists" });
      }

      //  Create Doctor Profile
      doctor = await Doctor.create({ name, specialty, availability, userId, hospitalName, branchName, contactInfo });

      res.status(201).json({ msg: "Doctor profile registered successfully", doctor });
    } catch (err) {
      console.error(err);
      res.status(500).send("Server Error");
    }
  }
);

//  Update Doctor Availability
router.put(
  "/availability",
  authMiddleware,
  [check("availability", "Availability is required").not().isEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const userId = req.user.id;
      const { availability } = req.body;

      let doctor = await Doctor.findOne({ where: { userId } });
      if (!doctor) {
        return res.status(404).json({ msg: "Doctor profile not found" });
      }

      doctor.availability = availability;
      await doctor.save();

      res.status(200).json({ msg: "Availability updated successfully", doctor });
    } catch (err) {
      console.error(err);
      res.status(500).send("Server Error");
    }
  }
);

//  Get All Doctors
router.get("/all", async (req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.status(200).json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

//  Get Logged-in Doctor Profile
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      where: { userId: req.user.id }, // Find doctor by userId from token
      attributes: ["id", "name", "specialty", "availability", "userId", "hospitalName", "branchName", "contactInfo"],
    });

    if (!doctor) {
      return res.status(404).json({ msg: "Doctor profile not found" });
    }

    res.json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

//  Search Doctors by Name, Specialty, or Availability
router.get("/search", async (req, res) => {
  try {
    const { name, specialty, available } = req.query;
    let whereClause = {};

    if (name) whereClause.name = { [Op.like]: `%${name}%` };
    if (specialty) whereClause.specialty = { [Op.like]: `%${specialty}%` };
    if (available !== undefined) whereClause.availability = available === "true";

    const doctors = await Doctor.findAll({ where: whereClause });
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Error searching doctors", error });
  }
});

module.exports = router;



