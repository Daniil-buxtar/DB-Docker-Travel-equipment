const express = require("express");
const controller = require("../controllers/order-item.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdOrder/:IdEquipment", controller.findOne);
router.put("/:IdOrder/:IdEquipment", controller.update);
router.delete("/:IdOrder/:IdEquipment", controller.delete);

module.exports = router;
