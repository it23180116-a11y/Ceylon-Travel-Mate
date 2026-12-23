const { admin, db } = require('../config/firebase.js');

const register = async (req, res) => {
    try {
        const { email, password, name } = req.body;

        const userRecord = await admin.auth().createUser({
            email,
            password,
            displayName: name
        });

        await db.collection('users').doc(userRecord.uid).set({
            name,
            email,
            role: 'traveler',
            createdAt: new Date().toISOString()
        });

        res.status(201).json({
            message: 'User registered successfully',
            uid: userRecord.uid,
        });

    } catch (error) {
        console.error('Error during registration:', error);
        res.status(500).json({ error: error.message });
    }
};

const login = async (req, res) => {
    // Normally the client validates via Firebase Client Auth,
    // then passes the Firebase ID Token to the custom backend.
    const idToken = req.headers.authorization?.split('Bearer ')[1];

    if (!idToken) {
        return res.status(401).json({ error: 'Please provide ID token from Firebase Client component in the Authorization header' });
    }

    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);

        // Fetch further details from Firestore
        const userDoc = await db.collection('users').doc(decodedToken.uid).get();

        if (!userDoc.exists) {
            return res.status(404).json({ error: 'User profile not found in database.' });
        }

        res.status(200).json({
            message: 'Login successful',
            uid: decodedToken.uid,
            role: decodedToken.role || userDoc.data().role,
            profile: userDoc.data()
        });
    } catch (error) {
        console.error('Login error:', error);
        // Firebase token errors have a specific error code
        if (error.code && error.code.startsWith('auth/')) {
            return res.status(401).json({ error: 'Invalid or expired token', details: error.message });
        }
        res.status(500).json({ error: 'Server error during login', details: error.message });
    }
};

module.exports = {
    register,
    login
};
