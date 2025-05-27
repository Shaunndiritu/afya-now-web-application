const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/authMiddleware");
const laborderController = require("../controllers/laborderController");

router.post("/", authenticateToken, laborderController.bookLabTest);
router.get("/", authenticateToken, laborderController.getAllLabOrders);
router.put("/:id/accept", authenticateToken, laborderController.acceptLabOrder);
router.put("/:id/decline", authenticateToken, laborderController.declineLabOrder);
router.put("/:id/complete", authenticateToken, laborderController.completeLabOrder);
router.get("/my", authenticateToken, laborderController.getMyLabOrders);

module.exports = router;




