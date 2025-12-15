const express = require("express");
const router = express.Router();
const helpController = require("../controllers/helpController");

router.post("/", helpController.sendHelp);

module.exports = router;
