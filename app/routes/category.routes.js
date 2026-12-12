const express = require("express");
const controller = require("../controllers/category.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdCategory", controller.findOne);
router.put("/:IdCategory", controller.update);
router.delete("/:IdCategory", controller.delete);

module.exports = router;
