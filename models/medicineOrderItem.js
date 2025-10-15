const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const MedicineOrder = require("./medicineOrder");
const Medicine = require("./medicine");

const MedicineOrderItem = sequelize.define("MedicineOrderItem", {
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  subTotal: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
});

// Relationships
MedicineOrder.hasMany(MedicineOrderItem, { foreignKey: "orderId" });
MedicineOrderItem.belongsTo(MedicineOrder, { foreignKey: "orderId" });

Medicine.hasMany(MedicineOrderItem, { foreignKey: "medicineId" });
MedicineOrderItem.belongsTo(Medicine, { foreignKey: "medicineId" });

module.exports = MedicineOrderItem;
