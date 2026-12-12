const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.Category,
  ["IdCategory"],
  ["IdCategory", "Name", "IdBaseCategory", "Description"],
);
