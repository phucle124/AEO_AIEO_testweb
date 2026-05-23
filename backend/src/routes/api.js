const express = require('express');
const { sendMessage } = require('../controllers/HomeController');
const router = express.Router();

router.post("/sendMessage",sendMessage);

module.exports = router;