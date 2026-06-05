const express = require("express");
const router = express.Router();
const chaptersController = require("../controllers/chapters.controller");

router.get("/:bookId", chaptersController.getByBook);
router.post("/", chaptersController.create);
router.put("/:id", chaptersController.update);
router.delete("/:id", chaptersController.delete);

module.exports = router;