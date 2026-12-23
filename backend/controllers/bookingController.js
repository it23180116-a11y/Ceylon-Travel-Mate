const { db } = require('../config/firebase');

// Create a new booking
const createBooking = async (req, res) => {
    try {
        const {
            packageId,
            packageName,
            totalCalculated,
            passengers,
            startDate,
            accommodation,
            vehicle,
            food,
            language,
            guideId,
            userId, // The traveler's ID
            userEmail,
            userName
        } = req.body;

        if (!userId || !packageId) {
            return res.status(400).json({ error: 'User ID and Package ID are required' });
        }

        const newBooking = {
            packageId,
            packageName,
            totalAmount: totalCalculated,
            passengers: parseInt(passengers),
            startDate,
            accommodation,
            vehicle,
            food,
            language,
            guideId,
            userId,
            userEmail,
            userName,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };

        const docRef = await db.collection('bookings').add(newBooking);
        res.status(201).json({ id: docRef.id, ...newBooking });
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ error: 'Failed to create booking' });
    }
};

// Get bookings for a specific user (traveler)
const getUserBookings = async (req, res) => {
    try {
        const { userId } = req.params;
        const snapshot = await db.collection('bookings')
            .where('userId', '==', userId)
            .get();

        const bookings = [];
        snapshot.forEach(doc => {
            bookings.push({ id: doc.id, ...doc.data() });
        });

        // Sort in memory to avoid needing composite indexes in Firestore
        bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        res.status(200).json(bookings);
    } catch (error) {
        console.error('Error fetching user bookings:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get bookings for a specific guide
const getGuideBookings = async (req, res) => {
    try {
        const { guideId } = req.params;
        const snapshot = await db.collection('bookings')
            .where('guideId', '==', guideId)
            .get();

        const bookings = [];
        snapshot.forEach(doc => {
            bookings.push({ id: doc.id, ...doc.data() });
        });

        // Sort in memory to avoid needing composite indexes in Firestore
        bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        res.status(200).json(bookings);
    } catch (error) {
        console.error('Error fetching guide bookings:', error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createBooking,
    getUserBookings,
    getGuideBookings
};
