<<<<<<< Updated upstream
import { useAuth } from '../context/AuthContext';
import { Navigate, Link } from 'react-router-dom';
import { Palmtree, Map, Luggage, Clock, ArrowRight, Calendar, User, Activity, X, Info, ShieldCheck, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

const UserDashboard = () => {
    const { user, loading } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [fetchingBookings, setFetchingBookings] = useState(true);
    const [viewingPackage, setViewingPackage] = useState(null);
    const [activeBooking, setActiveBooking] = useState(null);
    const [loadingPkg, setLoadingPkg] = useState(false);
    const [guideInfos, setGuideInfos] = useState({});

    useEffect(() => {
        const fetchBookings = async () => {
            if (user?.uid) {
                try {
                    const res = await fetch(`/api/bookings/user/${user.uid}`);
                    if (res.ok) {
                        const data = await res.json();
                        setBookings(data);
                        data.forEach(booking => {
                            if (booking.guideId && !guideInfos[booking.guideId]) {
                                fetchGuideDetails(booking.guideId);
                            }
                        });
                    }
                } catch (error) {
                    console.error("Error fetching bookings:", error);
                } finally {
                    setFetchingBookings(false);
                }
            }
        };
        fetchBookings();
    }, [user]);

    const fetchGuideDetails = async (guideId) => {
        try {
            const res = await fetch(`/api/users/${guideId}`);
            if (res.ok) {
                const guideData = await res.json();
                setGuideInfos(prev => ({ ...prev, [guideId]: guideData }));
            }
        } catch (error) { console.error(error); }
    };

    const handleViewDetails = async (booking) => {
        setLoadingPkg(true);
        setActiveBooking(booking);
        try {
            const res = await fetch(`/api/packages/${booking.packageId}`);
            if (res.ok) setViewingPackage(await res.json());
        } catch (error) { console.error(error); }
        finally { setLoadingPkg(false); }
    };

    if (loading) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="flex flex-col items-center gap-6">
                <div className="w-16 h-16 border-4 border-zinc-100 border-t-[#10b981] rounded-full animate-spin"></div>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Personalizing Space</p>
            </div>
        </div>
    );

    if (!user) return <Navigate to="/login" />;
    if (user.role !== 'traveler') return <Navigate to="/profile" />;

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-zinc-800 selection:text-white pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-6">

                {/* --- HEADER --- */}
                <div className="mb-20 animate-fade-up">
=======
import React from 'react';
import { Link } from 'react-router-dom';
import { Map, Palmtree, Clock, Luggage, ArrowRight } from 'lucide-react';
import DemoNoticeBanner from '../components/DemoNoticeBanner';

const UserDashboard = () => {
    return (
        <div className="min-h-screen bg-green-100 text-black font-sans pt-28 pb-32 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
>>>>>>> Stashed changes
                    <div className="flex items-center gap-4 mb-4">
                        <span className="w-12 h-[1px] bg-zinc-300"></span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#10b981]">Traveler Sanctuary</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-medium tracking-tighter leading-none mb-6">
                        Ayubowan, <br />
                        <span>Explorer</span>
                    </h1>
                    <p className="text-zinc-500 text-xl font-light">Preview of the personalized traveler dashboard experience.</p>
                </div>

                <DemoNoticeBanner
                    title="Traveler Dashboard Demo"
                    message="Live bookings, guide messaging, and custom quote tracking require a backend connection and are shown as a static showcase preview."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {[
                        { label: 'Saved Routes', value: '03', icon: Map },
                        { label: 'Expeditions', value: '01', icon: Palmtree },
                        { label: 'Active Plans', value: '01', icon: Clock },
                        { label: 'Destinations', value: '06', icon: Luggage },
                    ].map(({ label, value, icon: Icon }) => (
                        <div key={label} className="p-10 rounded-[3rem] bg-white border border-zinc-100 shadow-lg shadow-black/5">
                            <div className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center text-[#10b981] mb-10">
                                <Icon size={24} />
                            </div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-2">{label}</p>
                            <p className="text-5xl font-medium tracking-tighter">{value}</p>
                        </div>
                    ))}
                </div>

<<<<<<< Updated upstream
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* --- BOOKINGS LIST --- */}
                    <div className="lg:col-span-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                        <div className="p-10 md:p-16 rounded-[4rem] bg-white border border-zinc-100 shadow-2xl shadow-black/5">
                            <h2 className="text-3xl font-medium tracking-tight mb-12">Departure Board</h2>

                            <div className="space-y-12">
                                {fetchingBookings ? (
                                    <div className="flex items-center gap-4 text-zinc-300">
                                        <div className="w-5 h-5 border-2 border-t-[#10b981] rounded-full animate-spin"></div>
                                        <p className="text-lg font-light italic text-zinc-400">Retrieving dossiers...</p>
                                    </div>
                                ) : bookings.length === 0 ? (
                                    <div className="text-center py-20 border-2 border-dashed border-zinc-100 rounded-[3rem]">
                                        <Luggage size={48} className="mx-auto text-zinc-100 mb-6" />
                                        <p className="text-zinc-400 font-light text-xl mb-8">No footprints found yet.</p>
                                        <Link to="/packagecatalog" className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white font-bold rounded-3xl text-[10px] uppercase tracking-widest hover:bg-zinc-800 transition-all">
                                            Begin Your First Expedition <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                ) : (
                                    bookings.map((booking) => (
                                        <div key={booking.id} className="group flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-zinc-50 last:border-0 last:pb-0">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
                                                    <h3
                                                        onClick={() => handleViewDetails(booking)}
                                                        className="text-2xl font-medium tracking-tight cursor-pointer hover:text-[#10b981] transition-colors"
                                                    >
                                                        {booking.packageName}
                                                    </h3>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                                    <div className="flex items-center gap-2"><Calendar size={14} className="text-[#10b981]" /> {new Date(booking.startDate).toLocaleDateString()}</div>
                                                    <div className="flex items-center gap-2 border-l border-zinc-100 pl-6"><Activity size={14} className="text-[#10b981]" /> {booking.passengers} Pax</div>
                                                    <div className="flex items-center gap-2 border-l border-zinc-100 pl-6 bg-zinc-50 px-3 py-1 rounded-full text-black">{booking.accommodation} Level</div>
                                                </div>

                                                {booking.guideId && guideInfos[booking.guideId] && (
                                                    <div className="flex items-center gap-3 py-2 px-4 bg-zinc-50 rounded-2xl w-fit border border-zinc-100 group-hover:border-[#10b981]/20 transition-all">
                                                        <div className="w-6 h-6 rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                                                            <img src={guideInfos[booking.guideId].profilePicture || ''} className="w-full h-full object-cover" />
                                                        </div>
                                                        <span className="text-[9px] font-bold text-black uppercase tracking-widest">Assigned Curator: {guideInfos[booking.guideId].name}</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-12 md:text-right">
                                                <div>
                                                    <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-300 mb-1">Authorization</p>
                                                    <p className="text-xl font-medium text-[#10b981] tracking-tighter uppercase">{booking.status}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-300 mb-1">Expedition Cost</p>
                                                    <p className="text-3xl font-medium tracking-tighter">${booking.totalAmount}</p>
                                                </div>
                                                <button
                                                    onClick={() => handleViewDetails(booking)}
                                                    className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-300 hover:bg-[#10b981] hover:text-white transition-all group/btn shadow-sm"
                                                >
                                                    <Info size={20} className="group-hover/btn:rotate-12 transition-transform" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* --- RECOMMENDATIONS --- */}
                    <div className="lg:col-span-4 space-y-8 animate-fade-up" style={{ animationDelay: '0.4s' }}>
                        <div className="p-10 rounded-[3rem] bg-zinc-50 border border-zinc-100 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none -rotate-12">
                                <Sparkles size={120} />
                            </div>
                            <h3 className="text-xl font-medium tracking-tight mb-8">Island Recommendations</h3>

                            <div className="space-y-10">
                                <div className="space-y-6">
                                    <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                                        <img src="https://images.unsplash.com/photo-1546708973-c1572a1e3b2b?q=80&w=2070" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Sigiriya" />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-lg font-medium">Sigiriya Heritage</h4>
                                        <p className="text-zinc-500 text-xs font-light leading-relaxed">Experience a private high-tea at the peak of the Lion's Rock fortress.</p>
                                    </div>
                                </div>
                                <Link to="/packagecatalog" className="w-full py-6 bg-black text-white font-bold rounded-3xl flex items-center justify-center gap-4 text-[11px] uppercase tracking-widest hover:bg-zinc-800 transition-all group/btn">
                                    Explore Reserve <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- DOSSIER MODAL --- */}
            {viewingPackage && activeBooking && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-in">
                    <div className="bg-white rounded-[4rem] w-full max-w-5xl max-h-[90vh] overflow-y-auto relative p-12 md:p-20 shadow-2xl">
                        <button
                            onClick={() => { setViewingPackage(null); setActiveBooking(null); }}
                            className="absolute top-12 right-12 text-zinc-300 hover:text-black transition-colors"
                        >
                            <X size={32} />
                        </button>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                            <div className="lg:col-span-7">
                                <div className="flex items-center gap-4 mb-6">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#10b981]">Confirmed Expedition</span>
                                    <span className="w-8 h-[1px] bg-zinc-200"></span>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-medium tracking-tighter leading-none mb-12">{activeBooking.packageName}</h2>

                                <div className="space-y-8 p-10 bg-zinc-50/50 rounded-[3rem] border border-zinc-100">
                                    <div className="grid grid-cols-2 gap-8">
                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Timeline</p>
                                            <p className="font-medium text-xl">{new Date(activeBooking.startDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Travel Party</p>
                                            <p className="font-medium text-xl">{activeBooking.passengers} Adults</p>
                                        </div>
                                    </div>
                                    <div className="pt-8 border-t border-zinc-100 grid grid-cols-2 gap-8">
                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Accommodation / Logistics</p>
                                            <p className="font-medium text-lg capitalize">{activeBooking.accommodation} Level / {activeBooking.vehicle}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Language Service</p>
                                            <p className="font-medium text-lg">{activeBooking.language || 'English'}</p>
                                        </div>
                                    </div>
                                </div>

                                {activeBooking.guideId && guideInfos[activeBooking.guideId] && (
                                    <div className="mt-8 flex items-center gap-6 p-8 bg-[#10b981]/5 rounded-[2.5rem] border border-[#10b981]/10">
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm grayscale">
                                            <img src={guideInfos[activeBooking.guideId].profilePicture || ''} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-[#10b981] mb-1">Assigned Curator</p>
                                            <p className="text-xl font-medium">{guideInfos[activeBooking.guideId].name}</p>
                                            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.2em] mt-1">{guideInfos[activeBooking.guideId].rating || '4.9'} Professional Rating</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="lg:col-span-5 flex flex-col pt-4">
                                <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-300 mb-6">Briefing Narrative</h4>
                                <p className="text-zinc-500 font-light text-lg leading-relaxed mb-12 italic">"{viewingPackage.description}"</p>

                                <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-300 mb-6">Expedition Landmarks</h4>
                                <div className="flex flex-wrap gap-3 mb-12">
                                    {viewingPackage.places?.map((place, idx) => (
                                        <span key={idx} className="px-4 py-2 bg-zinc-50 rounded-xl text-[10px] font-bold text-black uppercase tracking-widest border border-zinc-100">
                                            {place}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-auto pt-10 border-t border-zinc-100 flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Authorization Value</p>
                                        <p className="text-5xl font-medium tracking-tighter text-[#10b981]">${activeBooking.totalAmount}</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-[#10b981]">
                                        <ShieldCheck size={20} />
                                        <span className="text-[9px] font-bold uppercase tracking-widest underline underline-offset-4 cursor-pointer">Verify Integrity</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading Mask */}
            {loadingPkg && (
                <div className="fixed inset-0 z-[110] bg-white/40 backdrop-blur-md flex items-center justify-center animate-fade-in">
                    <div className="w-12 h-12 border-4 border-[#10b981] border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}
=======
                <div className="p-12 md:p-16 rounded-[4rem] bg-white border border-zinc-100 shadow-2xl shadow-black/5 text-center">
                    <h2 className="text-3xl font-medium tracking-tight mb-4">Ready to Explore Sri Lanka?</h2>
                    <p className="text-zinc-500 font-light text-lg max-w-xl mx-auto mb-10">
                        Browse our curated tour collections or design your own journey using the interactive Custom Package Builder.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/packagecatalog" className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#10b981] transition-colors">
                            Browse Packages <ArrowRight size={16} />
                        </Link>
                        <Link to="/custom-package" className="inline-flex items-center gap-4 px-10 py-5 bg-zinc-100 text-black rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                            Custom Trip Builder
                        </Link>
                    </div>
                </div>
            </div>
>>>>>>> Stashed changes
        </div>
    );
};

export default UserDashboard;
