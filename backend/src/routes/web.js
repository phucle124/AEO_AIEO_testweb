const express = require('express');
const { HomePage, sendMessage } = require('../controllers/HomeController');
const router = express.Router();

router.get("/",HomePage);
router.post("/sendMessage",sendMessage);

module.exports = router;