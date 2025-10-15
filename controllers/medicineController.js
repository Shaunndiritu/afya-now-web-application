const Medicine = require("../models/medicine");

// Create a new medicine (Admin only)
exports.createMedicine = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { name, description, price, manufacturer, expiryDate, quantityAvailable } = req.body;

    const medicine = await Medicine.create({
      name,
      description,
      price,
      manufacturer,
      expiryDate,
      quantityAvailable,
    });

    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all medicines (for both admin and patient)
exports.getAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.findAll();
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update a medicine (Admin only)
exports.updateMedicine = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { id } = req.params;
    const updates = req.body;

    const medicine = await Medicine.findByPk(id);
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    await medicine.update(updates);

    res.status(200).json({ message: "Medicine updated", medicine });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete a medicine (Admin only)
exports.deleteMedicine = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { id } = req.params;

    const medicine = await Medicine.findByPk(id);
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    await medicine.destroy();

    res.status(200).json({ message: "Medicine deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
