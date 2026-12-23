import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Mail, Lock, ArrowRight, Sparkles, User, Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const schema = yup.object({
    email: yup.string().email('Invalid email address').required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
}).required();

const Login = () => {
    const [serverError, setServerError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login, loginAsDemo } = useAuth();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        setLoading(true);
        setServerError('');
        try {
            const loggedUser = await login(data.email, data.password);
            navigate(loggedUser.role === 'guide' ? '/guide-dashboard' : '/user-dashboard');
        } catch (err) {
            console.error(err);
            setServerError(err.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    const handleDemoLogin = (role) => {
        setServerError('');
        loginAsDemo(role);
        navigate(role === 'guide' ? '/guide-dashboard' : '/user-dashboard');
    };

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-zinc-800 selection:text-white pt-28 md:pt-32 pb-16 md:pb-20 flex items-center justify-center px-4 sm:px-6">
            <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">

                {/* --- Left Branding --- */}
                <div className="animate-fade-up">
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-50 border border-zinc-100 text-[10px] font-bold uppercase tracking-widest text-[#10b981] mb-6 md:mb-8">
                        <Sparkles size={12} /> Authentication
                    </div>
                    <h1 className="text-4xl sm:text-6xl md:text-8xl font-medium tracking-tighter leading-none mb-6 md:mb-10 text-black">
                        Welcome <br />
                        <span className="italic underline decoration-zinc-100 underline-offset-8">Back</span>
                    </h1>
                    <p className="text-zinc-500 text-lg sm:text-xl font-light leading-relaxed max-w-sm italic">
                        "The best journeys are those that bring you back to where you belong."
                    </p>
                </div>

                {/* --- Right Form (Matching Contact Us Style) --- */}
                <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="bg-zinc-50/50 p-6 sm:p-10 md:p-16 rounded-[2rem] sm:rounded-[4rem] border border-zinc-100 shadow-2xl shadow-black/5 space-y-6 sm:space-y-8"
                    >
                        <h2 className="text-3xl font-medium tracking-tight mb-4">Secure Sign In</h2>

                        {serverError && (
                            <div className="p-4 rounded-2xl bg-red-50 text-red-600 text-sm font-medium border border-red-100 italic">
                                {serverError}
                            </div>
                        )}

                        <div className="space-y-4">
                            <label className="text-[10px] font-bold uppercase tracking-widest ml-4 text-zinc-400">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-300 pointer-events-none" size={18} />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-white border-none rounded-2xl py-5 pl-16 pr-8 text-black placeholder:text-zinc-400 focus:ring-2 focus:ring-[#10b981]/10 transition-all font-light"
                                    {...register('email')}
                                />
                            </div>
                            {errors.email && <p className="text-[10px] text-red-500 ml-4 font-bold uppercase tracking-widest">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-bold uppercase tracking-widest ml-4 text-zinc-400">Security Key</label>
                            <div className="relative">
                                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-300 pointer-events-none" size={18} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-white border-none rounded-2xl py-5 pl-16 pr-8 text-black placeholder:text-zinc-400 focus:ring-2 focus:ring-[#10b981]/10 transition-all font-light"
                                    {...register('password')}
                                />
                            </div>
                            {errors.password && <p className="text-[10px] text-red-500 ml-4 font-bold uppercase tracking-widest">{errors.password.message}</p>}
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#10b981] hover:bg-[#0d9488] text-white font-bold py-6 rounded-3xl flex items-center justify-center gap-4 transition-all duration-500 shadow-xl shadow-[#10b981]/10 group disabled:opacity-50"
                            >
                                {loading ? 'Authenticating...' : 'Enter Sanctuary'}
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        {/* --- One-Click Demo Access --- */}
                        <div className="pt-6 border-t border-zinc-100 space-y-4">
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400 text-center">
                                Instant Demo Access
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => handleDemoLogin('traveler')}
                                    className="w-full py-4 px-5 bg-black text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#10b981] transition-all flex items-center justify-center gap-2"
                                >
                                    <User size={14} /> Demo Traveler
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDemoLogin('guide')}
                                    className="w-full py-4 px-5 bg-white text-black border border-zinc-200 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:border-[#10b981] hover:text-[#10b981] transition-all flex items-center justify-center gap-2"
                                >
                                    <Compass size={14} /> Demo Guide
                                </button>
                            </div>
                        </div>

                        <div className="text-center pt-6 border-t border-zinc-100">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                New Explorer?{" "}
                                <Link to="/register" className="text-black hover:text-[#10b981] transition-colors">
                                    Initialize Account
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Login;
