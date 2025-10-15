const MedicineOrder = require("../models/medicineOrder");
const Medicine = require("../models/medicine");
const User = require("../models/user");

// Place a medicine order (Patient)
exports.placeOrder = async (req, res) => {
  try {
    if (req.user.role !== "patient") {
      return res.status(403).json({ message: "Only patients can place orders" });
    }

    const { items, deliveryLocation, paymentMethod, paymentNumber, patientContact } = req.body;

    if (!items || items.length === 0 || !deliveryLocation || !paymentMethod || !patientContact) {
      return res.status(400).json({ message: "Missing required order information" });
    }

    // Fetch patient info
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: "Patient not found" });

    // Calculate total cost
    let totalCost = 0;
    for (const item of items) {
      const med = await Medicine.findByPk(item.medicineId);
      if (!med || med.quantityAvailable < item.quantity) {
        return res.status(400).json({ message: `Invalid or insufficient stock for medicine ID: ${item.medicineId}` });
      }
      totalCost += med.price * item.quantity;
    }

    // Save order
    const order = await MedicineOrder.create({
      userId: req.user.id,                          //  Matches model
      items: JSON.stringify(items),                 //  Save cart items
      deliveryLocation,
      paymentMethod,
      paymentNumber,
      totalPrice: totalCost,
      patientName: user.name,                       //  Fetched from DB
      patientContact                                //  Entered manually by patient
    });

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// Get my orders (Patient)
exports.getMyOrders = async (req, res) => {
    try {
      const orders = await MedicineOrder.findAll({
        where: { userId: req.user.id },
        order: [["createdAt", "DESC"]],
      });
  
      const enrichedOrders = await Promise.all(
        orders.map(async (order) => {
          const parsedItems = JSON.parse(order.items || "[]");
  
          const detailedItems = await Promise.all(
            parsedItems.map(async (item) => {
              const med = await Medicine.findByPk(item.medicineId);
              return {
                name: med ? med.name : "Unknown",
                quantity: item.quantity,
              };
            })
          );
  
          return {
            ...order.toJSON(),
            items: detailedItems,
          };
        })
      );
  
      res.json(enrichedOrders);
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  

// Get all orders (Admin)
exports.getAllOrders = async (req, res) => {
    try {
      if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Access denied" });
      }
  
      const orders = await MedicineOrder.findAll({
        include: {
          model: User,
          attributes: ["name", "email"],
        },
        order: [["createdAt", "DESC"]],
      });
  
      const enrichedOrders = await Promise.all(
        orders.map(async (order) => {
          const parsedItems = JSON.parse(order.items || "[]");
  
          const detailedItems = await Promise.all(
            parsedItems.map(async (item) => {
              const med = await Medicine.findByPk(item.medicineId);
              return {
                name: med ? med.name : "Unknown",
                quantity: item.quantity,
              };
            })
          );
  
          return {
            ...order.toJSON(),
            items: detailedItems,
          };
        })
      );
  
      res.json(enrichedOrders);
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  

// Accept order (Admin)
exports.acceptOrder = async (req, res) => {
    try {
      const order = await MedicineOrder.findByPk(req.params.id);
      if (!order) return res.status(404).json({ message: "Order not found" });
  
      // Ensure that `items` is a valid JSON string
      if (!order.items) return res.status(400).json({ message: "Order items are missing or invalid" });
  
      const items = JSON.parse(order.items);
  
      // Update stock for each item
      for (const item of items) {
        const med = await Medicine.findByPk(item.medicineId);
        if (!med) return res.status(404).json({ message: `Medicine not found for ID: ${item.medicineId}` });
  
        if (med.quantityAvailable < item.quantity) {
          return res.status(400).json({ message: `Not enough stock for ${med.name}` });
        }
  
        // Update quantity available
        med.quantityAvailable -= item.quantity;
        await med.save();
      }
  
      // Update the order status to accepted
      order.status = "accepted";
      await order.save();
  
      res.json({ message: "Order accepted and stock updated", order });
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  

// Decline order (Admin)
exports.declineOrder = async (req, res) => {
  try {
    const { reason } = req.body;
    const order = await MedicineOrder.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "declined";
    order.declineReason = reason || "Not specified";
    await order.save();

    res.json({ message: "Order declined", order });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Mark as out for delivery
exports.markOutForDelivery = async (req, res) => {
  try {
    const order = await MedicineOrder.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "out for delivery";
    await order.save();

    res.json({ message: "Marked as out for delivery", order });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Mark as completed
exports.markCompleted = async (req, res) => {
  try {
    const order = await MedicineOrder.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "completed";
    await order.save();

    res.json({ message: "Order marked as completed", order });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
