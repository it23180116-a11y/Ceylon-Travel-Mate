import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import DemoNoticeBanner from '../components/DemoNoticeBanner';

const CustomBookingFlow = () => {
    return (
        <div className="min-h-screen bg-green-100 text-black font-sans pt-32 pb-32 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="w-12 h-[1px] bg-zinc-300"></span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#10b981]">Custom Reservations</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-medium tracking-tighter leading-none">
                        Custom <br />
                        <span className="italic underline decoration-zinc-200 underline-offset-8">Proposal</span>
                    </h1>
                </div>

                <DemoNoticeBanner
                    title="Custom Booking Preview"
                    message="Custom proposal checkout requires an authenticated backend session. Use our Custom Package Builder to explore destinations and live pricing locally."
                />

                <div className="p-12 md:p-16 rounded-[3.5rem] bg-white border border-zinc-100 shadow-2xl shadow-black/5 text-center">
                    <div className="w-20 h-20 rounded-[2rem] bg-[#10b981]/10 text-[#10b981] flex items-center justify-center mx-auto mb-8">
                        <Sparkles size={36} />
                    </div>
                    <h2 className="text-3xl font-medium tracking-tight mb-4">Design Your Bespoke Route</h2>
                    <p className="text-zinc-500 font-light text-lg max-w-xl mx-auto mb-10">
                        Pick your favorite Sri Lankan regions, accommodation tier, transport style, and culinary options to calculate an instant estimate.
                    </p>
                    <Link
                        to="/custom-package"
                        className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#10b981] transition-colors"
                    >
                        Open Custom Trip Builder <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CustomBookingFlow;
