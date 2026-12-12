const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.Equipment,
  ["IdEquipment"],
  ["IdEquipment", "Article", "Title", "IdCategory", "Manufacturer", "Description"],
);
