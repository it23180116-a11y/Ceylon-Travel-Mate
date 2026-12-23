import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Clock, ArrowRight } from 'lucide-react';
import { DEMO_PACKAGES } from '../data/demoData';

const PackageCatalog = () => {
    const [packages, setPackages] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setPackages(DEMO_PACKAGES);
        setLoading(false);
    }, []);

    const [activeFilter, setActiveFilter] = useState('All Collections');

    const filters = ['All Collections', 'Short Escapes', 'Classic Tours', 'Grand Journeys'];

    const filteredPackages = packages.filter(pkg => {
        const matchesSearch =
            (pkg.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (pkg.places && pkg.places.some(place => place.toLowerCase().includes(searchQuery.toLowerCase()))) ||
            (pkg.description || '').toLowerCase().includes(searchQuery.toLowerCase());

        let matchesFilter = true;
        const days = Number(pkg.days) || 0;

        if (activeFilter === 'Short Escapes') {
            matchesFilter = days >= 1 && days <= 3;
        } else if (activeFilter === 'Classic Tours') {
            matchesFilter = days >= 4 && days <= 7;
        } else if (activeFilter === 'Grand Journeys') {
            matchesFilter = days >= 8;
        }

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-zinc-800 selection:text-white pt-24 pb-24">
            <div className="max-w-8xl mx-auto px-6 md:px-12 pt-16">

                {/* Hero Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
                    <div className="md:w-7/12">
                        <h1 className="text-4xl md:text-6xl font-sans font-medium text-black leading-[1.1] mb-4 tracking-tight">
                            Travel <br />
                            <span className="relative">
                                Packages

                            </span>
                        </h1>
                    </div>
                    <div className="md:w-5/12 flex justify-end">
                        <p className="text-zinc-800 text-lg md:text-xl leading-relaxed font-light text-right md:pt-8">
                            Embark on an unforgettable journey through Sri Lanka. Where every experience is designed to inspire, relax, and awaken your sense of adventure.
                        </p>
                    </div>
                </div>

                {/* Filter Navigation Bar - Duration Based */}
                <div className="flex justify-center mb-24">
                    <div className="w-full bg-black rounded-full p-2 flex items-center shadow-2xl">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`flex-1 py-4 px-6 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 ${activeFilter === filter ? 'bg-[#10b981] text-black shadow-lg' : 'text-white hover:text-white/80'}`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sub-Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
                    <h2 className="text-3xl md:text-3xl font-sans font-light text-black max-w-md">
                        Experience the thrill of Sri Lanka's wilderness.
                    </h2>
                    <div className="text-[#10b981] font-bold text-xl uppercase tracking-widest hover:underline cursor-pointer">
                        Find the best package
                    </div>
                </div>

                {/* Loading state */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#10b981]"></div>
                    </div>
                ) : (
                    <>
                        {/* Package Grid Section */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {filteredPackages.length === 0 ? (
                                <div className="col-span-full py-32 text-center rounded-3xl border border-dashed border-zinc-200">
                                    <h3 className="text-xl font-medium text-black mb-2">No expeditions found</h3>
                                    <p className="text-zinc-500 text-sm mb-6">Change your filter to explore other journeys.</p>
                                    <button onClick={() => { setActiveFilter('All Collections'); setSearchQuery(''); }} className="text-sm font-bold text-[#10b981] uppercase underline">Reset Filter</button>
                                </div>
                            ) : (
                                filteredPackages.map((pkg) => (
                                    <Link 
                                        key={pkg.id} 
                                        to={`/packagecatalog/${pkg.id}`}
                                        className="group flex flex-col gap-6"
                                    >
                                        <div className="px-2">
                                            <h3 className="text-[#0a2e2e] font-medium text-xl tracking-tight group-hover:text-[#10b981] transition-colors duration-500">
                                                {pkg.title}
                                            </h3>
                                        </div>

                                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-black/5 bg-zinc-50">
                                            {pkg.images && pkg.images.length > 0 ? (
                                                <img 
                                                    src={pkg.images[0]} 
                                                    alt={pkg.title} 
                                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s] ease-out" 
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-zinc-100 text-zinc-400 font-bold uppercase text-[10px]">Collection</div>
                                            )}
                                            
                                            {/* Luxury Overlays */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                            
                                            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                                                <span className="text-white text-[10px] font-bold uppercase tracking-[0.2em]">{pkg.days} Days Journey</span>
                                                <span className="text-white font-bold text-lg">${pkg.price}</span>
                                            </div>
                                        </div>

                                        <div className="px-2">
                                            <p className="text-zinc-500 text-sm leading-relaxed font-light line-clamp-2">
                                                {pkg.description}
                                            </p>
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default PackageCatalog;
