const express = require("express");
const controller = require("../controllers/equipment.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdEquipment", controller.findOne);
router.put("/:IdEquipment", controller.update);
router.delete("/:IdEquipment", controller.delete);

module.exports = router;
