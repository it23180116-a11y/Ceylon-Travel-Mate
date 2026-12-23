import React from 'react';
import { Link } from 'react-router-dom';
import { Info, ArrowRight } from 'lucide-react';

const DemoNoticeBanner = ({
    title = 'Public Demo Showcase',
    message = 'Account login, live bookings, and backend services are disabled in this standalone demo. Explore our tour packages, craft a custom itinerary, or send a local demo inquiry anytime.',
    showLinks = true,
}) => {
    return (
        <div className="mb-10 p-6 md:p-8 rounded-[2rem] bg-white/90 border border-[#10b981]/20 shadow-lg shadow-black/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#10b981]/10 text-[#10b981] flex items-center justify-center shrink-0 mt-0.5">
                    <Info size={20} />
                </div>
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#10b981] mb-1">
                        {title}
                    </p>
                    <p className="text-sm text-zinc-600 font-light leading-relaxed max-w-2xl">
                        {message}
                    </p>
                </div>
            </div>
            {showLinks && (
                <div className="flex flex-wrap gap-3 shrink-0">
                    <Link
                        to="/packagecatalog"
                        className="px-5 py-3 bg-black text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#10b981] transition-colors inline-flex items-center gap-2"
                    >
                        Packages <ArrowRight size={12} />
                    </Link>
                    <Link
                        to="/custom-package"
                        className="px-5 py-3 bg-zinc-100 text-black rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                    >
                        Custom Trip
                    </Link>
                </div>
            )}
        </div>
    );
};

export default DemoNoticeBanner;
