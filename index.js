require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const labtestRoutes = require("./routes/labtestRoutes");   //  New: Lab tests
const laborderRoutes = require("./routes/laborderRoutes"); //  New: Lab orders

// Import Models (to sync all tables)
require("./models/user");
require("./models/doctor");
require("./models/appointment");
require("./models/labtest");   //  Lab tests
require("./models/laborder");  //  Lab orders
require("./models/associations");


// Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/lab-tests", labtestRoutes);    //  Lab tests
app.use("/api/lab-orders", laborderRoutes);  //  Lab orders

// Sync Database
sequelize.sync({ alter: true })
    .then(() => console.log(" Database & tables synced successfully"))
    .catch((err) => console.error(" Database sync error:", err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));




