const express = require('express');
const { createCheckoutSession } = require('../controllers/paymentController.js');
const { verifyToken } = require('../middleware/authMiddleware.js');

const router = express.Router();

router.post('/create-checkout-session', verifyToken, createCheckoutSession);

module.exports = router;
