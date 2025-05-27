const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
//const Appointment = require("./appointment"); // Import Appointment model



const Doctor = sequelize.define("Doctor", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  specialty: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  availability: {
    type: DataTypes.STRING, // Example: "Monday-Friday 9 AM - 5 PM"
    allowNull: false,
  },
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, // One doctor profile per user
  },
  hospitalName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  branchName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  contactInfo: {
    type: DataTypes.STRING,
    allowNull: false,
  },  
});

//Doctor.hasMany(Appointment, { foreignKey: "doctorId" }); 


module.exports = Doctor;


