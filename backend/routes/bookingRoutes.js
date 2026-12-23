const express = require('express');
const router = express.Router();
const { createBooking, getUserBookings, getGuideBookings } = require('../controllers/bookingController');

// All booking routes
router.post('/', createBooking);
router.get('/user/:userId', getUserBookings);
router.get('/guide/:guideId', getGuideBookings);

module.exports = router;
