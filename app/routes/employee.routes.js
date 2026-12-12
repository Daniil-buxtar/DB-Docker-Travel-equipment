const express = require("express");
const controller = require("../controllers/employee.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdEmployee", controller.findOne);
router.put("/:IdEmployee", controller.update);
router.delete("/:IdEmployee", controller.delete);

module.exports = router;
