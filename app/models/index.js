const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  port: dbConfig.PORT,
  dialect: dbConfig.dialect,
  logging: false,
  define: {
    underscored: true,
  },
  pool: dbConfig.pool,
});

const db = {
  Sequelize,
  sequelize,
  Category: require("./category.model.js")(sequelize, Sequelize.DataTypes),
  Equipment: require("./equipment.model.js")(sequelize, Sequelize.DataTypes),
  Client: require("./client.model.js")(sequelize, Sequelize.DataTypes),
  Employee: require("./employee.model.js")(sequelize, Sequelize.DataTypes),
  PriceList: require("./price-list.model.js")(sequelize, Sequelize.DataTypes),
  PriceListItem: require("./price-list-item.model.js")(
    sequelize,
    Sequelize.DataTypes,
  ),
  CustomerOrder: require("./customer-order.model.js")(
    sequelize,
    Sequelize.DataTypes,
  ),
  OrderItem: require("./order-item.model.js")(sequelize, Sequelize.DataTypes),
};

require("./references.model.js")(db);

module.exports = db;
