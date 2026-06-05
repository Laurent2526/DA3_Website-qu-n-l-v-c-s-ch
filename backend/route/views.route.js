const express = require("express");
const router = express.Router();

const controller = require("../controllers/views.controller");

router.get("/", controller.getAll);
router.post("/", controller.create);
router.get("/stats", controller.getStats);
module.exports = router;
