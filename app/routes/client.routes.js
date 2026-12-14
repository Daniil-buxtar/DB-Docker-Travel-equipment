const express = require("express");
const controller = require("../controllers/client.controller.js");
const customQueries = require("../controllers/custom-query.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdClient/orders", customQueries.findOrdersByClient);
router.get("/:IdClient", controller.findOne);
router.put("/:IdClient", controller.update);
router.delete("/:IdClient", controller.delete);

module.exports = router;
