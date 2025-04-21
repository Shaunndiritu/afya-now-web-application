const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/authMiddleware");
const labtestController = require("../controllers/labtestController");


router.post("/", authenticateToken, labtestController.createLabTest);
router.get("/", labtestController.getAllLabTests);

module.exports = router;



