const LabTest = require("../models/labtest");

exports.createLabTest = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Access denied" });
    }

    const { testName, description, price, hospitalName, branchName } = req.body;
    const newTest = await LabTest.create({ testName, description, price, hospitalName, branchName });

    res.status(201).json(newTest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllLabTests = async (req, res) => {
  try {
    const tests = await LabTest.findAll();
    res.status(200).json(tests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


