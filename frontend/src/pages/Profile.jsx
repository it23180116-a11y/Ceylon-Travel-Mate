import React from 'react';
import { Link } from 'react-router-dom';
import { User, ArrowRight } from 'lucide-react';
import DemoNoticeBanner from '../components/DemoNoticeBanner';

const Profile = () => {
<<<<<<< Updated upstream
    const { user, setUser, loading } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});
    const [languages, setLanguages] = useState([]);
    const [isSaving, setIsSaving] = useState(false);
    const [imageUploading, setImageUploading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    if (loading) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="flex flex-col items-center gap-6">
                <div className="w-16 h-16 border-4 border-zinc-100 border-t-[#10b981] rounded-full animate-spin"></div>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Syncing Identity</p>
            </div>
        </div>
    );
    if (!user) return <Navigate to="/login" />;

    const { profile } = user;

    const calculateCompletion = () => {
        let fields = ['name', 'email', 'phone', 'country', 'profilePicture'];
        if (user.role === 'guide') fields.push('experienceLevel', 'languagesSpoken');
        let filled = 0;
        fields.forEach(field => {
            if (field === 'languagesSpoken') {
                if (profile?.[field] && profile[field].length > 0) filled++;
            } else if (profile?.[field]) filled++;
        });
        return Math.round((filled / fields.length) * 100);
    };

    const completionPercentage = calculateCompletion();

    const handleEditToggle = () => {
        if (!isEditing) {
            setFormData({
                name: profile?.name || '',
                phone: profile?.phone || '',
                country: profile?.country || '',
                experienceLevel: profile?.experienceLevel || '',
            });
            const existingLangs = profile?.languagesSpoken || [];
            if (existingLangs.length > 0 && typeof existingLangs[0] === 'string') {
                setLanguages(existingLangs.map(lang => ({ language: lang, level: 'Native' })));
            } else {
                setLanguages(existingLangs);
            }
        }
        setIsEditing(!isEditing);
        setError('');
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleAddLanguage = () => setLanguages([...languages, { language: '', level: 'Intermediate' }]);
    const handleLanguageChange = (index, field, value) => {
        const updated = [...languages];
        updated[index][field] = value;
        setLanguages(updated);
    };
    const handleRemoveLanguage = (index) => setLanguages(languages.filter((_, i) => i !== index));

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageUploading(true);
        setError('');
        const photoData = new FormData();
        photoData.append('image', file);
        try {
            const token = await auth.currentUser.getIdToken();
            const res = await axios.put('/api/users/profile-pic', photoData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(prev => ({
                ...prev,
                profile: { ...prev.profile, profilePicture: res.data.imageUrl }
            }));
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to upload profile picture.');
        } finally {
            setImageUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        setError('');
        if (user.role === 'guide') {
            const hasEmptyLanguage = languages.some(l => !l.language || (typeof l.language === 'string' && l.language.trim() === ''));
            if (hasEmptyLanguage) {
                setError('Language name cannot be empty.');
                setIsSaving(false);
                return;
            }
        }
        try {
            const token = await auth.currentUser.getIdToken();
            const payload = {
                ...formData,
                ...(user.role === 'guide' ? { languagesSpoken: languages } : {})
            };
            const res = await axios.put('/api/users/profile', payload, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(prev => ({
                ...prev,
                profile: { ...prev.profile, ...res.data.updatedProfile }
            }));
            setIsEditing(false);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to update profile');
        } finally {
            setIsSaving(false);
        }
    };

    const inputClass = "w-full bg-white border-none rounded-2xl py-5 px-8 text-black placeholder:text-zinc-400 focus:ring-2 focus:ring-[#10b981]/10 transition-all font-light shadow-sm mb-2";

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-zinc-800 selection:text-white pt-32 pb-32">
            <div className="max-w-7xl mx-auto px-6">

                {/* --- HEADER & ACTIONS --- */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20 animate-fade-up">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="w-12 h-[1px] bg-zinc-200"></span>
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#10b981]">Identity Verification</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-medium tracking-tighter leading-none">
                            Personal <br />
                            <span className="italic underline decoration-zinc-100 underline-offset-8">Dossier</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        {!isEditing ? (
                            <button
                                onClick={handleEditToggle}
                                className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white font-bold rounded-3xl text-[10px] uppercase tracking-widest hover:bg-zinc-800 border border-black shadow-xl transition-all"
                            >
                                <Edit2 size={16} /> Edit Profile
                            </button>
                        ) : (
                            <div className="flex gap-4">
                                <button
                                    onClick={handleEditToggle}
                                    className="px-8 py-5 bg-zinc-50 border border-zinc-100 text-[10px] font-bold uppercase tracking-widest rounded-3xl hover:bg-white transition-all"
                                >
                                    Discard
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="px-10 py-5 bg-[#10b981] text-white font-bold rounded-3xl text-[10px] uppercase tracking-widest hover:bg-[#0d9488] shadow-xl shadow-[#10b981]/20 transition-all flex items-center gap-3"
                                >
                                    {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                                    Save Record
                                </button>
                            </div>
                        )}
=======
    return (
        <div className="min-h-screen bg-green-100 text-black font-sans pt-32 pb-32 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="w-12 h-[1px] bg-zinc-300"></span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#10b981]">Identity Verification</span>
>>>>>>> Stashed changes
                    </div>
                    <h1 className="text-5xl md:text-7xl font-medium tracking-tighter leading-none">
                        Personal <br />
                        <span className="italic underline decoration-zinc-200 underline-offset-8">Dossier</span>
                    </h1>
                </div>

                <DemoNoticeBanner
                    title="Profile Showcase Notice"
                    message="Personal profiles and avatar uploads require a connected backend and are disabled in this standalone public demo."
                />

                <div className="p-12 md:p-16 rounded-[3.5rem] bg-white border border-zinc-100 shadow-2xl shadow-black/5 flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-[2rem] bg-zinc-50 border border-zinc-100 flex items-center justify-center text-[#10b981] mb-8">
                        <User size={40} />
                    </div>
                    <h2 className="text-3xl font-medium tracking-tight mb-4">Public Demo Mode</h2>
                    <p className="text-zinc-500 font-light text-lg max-w-xl leading-relaxed mb-10">
                        You are browsing Ceylon TravelMate as a showcase guest. Explore curated Sri Lankan expeditions or build a custom trip without signing in.
                    </p>
                    <Link
                        to="/packagecatalog"
                        className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#10b981] transition-colors"
                    >
                        Browse Packages <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Profile;
