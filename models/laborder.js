const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const LabTest = require("./LabTest");
const User = require("./User");

const LabOrder = sequelize.define("LabOrder", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  testDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  testTime: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("pending", "accepted", "declined", "completed"),
    defaultValue: "pending",
  },
  declineReason: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  userId: {
    type: DataTypes.CHAR(36),  // Match User.id type
    allowNull: true, // Important for ON DELETE SET NULL
    references: {
      model: 'Users',
      key: 'id' }
  },
  testId: {
    type: DataTypes.INTEGER,
    allowNull: true, // Important for ON DELETE SET NULL
  },
});

// Relationships
User.hasMany(LabOrder, { foreignKey: "userId" });
LabOrder.belongsTo(User, {
  foreignKey: "userId",
  onDelete: "SET NULL",
  onUpdate: "CASCADE",
});

LabTest.hasMany(LabOrder, { foreignKey: "testId" });
LabOrder.belongsTo(LabTest, {
  foreignKey: "testId",
  onDelete: "SET NULL",
  onUpdate: "CASCADE",
});

module.exports = LabOrder;



