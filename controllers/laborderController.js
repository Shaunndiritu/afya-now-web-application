const LabOrder = require("../models/laborder");
const LabTest = require("../models/labtest");
const User = require("../models/User");

exports.bookLabTest = async (req, res) => {
  try {
    if (req.user.role !== "patient") {
      return res.status(403).json({ error: "Only patients can book lab tests" });
    }

    const { testId, date, time } = req.body;

    if (!testId || !date || !time) {
      return res.status(400).json({ error: "testId, date, and time are required" });
    }

    const newOrder = await LabOrder.create({
      testId,
      userId: req.user.id,
      testDate: date,
      testTime: time,
      status: "pending",
    });

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllLabOrders = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Only admins can view lab orders" });
    }

    const orders = await LabOrder.findAll({
      include: [
        { model: LabTest, attributes: ["testName", "description", "price", "hospitalName", "branchName"] },
        { model: User, attributes: ["name", "email"] },
      ],
    });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.acceptLabOrder = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Only admins can accept lab orders" });
    }

    const { id } = req.params;
    const order = await LabOrder.findByPk(id);

    if (!order) return res.status(404).json({ error: "Order not found" });

    order.status = "accepted";
    order.declineReason = null;
    await order.save();

    res.status(200).json({ message: "Lab Order Accepted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.declineLabOrder = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Only admins can decline lab orders" });
    }

    const { id } = req.params;
    const { declineReason } = req.body;

    const order = await LabOrder.findByPk(id);

    if (!order) return res.status(404).json({ error: "Order not found" });

    order.status = "declined";
    order.declineReason = declineReason || "No reason provided";
    await order.save();

    res.status(200).json({ message: "Lab Order Declined" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.completeLabOrder = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Only admins can complete lab orders" });
    }

    const { id } = req.params;
    const order = await LabOrder.findByPk(id);

    if (!order) return res.status(404).json({ error: "Order not found" });

    order.status = "completed";
    await order.save();

    res.status(200).json({ message: "Lab Order Completed" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get lab orders for the logged-in patient
exports.getMyLabOrders = async (req, res) => {
  try {
    if (req.user.role !== "patient") {
      return res.status(403).json({ error: "Only patients can view their lab orders" });
    }

    const orders = await LabOrder.findAll({
      where: { userId: req.user.id },
      attributes: ["id", "status", "testDate", "testTime", "declineReason"],
      include: [
        { model: LabTest, attributes: ["testName", "description", "price", "hospitalName", "branchName"] }
      ],
    });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


