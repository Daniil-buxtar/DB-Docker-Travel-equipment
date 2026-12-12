const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.PriceList,
  ["IdPriceList"],
  ["IdPriceList", "Kind", "PLDate"],
);
