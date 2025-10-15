// routes/medicineRoutes.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const medicineController = require("../controllers/medicineController");

// Admin only
router.post("/", authMiddleware, medicineController.createMedicine);
router.put("/:id", authMiddleware, medicineController.updateMedicine);
router.delete("/:id", authMiddleware, medicineController.deleteMedicine);

// Public
router.get("/", medicineController.getAllMedicines);

module.exports = router;
