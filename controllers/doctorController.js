const { Op } = require("sequelize");
const Doctor = require("../models/Doctor");
const User = require("../models/User");

// **Register a Doctor**
exports.registerDoctor = async (req, res) => {
    try {
        const { name, specialty, availability, hospitalName, branchName, contactInfo} = req.body;

        // Ensure the user exists and is a doctor
        const user = await User.findByPk(req.user.id);
        if (!user || user.role !== "doctor") {
            return res.status(403).json({ msg: "Only doctors can register" });
        }

        // Check if doctor profile already exists
        let doctor = await Doctor.findOne({ where: { userId: req.user.id } });
        if (doctor) {
            return res.status(400).json({ msg: "Doctor profile already exists" });
        }

        // Create doctor profile
        doctor = await Doctor.create({
            userId: req.user.id,
            name,
            specialty,
            availability,
            hospitalName,
            branchName,
            contactInfo,
        });

        res.status(201).json({ msg: "Doctor registered successfully", doctor });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server Error" });
    }
};

// **Update Doctor Availability**
exports.updateAvailability = async (req, res) => {
    try {
        const { availability } = req.body;

        // Check if doctor profile exists
        const doctor = await Doctor.findOne({ where: { userId: req.user.id } });
        if (!doctor) {
            return res.status(404).json({ msg: "Doctor profile not found" });
        }

        //  Update availability
        doctor.availability = availability;
        await doctor.save();

        res.json({ msg: "Availability updated", doctor });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server Error" });
    }
};

// **Get All Doctors**
exports.getAllDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.findAll();
        res.json(doctors);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server Error" });
    }
};

// **Get Logged-in Doctor Profile**
exports.getDoctorProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({
            where: { userId: req.user.id },
            attributes: ["id", "name", "specialty", "availability", "userId", "hospitalName", "branchName", "contactInfo"],
        });

        if (!doctor) {
            return res.status(404).json({ msg: "Doctor profile not found" });
        }

        res.json(doctor);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server Error" });
    }
};

// **Search Doctors by Name, Specialty, or Availability**
exports.searchDoctors = async (req, res) => {
    try {
        const { name, specialty, available, hospitalName, branchName, contactInfo } = req.query;
        let whereClause = {};

        if (name) whereClause.name = { [Op.like]: `%${name}%` };
        if (specialty) whereClause.specialty = { [Op.like]: `%${specialty}%` };
        if (available !== undefined) whereClause.availability = available === "true";

        const doctors = await Doctor.findAll({ where: whereClause });
        res.json(doctors);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error searching doctors", error });
    }
};


