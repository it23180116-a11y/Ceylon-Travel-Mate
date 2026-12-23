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
        availableDates: ['2026-06-15', '2026-07-10', '2026-08-05'],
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
        availableDates: ['2026-06-20', '2026-07-18', '2026-08-22'],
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
        availableDates: ['2026-06-25', '2026-07-24', '2026-08-14'],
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
        availableDates: ['2026-07-01', '2026-08-01', '2026-09-01'],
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
        availableDates: ['2026-07-12', '2026-08-19', '2026-09-15'],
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
        availableDates: ['2026-06-14', '2026-06-28', '2026-07-19'],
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

// Guide entries derived from backend/my-database-backup.json user records (enriched for demo display)
export const DEMO_GUIDES = [
    {
        id: '91VSHbObnCXLLe65p6tt4WiMDwH3',
        name: 'Yashodha Amarasingha',
        rating: 4.9,
        experienceLevel: 'Expert (5+ years)',
        languagesSpoken: ['English', 'French'],
        profilePicture: '',
    },
    {
        id: 'xd7GmKY5IPhu0RYcBaT9YQmol0W2',
        name: 'Deneth Perera',
        rating: 4.8,
        experienceLevel: 'Intermediate (3-5 years)',
        languagesSpoken: ['English', 'German'],
        profilePicture: '',
    },
    {
        id: 'ha9Ijc7t60XqnQAmswvpN0AelSO2',
        name: 'Nadeesha Silva',
        rating: 4.9,
        experienceLevel: 'Expert (5+ years)',
        languagesSpoken: ['English', 'Russian', 'Chinese'],
        profilePicture: '',
    },
];

const INQUIRIES_STORAGE_KEY = 'ceylon_travelmate_demo_inquiries';
const CHAT_STORAGE_PREFIX = 'ceylon_travelmate_demo_chat_';

export const saveDemoInquiry = (inquiry) => {
    const entry = {
        id: `demo-inq-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'pending',
        ...inquiry,
    };
    try {
        const existing = JSON.parse(localStorage.getItem(INQUIRIES_STORAGE_KEY) || '[]');
        localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify([entry, ...existing]));
    } catch (err) {
        console.warn('Could not persist demo inquiry locally:', err);
    }
    return entry;
};

export const getDemoMessages = (bookingId) => {
    try {
        return JSON.parse(localStorage.getItem(`${CHAT_STORAGE_PREFIX}${bookingId}`) || '[]');
    } catch {
        return [];
    }
};

export const saveDemoMessage = (bookingId, msg) => {
    const existing = getDemoMessages(bookingId);
    const updated = [...existing, { ...msg, timestamp: new Date().toISOString() }];
    try {
        localStorage.setItem(`${CHAT_STORAGE_PREFIX}${bookingId}`, JSON.stringify(updated));
    } catch (err) {
        console.warn('Could not persist demo chat message locally:', err);
    }
    return updated;
};
