const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.PriceListItem,
  ["IdPriceList", "IdEquipment"],
  ["IdPriceList", "IdEquipment", "SalePrice", "RentPrice"],
);
