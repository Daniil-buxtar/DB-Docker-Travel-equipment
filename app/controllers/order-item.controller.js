const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.OrderItem,
  ["IdOrder", "IdEquipment"],
  ["IdOrder", "IdEquipment", "Qty"],
);
