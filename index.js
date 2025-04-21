require("dotenv").config();
const express = require("express");
const sequelize = require("./config/db");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Import Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const doctorRoutes = require("./routes/doctorRoutes");
app.use("/api/doctors", doctorRoutes);


// Sync Database
sequelize.sync()
    .then(() => console.log("Database & tables are ready"))
    .catch((err) => console.error("Database sync error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


