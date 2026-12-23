<<<<<<< Updated upstream
import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, Map, Download, CalendarCheck, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useAuth } from '../context/AuthContext';

const PaymentSuccess = () => {
    const { user } = useAuth();
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const [loading, setLoading] = useState(true);
    const [bookingRef] = useState(`BKG-${Math.random().toString(36).substring(2, 9).toUpperCase()}`);
    const [bookingDetails, setBookingDetails] = useState(null);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        const verifyAndSaveBooking = async () => {
            if (!user) return;
            const cachedPayload = sessionStorage.getItem('recentBookingPayload');
            if (cachedPayload) {
                const details = JSON.parse(cachedPayload);
                setBookingDetails(details);
                if (!isSaved) {
                    try {
                        const response = await fetch('/api/bookings', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                ...details,
                                userId: user.uid,
                                userEmail: user.email,
                                userName: user.profile?.name || 'Traveler'
                            })
                        });
                        if (response.ok) setIsSaved(true);
                    } catch (error) { console.error(error); }
                }
            }
            setTimeout(() => setLoading(false), 2000);
        };
        verifyAndSaveBooking();
    }, [sessionId, user, isSaved]);

    if (loading) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="flex flex-col items-center gap-8">
                <div className="w-20 h-20 border-4 border-zinc-100 border-t-[#10b981] rounded-full animate-spin"></div>
                <div className="text-center">
                    <h2 className="text-2xl font-medium tracking-tight mb-2">Finalizing Reservation</h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Authenticating with Central Bank</p>
                </div>
            </div>
        </div>
    );

    const handleDownloadInvoice = () => {
        try {
            const doc = new jsPDF();
            const greenColor = [16, 185, 129];
            doc.setFillColor(0, 0, 0);
            doc.rect(0, 0, 210, 40, 'F');
            doc.setFont("helvetica", "bold");
            doc.setFontSize(22);
            doc.setTextColor(255, 255, 255);
            doc.text("CEYLON TRAVELMATE", 15, 25);
            doc.setFontSize(10);
            doc.text("EDITORIAL EXPEDITION RECEIPT", 195, 25, { align: 'right' });
            
            doc.setTextColor(50, 50, 50);
            doc.setFontSize(14);
            doc.text("Booking Reference", 15, 60);
            doc.setFontSize(18);
            doc.setTextColor(...greenColor);
            doc.text(bookingRef, 15, 70);

            const tableRows = [
                ['Expedition', bookingDetails?.packageName || 'N/A'],
                ['Timeline', bookingDetails?.startDate || 'N/A'],
                ['Travelers', `${bookingDetails?.passengers} Pax`],
                ['Standard', bookingDetails?.accommodation || 'Standard'],
                ['Movement', bookingDetails?.vehicle || 'Car'],
                ['Culinary', bookingDetails?.food || 'Local']
            ];

            autoTable(doc, {
                startY: 85,
                head: [['Selection', 'Assignment']],
                body: tableRows,
                theme: 'striped',
                headStyles: { fillColor: [0, 0, 0] }
            });

            doc.save(`Ceylon-TravelMate-${bookingRef}.pdf`);
        } catch (e) { alert("PDF Error"); }
    };

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-zinc-800 selection:text-white pt-32 pb-32 overflow-hidden">
            
            {/* --- HERO CELEBRATION --- */}
            <div className="max-w-4xl mx-auto px-6 text-center mb-24 animate-fade-up">
=======
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import DemoNoticeBanner from '../components/DemoNoticeBanner';

const PaymentSuccess = () => {
    return (
        <div className="min-h-screen bg-green-100 text-black font-sans pt-32 pb-32 px-6">
            <div className="max-w-4xl mx-auto text-center">
>>>>>>> Stashed changes
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2.5rem] bg-[#10b981]/10 text-[#10b981] mb-10">
                    <CheckCircle2 size={48} />
                </div>
                <h1 className="text-5xl md:text-7xl font-medium tracking-tighter text-black mb-8 leading-none">
                    Demo Preview <br />
                    <span className="italic underline decoration-zinc-200 underline-offset-8 text-[#10b981]">Complete</span>
                </h1>
                <p className="text-zinc-600 text-xl font-light max-w-xl mx-auto leading-relaxed mb-12">
                    No payment was processed. Live Stripe checkout and booking persistence are disabled in this standalone commercial demo.
                </p>

<<<<<<< Updated upstream
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
                
                {/* --- RECEIPT DETAILS --- */}
                <div className="lg:col-span-7 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                    <div className="p-10 md:p-16 rounded-[4rem] bg-zinc-50/50 border border-zinc-100 shadow-2xl shadow-black/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.05] pointer-events-none">
                            <Ticket size={200} />
                        </div>

                        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16 border-b border-zinc-100 pb-12">
                            <div>
                                <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-2">Reference ID</h4>
                                <p className="text-3xl font-medium tracking-tighter">{bookingRef}</p>
                            </div>
                            <div className="md:text-right">
                                <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#10b981] mb-2">Payment Status</h4>
                                <div className="flex items-center md:justify-end gap-2 text-xl font-medium">
                                    <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></div>
                                    Verified Secure
                                </div>
                            </div>
                        </div>

                        {bookingDetails && (
                            <div className="grid grid-cols-2 gap-y-12 gap-x-8 mb-16">
                                <div>
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Package</h4>
                                    <p className="text-lg font-medium">{bookingDetails.packageName}</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Expedition Date</h4>
                                    <p className="text-lg font-medium">{bookingDetails.startDate}</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Travelers</h4>
                                    <p className="text-lg font-medium">{bookingDetails.passengers} Adults</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Configurations</h4>
                                    <p className="text-lg font-medium capitalize">{bookingDetails.accommodation} / {bookingDetails.vehicle}</p>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-between items-end pt-12 border-t border-zinc-100">
                            <div>
                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Total Authorized</h4>
                                <p className="text-5xl font-medium tracking-tighter text-[#10b981]">${bookingDetails?.totalCalculated || '0.00'}</p>
                            </div>
                            <button onClick={handleDownloadInvoice} className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em] text-black hover:text-[#10b981] transition-colors group">
                                Download PDF <Download size={16} className="group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </div>
                    </div>
=======
                <div className="text-left">
                    <DemoNoticeBanner
                        title="Showcase Confirmation"
                        message="Ready to connect live bookings and payments? Contact us to deploy the full production platform."
                    />
>>>>>>> Stashed changes
                </div>

                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <Link
                        to="/packagecatalog"
                        className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#10b981] transition-colors"
                    >
                        Explore Packages <ArrowRight size={16} />
                    </Link>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-4 px-10 py-5 bg-white text-black border border-zinc-200 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-zinc-50 transition-colors"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;
