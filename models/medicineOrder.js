const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const MedicineOrder = sequelize.define("MedicineOrder", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  deliveryLocation: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  paymentMethod: {
    type: DataTypes.ENUM("Mpesa", "Cash on Delivery"),
    allowNull: false,
  },
  paymentNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM("pending", "accepted", "declined", "out for delivery", "completed"),
    defaultValue: "pending",
  },
  declineReason: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  totalPrice: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  patientName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  patientContact: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  userId: {
    type: DataTypes.CHAR(36), //  matches the User model's UUID type
    references: {
      model: "Users",
      key: "id",
    },
    onUpdate: "CASCADE",
    onDelete: "SET NULL",
  },
  items: {
    type: DataTypes.TEXT, // JSON string
    allowNull: false,
  },
});

// Relationship with User
User.hasMany(MedicineOrder, { foreignKey: "userId" });
MedicineOrder.belongsTo(User, { foreignKey: "userId" });

module.exports = MedicineOrder;
