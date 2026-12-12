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

db.Category.hasMany(db.Category, {
  as: "Subcategories",
  foreignKey: "IdBaseCategory",
  onDelete: "CASCADE",
});
db.Category.belongsTo(db.Category, {
  as: "BaseCategory",
  foreignKey: "IdBaseCategory",
  onDelete: "CASCADE",
});

db.Category.hasMany(db.Equipment, {
  foreignKey: "IdCategory",
  onDelete: "RESTRICT",
});
db.Equipment.belongsTo(db.Category, {
  foreignKey: "IdCategory",
  onDelete: "RESTRICT",
});

db.PriceList.belongsToMany(db.Equipment, {
  through: db.PriceListItem,
  foreignKey: "IdPriceList",
  otherKey: "IdEquipment",
});
db.Equipment.belongsToMany(db.PriceList, {
  through: db.PriceListItem,
  foreignKey: "IdEquipment",
  otherKey: "IdPriceList",
});

db.CustomerOrder.belongsTo(db.PriceList, {
  foreignKey: "IdPriceList",
  onDelete: "RESTRICT",
});
db.PriceList.hasMany(db.CustomerOrder, {
  foreignKey: "IdPriceList",
  onDelete: "RESTRICT",
});
db.Client.hasMany(db.CustomerOrder, {
  foreignKey: "IdClient",
  onDelete: "RESTRICT",
});
db.CustomerOrder.belongsTo(db.Client, {
  foreignKey: "IdClient",
  onDelete: "RESTRICT",
});
db.Employee.hasMany(db.CustomerOrder, {
  foreignKey: "IdEmployee",
  onDelete: "RESTRICT",
});
db.CustomerOrder.belongsTo(db.Employee, {
  foreignKey: "IdEmployee",
  onDelete: "RESTRICT",
});

db.CustomerOrder.belongsToMany(db.Equipment, {
  through: db.OrderItem,
  foreignKey: "IdOrder",
  otherKey: "IdEquipment",
});
db.Equipment.belongsToMany(db.CustomerOrder, {
  through: db.OrderItem,
  foreignKey: "IdEquipment",
  otherKey: "IdOrder",
});

module.exports = db;
