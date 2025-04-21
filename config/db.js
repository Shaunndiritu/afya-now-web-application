const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("afya_now", "root", "Shaun303", {
    host: "localhost",
    dialect: "mysql",
    logging: false
});

module.exports = sequelize;

