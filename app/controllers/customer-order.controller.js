const db = require("../models");
const createCrudController = require("./crud.controller.js");

module.exports = createCrudController(
  db.CustomerOrder,
  ["IdOrder"],
  [
    "IdOrder",
    "IdPriceList",
    "IdClient",
    "IdEmployee",
    "OrderType",
    "OrderDate",
    "IssueTime",
    "PaymentTime",
    "ReceiptTime",
    "ReturnDate",
    "Discount",
  ],
);
