const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.Employee,
  ["IdEmployee"],
  ["IdEmployee", "FullName", "JobTitle"],
);
