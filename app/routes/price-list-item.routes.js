const express = require("express");
const controller = require("../controllers/price-list-item.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdPriceList/:IdEquipment", controller.findOne);
router.put("/:IdPriceList/:IdEquipment", controller.update);
router.delete("/:IdPriceList/:IdEquipment", controller.delete);

module.exports = router;
