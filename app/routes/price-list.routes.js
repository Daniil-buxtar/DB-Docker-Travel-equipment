const express = require("express");
const controller = require("../controllers/price-list.controller.js");
const customQueries = require("../controllers/custom-query.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdPriceList/items", customQueries.findPriceItemsByPriceList);
router.get("/:IdPriceList", controller.findOne);
router.put("/:IdPriceList", controller.update);
router.delete("/:IdPriceList", controller.delete);

module.exports = router;
