const Appointment = require("./appointment");
const Doctor = require("./Doctor");

// Fix circular import by defining here instead of inside model files
Appointment.belongsTo(Doctor, { foreignKey: "doctorId", as: "doctor" });
Doctor.hasMany(Appointment, { foreignKey: "doctorId" });


