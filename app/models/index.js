const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  port: dbConfig.PORT,
  dialect: dbConfig.dialect,
  logging: false,
  pool: dbConfig.pool,
});

const db = {
  Sequelize,
  sequelize,
  equipment: require("./equipment.model.js")(sequelize, Sequelize.DataTypes),
};

module.exports = db;
