const express = require("express");
const controller = require("../controllers/client.controller.js");
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.delete("/", controller.deleteAll);
router.get("/:IdClient", controller.findOne);
router.put("/:IdClient", controller.update);
router.delete("/:IdClient", controller.delete);

module.exports = router;
