const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./user"); // Import User model
//const Doctor = require("./Doctor");



const Appointment = sequelize.define("Appointment", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  patientId: { type: DataTypes.INTEGER, allowNull: false },
  doctorId: { type: DataTypes.INTEGER, allowNull: false },
  date: { type: DataTypes.DATE, allowNull: false },
  time: { type: DataTypes.STRING, allowNull: false },
  age: { type: DataTypes.INTEGER, allowNull: false },
  gender: { type: DataTypes.STRING, allowNull: false },
  allergies: { type: DataTypes.TEXT, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  contactInfo: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: "pending" },
});

//  Define relationship between Appointment and User (Patient)
Appointment.belongsTo(User, { foreignKey: "patientId", as: "patient" });

//  Define relationship between Appointment and Doctor
//Appointment.belongsTo(Doctor, { foreignKey: "doctorId", as: "doctor" });


module.exports = Appointment;


