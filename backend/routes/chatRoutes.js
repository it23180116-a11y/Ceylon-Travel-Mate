
const express = require('express');
const router = express.Router();
const { handleChat } = require('../controllers/chatController');
const { chatLimiter, sanitizeInput } = require('../middleware/securityMiddleware');

router.post('/', [chatLimiter, sanitizeInput], handleChat);

module.exports = router;
