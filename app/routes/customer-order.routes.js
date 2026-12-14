const express = require("express");
const controller = require("../controllers/customer-order.controller.js");
const customQueries = require("../controllers/custom-query.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdOrder/items", customQueries.findOrderItemsByOrder);
router.get("/:IdOrder", controller.findOne);
router.put("/:IdOrder", controller.update);
router.delete("/:IdOrder", controller.delete);

module.exports = router;
