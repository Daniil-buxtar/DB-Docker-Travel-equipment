const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.Client,
  ["IdClient"],
  ["IdClient", "FullName", "Phone"],
);
