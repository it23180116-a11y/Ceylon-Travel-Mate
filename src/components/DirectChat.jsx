import React, { useState, useEffect, useRef } from 'react';
import { X, Send, User } from 'lucide-react';
import { getDemoMessages, saveDemoMessage, markDemoChatRead } from '../data/demoData';

const DirectChat = ({ bookingId, senderId, senderName, recipientName, onClose, userRole }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(true);
    const messagesEndRef = useRef(null);

    const loadMessages = () => {
        const stored = getDemoMessages(bookingId);
        setMessages(stored);
        if (stored.length > 0) {
            const lastMsg = stored[stored.length - 1];
            if (lastMsg.senderId !== senderId) {
                markDemoChatRead(bookingId, userRole);
            }
        }
        setLoading(false);
    };

    useEffect(() => {
        loadMessages();
        markDemoChatRead(bookingId, userRole);
        const interval = setInterval(loadMessages, 3000);
        return () => clearInterval(interval);
    }, [bookingId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages.length]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const updated = saveDemoMessage(bookingId, {
            bookingId,
            senderId,
            senderName,
            text: input.trim(),
        });
        setMessages(updated);
        setInput('');
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white w-full max-w-lg h-[85vh] sm:h-[600px] max-h-[650px] rounded-[1.75rem] sm:rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-zinc-100 animate-scale-in">
                {/* Header */}
                <div className="p-4 sm:p-6 border-b border-zinc-50 flex items-center justify-between bg-zinc-50/50">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#10b981]/10 flex items-center justify-center text-[#10b981]">
                            <User size={20} />
                        </div>
                        <div>
                            <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">Expedition Channel</h3>
                            <p className="text-lg font-medium tracking-tight text-black">{recipientName}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                        <X size={24} className="text-zinc-400" />
                    </button>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-white">
                    {loading && messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full gap-4">
                            <div className="w-8 h-8 border-2 border-[#10b981] border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">Syncing Messages...</p>
                        </div>
                    ) : messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center px-10">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-50 flex items-center justify-center text-zinc-200 mb-6">
                                <Send size={32} />
                            </div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-900">Direct Line Established</p>
                            <p className="text-xs text-zinc-400 leading-relaxed mt-2 font-light">Send a message to coordinate your island adventure.</p>
                        </div>
                    ) : (
                        messages.map((msg, idx) => (
                            <div key={idx} className={`flex flex-col ${msg.senderId === senderId ? 'items-end' : 'items-start'}`}>
                                <div
                                    className={`max-w-[85%] p-5 rounded-3xl text-sm leading-relaxed ${
                                        msg.senderId === senderId
                                            ? 'bg-black text-white rounded-br-none shadow-lg shadow-black/10'
                                            : 'bg-zinc-50 text-black rounded-bl-none border border-zinc-100'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                                <span
                                    className={`text-[8px] font-bold uppercase tracking-widest text-zinc-300 mt-2 ${
                                        msg.senderId === senderId ? 'mr-1' : 'ml-1'
                                    }`}
                                >
                                    {msg.senderId === senderId ? 'Sent' : msg.senderName} •{' '}
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="p-4 sm:p-6 pt-2">
                    <div className="relative flex items-center group">
                        <input
                            type="text"
                            className="w-full pl-5 pr-14 py-4 sm:py-5 bg-zinc-50 border border-zinc-100 rounded-2xl sm:rounded-3xl text-sm focus:outline-none focus:border-[#10b981] focus:bg-white focus:shadow-xl focus:shadow-[#10b981]/5 transition-all duration-300"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="absolute right-2 p-3 sm:p-4 bg-[#10b981] text-white rounded-xl sm:rounded-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100 shadow-lg shadow-[#10b981]/20"
                            disabled={!input.trim()}
                        >
                            <Send size={18} />
                        </button>
                    </div>
                    <p className="text-[8px] text-zinc-300 font-bold uppercase tracking-[0.3em] text-center mt-4">Security Encrypted Channel</p>
                </form>
            </div>
        </div>
    );
};

export default DirectChat;
