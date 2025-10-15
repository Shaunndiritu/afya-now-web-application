// routes/medicineOrderRoutes.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const medicineOrderController = require("../controllers/medicineOrderController");

// Patient
router.post("/", authMiddleware, medicineOrderController.placeOrder);
router.get("/my", authMiddleware, medicineOrderController.getMyOrders);

// Admin
router.get("/", authMiddleware, medicineOrderController.getAllOrders);
router.put("/:id/accept", authMiddleware, medicineOrderController.acceptOrder);
router.put("/:id/decline", authMiddleware, medicineOrderController.declineOrder);
router.put("/:id/deliver", authMiddleware, medicineOrderController.markOutForDelivery);
router.put("/:id/complete", authMiddleware, medicineOrderController.markCompleted);

module.exports = router;
