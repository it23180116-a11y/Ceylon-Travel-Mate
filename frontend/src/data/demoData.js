import sigiriyaImg from '../assets/images/sigiriya.png';
import sigiriyaLuxuryImg from '../assets/images/sigiriya_luxury.png';
import ellaImg from '../assets/images/ella.png';
import ellaLuxuryImg from '../assets/images/ella_luxury.png';
import mirissaImg from '../assets/images/mirissa.png';
import mirissaLuxuryImg from '../assets/images/mirissa_luxury.png';
import tourClassicImg from '../assets/images/tour-classic.png';
import tourCoastalImg from '../assets/images/tour-coastal.png';
import tourAdventureImg from '../assets/images/tour-adventure.png';
import stiltFishermenImg from '../assets/images/stilt-fishermen.png';
import dancerImg from '../assets/images/dancer.png';
import heroCombinedImg from '../assets/images/srilanka_hero_combined.png';
import localGuideAvatar from '../assets/images/local_guide_avatar.png';
import b1Img from '../assets/images/b1.jpg';
import b2Img from '../assets/images/b2.jpg';

// Polished commercial Sri Lanka demo packages using local assets
const SHOWCASE_PACKAGES = [
    {
        id: 'ceylon-cultural-triangle',
        title: 'Cultural Triangle & Sigiriya',
        days: 5,
        price: 1450,
        description:
            'Ascend the iconic Lion Rock fortress at sunrise, explore sacred cave temples in Dambulla, and experience royal heritage and traditional dance in Kandy with private transfers throughout.',
        locations: [
            { name: 'Sigiriya', subLocations: ['Lion Rock Fortress', 'Pidurangala Sunrise', 'Village Safari'] },
            { name: 'Dambulla', subLocations: ['Golden Cave Temple', 'Spice Garden'] },
            { name: 'Kandy', subLocations: ['Temple of the Tooth', 'Peradeniya Gardens', 'Cultural Dance Show'] },
        ],
        availableDates: ['2027-01-15', '2027-02-10', '2027-03-05'],
        images: [sigiriyaLuxuryImg, sigiriyaImg, dancerImg],
        createdAt: '2026-05-01T09:00:00.000Z',
    },
    {
        id: 'highlands-ella-retreat',
        title: 'Misty Highlands & Ella Retreat',
        days: 4,
        price: 1180,
        description:
            'Ride the scenic hill-country train through emerald tea plantations, walk across the Nine Arch Bridge at dawn, and unwind inside boutique mountain bungalows surrounded by cloud forest.',
        locations: [
            { name: 'Nuwara Eliya', subLocations: ['Pedro Tea Estate', 'Gregory Lake', 'Horton Plains'] },
            { name: 'Ella', subLocations: ['Nine Arch Bridge', "Little Adam's Peak", 'Ravana Falls'] },
        ],
        availableDates: ['2027-01-20', '2027-02-18', '2027-03-22'],
        images: [ellaLuxuryImg, ellaImg, tourAdventureImg],
        createdAt: '2026-05-02T09:00:00.000Z',
    },
    {
        id: 'southern-coast-mirissa',
        title: 'Southern Coast & Whale Escape',
        days: 3,
        price: 890,
        description:
            'Wake up to turquoise Indian Ocean horizons in Mirissa, embark on an ethical morning whale-watching cruise, witness stilt fishermen, and dine under the stars along Galle Fort ramparts.',
        locations: [
            { name: 'Mirissa', subLocations: ['Whale Watching Cruise', 'Coconut Tree Hill', 'Secret Beach'] },
            { name: 'Unawatuna', subLocations: ['Coral Reef Snorkeling', 'Jungle Beach'] },
            { name: 'Galle', subLocations: ['Galle Fort Ramparts', 'Dutch Hospital', 'Stilt Fishermen'] },
        ],
        availableDates: ['2027-01-25', '2027-02-24', '2027-03-14'],
        images: [mirissaLuxuryImg, mirissaImg, stiltFishermenImg],
        createdAt: '2026-05-03T09:00:00.000Z',
    },
    {
        id: 'classic-sri-lanka-discovery',
        title: 'Classic Sri Lanka Discovery',
        days: 7,
        price: 2190,
        description:
            'Our signature week-long voyage linking ancient kingdoms, sacred highlands, rolling tea country, and Colombo’s coastal charm — curated for first-time visitors seeking effortless depth.',
        locations: [
            { name: 'Colombo', subLocations: ['Galle Face Promenade', 'Gangaramaya Temple', 'Old Dutch Quarter'] },
            { name: 'Sigiriya', subLocations: ['Lion Rock Fortress', 'Minneriya Elephant Safari'] },
            { name: 'Kandy', subLocations: ['Temple of the Tooth', 'Royal Botanical Gardens'] },
            { name: 'Ella', subLocations: ['Nine Arch Bridge', 'Scenic Hill Train', 'Tea Tasting'] },
        ],
        availableDates: ['2027-02-01', '2027-03-01', '2027-04-01'],
        images: [tourClassicImg, sigiriyaImg, ellaImg],
        createdAt: '2026-05-04T09:00:00.000Z',
    },
    {
        id: 'grand-island-odyssey',
        title: 'Grand Ceylon Island Odyssey',
        days: 10,
        price: 3250,
        description:
            'An unhurried coast-to-peak expedition across Sri Lanka’s UNESCO wonders, misty highlands, Yala leopard safaris, and golden southern bays with dedicated private guides and luxury stays.',
        locations: [
            { name: 'Colombo', subLocations: ['Private City Orientation', 'Sunset Promenade'] },
            { name: 'Sigiriya', subLocations: ['Lion Rock', 'Polonnaruwa Ruins'] },
            { name: 'Kandy', subLocations: ['Temple of the Tooth', 'Kandyan Performance'] },
            { name: 'Ella', subLocations: ['Nine Arch Bridge', "Little Adam's Peak"] },
            { name: 'Yala', subLocations: ['Morning Leopard Safari', 'Coastal Dunes'] },
            { name: 'Mirissa', subLocations: ['Whale Watching', 'Sunset Catamaran'] },
            { name: 'Galle', subLocations: ['Galle Fort Heritage Walk', 'Boutique Dining'] },
        ],
        availableDates: ['2027-02-12', '2027-03-19', '2027-04-15'],
        images: [heroCombinedImg, tourCoastalImg, mirissaLuxuryImg, sigiriyaLuxuryImg],
        createdAt: '2026-05-05T09:00:00.000Z',
    },
    {
        id: 'galle-fort-coastal-getaway',
        title: 'Galle Fort Coastal Escape',
        days: 2,
        price: 590,
        description:
            'A refined weekend escape along Sri Lanka’s southwest shore featuring Bentota’s calm river lagoons, historic cobblestone lanes inside Galle Fort, and curated seaside dining.',
        locations: [
            { name: 'Bentota', subLocations: ['Madu River Safari', 'Turtle Conservation Hatchery'] },
            { name: 'Galle', subLocations: ['Lighthouse Walk', 'Heritage Ramparts', 'Artisan Boutiques'] },
        ],
        availableDates: ['2027-01-14', '2027-02-28', '2027-03-19'],
        images: [tourCoastalImg, b1Img, b2Img],
        createdAt: '2026-05-06T09:00:00.000Z',
    },
];

export const DEMO_PACKAGES = SHOWCASE_PACKAGES;

export const getPackageById = (id) =>
    DEMO_PACKAGES.find((pkg) => pkg.id === id) || null;

// Default pricing matching backend/controllers/settingsController.js
export const DEMO_PRICING = {
    accommodations: { standard: 0, luxury: 150, premium: 300 },
    vehicles: { car: 30, tuktuk: 15, bus: 80 },
    foods: { none: 0, local: 20, international: 50 },
};

// Curated destinations & highlights for Custom Package Builder
export const DEMO_RECOMMENDATIONS = {
    Colombo: ['Galle Face Promenade', 'Gangaramaya Temple', 'Pettah Market Tour', 'Colombo Lotus Tower'],
    Sigiriya: ['Lion Rock Fortress', 'Pidurangala Sunrise Hike', 'Minneriya Elephant Safari', 'Village Catamaran Ride'],
    Kandy: ['Temple of the Tooth', 'Royal Botanical Gardens', 'Kandyan Cultural Dance', 'Kandy Lake Walk'],
    Dambulla: ['Golden Cave Temple', 'Spice & Herbal Garden', 'Ibbankatuwa Megalithic Tombs'],
    'Nuwara Eliya': ['Tea Factory Tasting', 'Horton Plains & World’s End', 'Gregory Lake', 'Victoria Park'],
    Ella: ['Nine Arch Bridge', "Little Adam's Peak", 'Ravana Falls', 'Scenic Hill-Country Train'],
    Yala: ['Morning Leopard Safari', 'Full-Day Wilderness Drive', 'Sithulpawwa Rock Temple'],
    Mirissa: ['Whale Watching Cruise', 'Coconut Tree Hill', 'Secret Beach', 'Sunset Surfing'],
    Galle: ['Galle Fort Ramparts', 'Dutch Hospital Dining', 'Galle Lighthouse', 'Stilt Fishermen'],
    Bentota: ['Madu River Mangrove Safari', 'Water Sports', 'Brief Garden'],
    Trincomalee: ['Nilaveli Beach', 'Pigeon Island Snorkeling', 'Koneswaram Temple'],
    Unawatuna: ['Coral Reef Diving', 'Jungle Beach', 'Japanese Peace Pagoda'],
};

// Guide entries for booking flows, guide assignment & curator dashboard
export const DEMO_GUIDES = [
    {
        id: '91VSHbObnCXLLe65p6tt4WiMDwH3',
        name: 'Yashodha Amarasingha',
        rating: 4.9,
        experienceLevel: 'Expert (5+ years)',
        languagesSpoken: ['English', 'French'],
        profilePicture: localGuideAvatar,
        verificationStatus: 'verified',
    },
    {
        id: 'xd7GmKY5IPhu0RYcBaT9YQmol0W2',
        name: 'Deneth Perera',
        rating: 4.8,
        experienceLevel: 'Intermediate (3-5 years)',
        languagesSpoken: ['English', 'German'],
        profilePicture: '',
        verificationStatus: 'verified',
    },
    {
        id: 'ha9Ijc7t60XqnQAmswvpN0AelSO2',
        name: 'Nadeesha Silva',
        rating: 4.9,
        experienceLevel: 'Expert (5+ years)',
        languagesSpoken: ['English', 'Russian', 'Chinese'],
        profilePicture: '',
        verificationStatus: 'verified',
    },
];

// =========================================================================
// FRONTEND-ONLY DEMO STORAGE KEYS & SEEDED DATA
// =========================================================================

const USERS_STORAGE_KEY = 'ceylon_travelmate_demo_users_v1';
const SESSION_STORAGE_KEY = 'ceylon_travelmate_demo_session_v1';
const BOOKINGS_STORAGE_KEY = 'ceylon_travelmate_demo_bookings_v1';
const INQUIRIES_STORAGE_KEY = 'ceylon_travelmate_demo_inquiries_v1';
const CHAT_STORAGE_PREFIX = 'ceylon_travelmate_demo_chat_v1_';

export const DEMO_TRAVELER_ACCOUNT = {
    uid: 'demo-traveler-001',
    email: 'traveler@ceylontravelmate.com',
    password: 'password123',
    role: 'traveler',
    profile: {
        name: 'Kasun Perera',
        email: 'traveler@ceylontravelmate.com',
        phone: '+94 77 452 8890',
        country: 'Sri Lanka',
        profilePicture: '',
    },
};

export const DEMO_GUIDE_ACCOUNT = {
    uid: '91VSHbObnCXLLe65p6tt4WiMDwH3',
    email: 'guide@ceylontravelmate.com',
    password: 'password123',
    role: 'guide',
    profile: {
        name: 'Yashodha Amarasingha',
        email: 'guide@ceylontravelmate.com',
        phone: '+94 71 234 5678',
        country: 'Sri Lanka',
        rating: 4.9,
        verificationStatus: 'verified',
        experienceLevel: 'Expert (5+ years)',
        languagesSpoken: [
            { language: 'English', level: 'Fluent' },
            { language: 'French', level: 'Fluent' },
        ],
        profilePicture: localGuideAvatar,
    },
};

const SEED_USERS = [DEMO_TRAVELER_ACCOUNT, DEMO_GUIDE_ACCOUNT];

const SEED_BOOKINGS = [
    {
        id: 'BKG-CEY9481',
        packageId: 'ceylon-cultural-triangle',
        packageName: 'Cultural Triangle & Sigiriya',
        userId: DEMO_TRAVELER_ACCOUNT.uid,
        userName: DEMO_TRAVELER_ACCOUNT.profile.name,
        userEmail: DEMO_TRAVELER_ACCOUNT.email,
        guideId: DEMO_GUIDE_ACCOUNT.uid,
        startDate: '2027-02-15',
        days: 5,
        passengers: 2,
        accommodation: 'luxury',
        vehicle: 'car',
        food: 'local',
        language: 'English',
        totalAmount: 3850,
        status: 'confirmed',
        extended: false,
        lastMessageAt: Date.now() - 1000 * 60 * 30,
        lastSenderId: DEMO_GUIDE_ACCOUNT.uid,
        lastReadTravelerAt: 0,
        lastReadGuideAt: Date.now(),
        createdAt: '2026-12-10T10:00:00.000Z',
    },
    {
        id: 'BKG-CEY7214',
        packageId: 'highlands-ella-retreat',
        packageName: 'Misty Highlands & Ella Retreat',
        userId: DEMO_TRAVELER_ACCOUNT.uid,
        userName: DEMO_TRAVELER_ACCOUNT.profile.name,
        userEmail: DEMO_TRAVELER_ACCOUNT.email,
        guideId: null,
        startDate: '2027-03-18',
        days: 4,
        passengers: 2,
        accommodation: 'standard',
        vehicle: 'car',
        food: 'local',
        language: 'English',
        totalAmount: 2640,
        status: 'confirmed',
        extended: false,
        createdAt: '2026-12-18T14:30:00.000Z',
    },
];

const SEED_INQUIRIES = [
    {
        id: 'inq-bespoke-001',
        userId: DEMO_TRAVELER_ACCOUNT.uid,
        firstName: 'Kasun',
        lastName: 'Perera',
        email: DEMO_TRAVELER_ACCOUNT.email,
        subject: 'Highlands & Southern Coast Bespoke Escape',
        type: 'custom_package_builder',
        status: 'quoted',
        quotedPrice: 2450,
        adminMessage:
            'We have curated boutique hilltop stays in Ella and a private oceanfront villa in Mirissa with first-class scenic rail tickets included. Ready whenever you wish to confirm.',
        details: {
            locations: ['Kandy', 'Ella', 'Yala', 'Mirissa'],
            highlights: {
                Kandy: ['Temple of the Tooth', 'Royal Botanical Gardens'],
                Ella: ['Nine Arch Bridge', 'Scenic Hill-Country Train'],
                Yala: ['Morning Leopard Safari'],
                Mirissa: ['Whale Watching Cruise', 'Coconut Tree Hill'],
            },
            accommodation: 'luxury',
            vehicle: 'car',
            culinary: 'local',
            duration: 6,
            guests: 2,
            startDate: '2027-04-10',
            requirements: 'Prefer early morning safaris and sunset coastal dining.',
        },
        suggestedDetails: {
            duration: 6,
        },
        createdAt: '2026-12-19T09:15:00.000Z',
    },
];

const SEED_CHAT_MESSAGES = {
    'BKG-CEY9481': [
        {
            senderId: DEMO_GUIDE_ACCOUNT.uid,
            senderName: DEMO_GUIDE_ACCOUNT.profile.name,
            text: 'Ayubowan Kasun! I am Yashodha, your assigned curator for the Cultural Triangle & Sigiriya expedition. Let me know if you have any dietary preferences or arrival flight details.',
            timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        },
    ],
};

// --- Safe LocalStorage Helpers ---
const readJSON = (key, fallback) => {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
};

const writeJSON = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.warn(`Could not persist ${key} locally:`, err);
    }
};

// --- Users & Auth Helpers ---
export const getStoredUsers = () => {
    const existing = readJSON(USERS_STORAGE_KEY, null);
    if (!existing) {
        writeJSON(USERS_STORAGE_KEY, SEED_USERS);
        return [...SEED_USERS];
    }
    return existing;
};

export const getCurrentDemoUser = () => {
    return readJSON(SESSION_STORAGE_KEY, null);
};

export const setCurrentDemoUser = (userObj) => {
    if (!userObj) {
        localStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
        writeJSON(SESSION_STORAGE_KEY, userObj);
    }
};

export const loginDemoUser = (email, password) => {
    const users = getStoredUsers();
    const found = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
        throw new Error('Invalid email or password. Try a demo account below or register a new one.');
    }
    const { password: _pwd, ...safeUser } = found;
    setCurrentDemoUser(safeUser);
    return safeUser;
};

export const loginAsDemoRole = (role = 'traveler') => {
    const users = getStoredUsers();
    const targetEmail = role === 'guide' ? DEMO_GUIDE_ACCOUNT.email : DEMO_TRAVELER_ACCOUNT.email;
    const found = users.find((u) => u.email === targetEmail) || (role === 'guide' ? DEMO_GUIDE_ACCOUNT : DEMO_TRAVELER_ACCOUNT);
    const { password: _pwd, ...safeUser } = found;
    setCurrentDemoUser(safeUser);
    return safeUser;
};

export const registerDemoUser = ({ name, email, password, role }) => {
    const users = getStoredUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        throw new Error('An account with this email already exists.');
    }
    const newUser = {
        uid: `demo-${role}-${Date.now()}`,
        email: normalizedEmail,
        password,
        role: role || 'traveler',
        profile: {
            name: name.trim(),
            email: normalizedEmail,
            phone: '',
            country: '',
            profilePicture: '',
            ...(role === 'guide'
                ? {
                      rating: 4.8,
                      verificationStatus: 'verified',
                      experienceLevel: 'Intermediate (3-5 years)',
                      languagesSpoken: [{ language: 'English', level: 'Fluent' }],
                  }
                : {}),
        },
    };
    const updatedUsers = [...users, newUser];
    writeJSON(USERS_STORAGE_KEY, updatedUsers);
    const { password: _pwd, ...safeUser } = newUser;
    setCurrentDemoUser(safeUser);
    return safeUser;
};

export const updateDemoUserProfile = (uid, profileUpdates) => {
    const users = getStoredUsers();
    let updatedSafeUser = null;
    const updatedUsers = users.map((u) => {
        if (u.uid !== uid) return u;
        const merged = {
            ...u,
            profile: { ...u.profile, ...profileUpdates },
        };
        const { password: _pwd, ...safe } = merged;
        updatedSafeUser = safe;
        return merged;
    });
    writeJSON(USERS_STORAGE_KEY, updatedUsers);
    if (updatedSafeUser) {
        setCurrentDemoUser(updatedSafeUser);
    }
    return updatedSafeUser;
};

// --- Guides Helpers ---
export const getAllGuides = () => {
    const users = getStoredUsers();
    const guideMap = new Map();
    DEMO_GUIDES.forEach((g) => guideMap.set(g.id, g));
    users
        .filter((u) => u.role === 'guide')
        .forEach((u) => {
            const rawLangs = u.profile?.languagesSpoken || ['English'];
            const langNames = rawLangs.map((l) => (typeof l === 'string' ? l : l.language)).filter(Boolean);
            guideMap.set(u.uid, {
                id: u.uid,
                name: u.profile?.name || 'Local Curator',
                rating: u.profile?.rating || 4.8,
                experienceLevel: u.profile?.experienceLevel || 'Expert (5+ years)',
                languagesSpoken: langNames.length > 0 ? langNames : ['English'],
                profilePicture: u.profile?.profilePicture || '',
                verificationStatus: u.profile?.verificationStatus || 'verified',
            });
        });
    return Array.from(guideMap.values());
};

export const getGuideById = (guideId) => {
    if (!guideId) return null;
    return getAllGuides().find((g) => g.id === guideId) || null;
};

export const getGuidesByLanguage = (language) => {
    const all = getAllGuides();
    if (!language) return all;
    const matched = all.filter((g) =>
        (g.languagesSpoken || []).some((l) => l.toLowerCase() === language.toLowerCase())
    );
    return matched.length > 0 ? matched : all;
};

// --- Bookings Helpers ---
export const getDemoBookings = () => {
    const existing = readJSON(BOOKINGS_STORAGE_KEY, null);
    if (!existing) {
        writeJSON(BOOKINGS_STORAGE_KEY, SEED_BOOKINGS);
        return [...SEED_BOOKINGS];
    }
    return existing;
};

export const getUserBookings = (userId) => {
    return getDemoBookings().filter((b) => b.userId === userId);
};

export const getGuideBookings = (guideId) => {
    return getDemoBookings().filter((b) => b.guideId === guideId);
};

export const createDemoBooking = (bookingPayload) => {
    const bookings = getDemoBookings();
    const newBooking = {
        id: bookingPayload.id || `BKG-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        status: 'confirmed',
        extended: false,
        createdAt: new Date().toISOString(),
        ...bookingPayload,
        totalAmount: Number(bookingPayload.totalAmount ?? bookingPayload.totalCalculated ?? 0),
    };
    const updated = [newBooking, ...bookings];
    writeJSON(BOOKINGS_STORAGE_KEY, updated);
    return newBooking;
};

export const updateBookingGuide = (bookingId, guideId) => {
    const bookings = getDemoBookings();
    const updated = bookings.map((b) => (b.id === bookingId ? { ...b, guideId } : b));
    writeJSON(BOOKINGS_STORAGE_KEY, updated);
    return updated.find((b) => b.id === bookingId) || null;
};

export const extendDemoBooking = (bookingId, { additionalDays, additionalCost, notes }) => {
    const bookings = getDemoBookings();
    const updated = bookings.map((b) => {
        if (b.id !== bookingId) return b;
        return {
            ...b,
            days: Number(b.days || 7) + Number(additionalDays || 0),
            totalAmount: Number(b.totalAmount || 0) + Number(additionalCost || 0),
            extended: true,
            extensionNotes: notes || '',
        };
    });
    writeJSON(BOOKINGS_STORAGE_KEY, updated);
    return updated.find((b) => b.id === bookingId) || null;
};

// --- Inquiries Helpers ---
export const getDemoInquiries = () => {
    const existing = readJSON(INQUIRIES_STORAGE_KEY, null);
    if (!existing) {
        writeJSON(INQUIRIES_STORAGE_KEY, SEED_INQUIRIES);
        return [...SEED_INQUIRIES];
    }
    return existing;
};

export const getUserInquiries = (userId) => {
    return getDemoInquiries().filter((i) => !userId || i.userId === userId || !i.userId);
};

export const getInquiryById = (inquiryId) => {
    return getDemoInquiries().find((i) => i.id === inquiryId) || null;
};

export const saveDemoInquiry = (inquiry) => {
    const existing = getDemoInquiries();
    const isCustomBuilder = inquiry.type === 'custom_package_builder';
    const entry = {
        id: `demo-inq-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: isCustomBuilder ? 'quoted' : 'pending',
        ...(isCustomBuilder
            ? {
                  quotedPrice: inquiry.estimate || 1850,
                  adminMessage:
                      'Instant Demo Proposal: Our island curators have reviewed your bespoke itinerary and confirmed availability for your chosen dates.',
                  suggestedDetails: { duration: inquiry.details?.duration || 7 },
              }
            : {}),
        ...inquiry,
    };
    writeJSON(INQUIRIES_STORAGE_KEY, [entry, ...existing]);
    return entry;
};

export const updateDemoInquiry = (inquiryId, updates) => {
    const existing = getDemoInquiries();
    const updated = existing.map((i) => (i.id === inquiryId ? { ...i, ...updates } : i));
    writeJSON(INQUIRIES_STORAGE_KEY, updated);
    return updated.find((i) => i.id === inquiryId) || null;
};

// --- Direct Chat Helpers ---
export const getDemoMessages = (bookingId) => {
    const key = `${CHAT_STORAGE_PREFIX}${bookingId}`;
    const existing = readJSON(key, null);
    if (!existing) {
        const seeded = SEED_CHAT_MESSAGES[bookingId] || [];
        if (seeded.length > 0) writeJSON(key, seeded);
        return seeded;
    }
    return existing;
};

export const saveDemoMessage = (bookingId, msg) => {
    const existing = getDemoMessages(bookingId);
    const now = Date.now();
    const updated = [...existing, { ...msg, timestamp: new Date(now).toISOString() }];
    writeJSON(`${CHAT_STORAGE_PREFIX}${bookingId}`, updated);

    // Update booking unread metadata
    const bookings = getDemoBookings();
    const updatedBookings = bookings.map((b) =>
        b.id === bookingId
            ? { ...b, lastMessageAt: now, lastSenderId: msg.senderId }
            : b
    );
    writeJSON(BOOKINGS_STORAGE_KEY, updatedBookings);
    return updated;
};

export const markDemoChatRead = (bookingId, role) => {
    const bookings = getDemoBookings();
    const now = Date.now();
    const updatedBookings = bookings.map((b) => {
        if (b.id !== bookingId) return b;
        return role === 'guide'
            ? { ...b, lastReadGuideAt: now }
            : { ...b, lastReadTravelerAt: now };
    });
    writeJSON(BOOKINGS_STORAGE_KEY, updatedBookings);
};
