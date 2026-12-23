import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { ShieldAlert, LogIn, Plane } from 'lucide-react';

const schema = yup.object({
    email: yup.string().email('Invalid email address').required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
}).required();

const AdminLogin = () => {
    const [serverError, setServerError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        setLoading(true);
        setServerError('');
        try {
            const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);

            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            if (err.code?.includes('auth/')) {
                setServerError('Invalid credentials or you are not an administrator.');
            } else {
                setServerError('Authentication failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-white p-6 animate-fade-in relative overflow-hidden">
            {/* Editorial Background Accents */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-zinc-50/50 skew-x-12 transform translate-x-1/2 pointer-events-none"></div>
            
            <div className="w-full max-w-xl transition-all duration-700 hover:scale-[1.01]">
                <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-zinc-100 relative z-10 overflow-hidden">
                    {/* Corner Decoration */}
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#10b981]/5 rounded-full blur-3xl"></div>
                    
                    <div className="relative space-y-12">
                        <div className="flex flex-col items-center text-center space-y-8">
                            <div className="w-20 h-20 rounded-[2.5rem] bg-black flex items-center justify-center shadow-2xl rotate-12 hover:rotate-0 transition-transform duration-500">
                                <Plane size={32} className="text-[#10b981] -rotate-45" />
                            </div>
                            <div className="space-y-4">
                                <h1 className="text-4xl md:text-5xl font-medium tracking-tighter text-black leading-none uppercase">
                                    Command <br />
                                    <span className="text-zinc-300">Central</span>
                                </h1>
                                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">
                                    Ceylon TravelMate Admin Protocol
                                </p>
                            </div>
                        </div>

                        {serverError && (
                            <div className="flex items-center gap-4 rounded-3xl bg-red-50/50 border border-red-100 p-6 text-[11px] font-bold uppercase tracking-widest text-red-600 animate-fade-up">
                                <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                                    <ShieldAlert size={18} />
                                </div>
                                {serverError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                            <div className="space-y-8">
                                <div className="group space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 px-2 group-focus-within:text-black transition-colors" htmlFor="email">
                                        Identity Reference
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="off"
                                        className="h-20 w-full rounded-[2rem] bg-zinc-50 border-none px-8 text-sm font-medium text-black focus:ring-2 focus:ring-[#10b981] focus:bg-white transition-all duration-500 shadow-inner"
                                        {...register('email')}
                                    />
                                    {errors.email && <p className="text-[9px] font-bold uppercase tracking-widest text-red-500 px-2">{errors.email.message}</p>}
                                </div>
                                <div className="group space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 px-2 group-focus-within:text-black transition-colors" htmlFor="password">
                                        Security Cipher
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        className="h-20 w-full rounded-[2rem] bg-zinc-50 border-none px-8 text-sm font-medium text-black focus:ring-2 focus:ring-[#10b981] focus:bg-white transition-all duration-500 shadow-inner"
                                        {...register('password')}
                                    />
                                    {errors.password && <p className="text-[9px] font-bold uppercase tracking-widest text-red-500 px-2">{errors.password.message}</p>}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="group h-20 w-full bg-[#10b981] rounded-full text-black text-[11px] font-bold tracking-[0.3em] uppercase transition-all hover:bg-black hover:text-white disabled:opacity-50 flex items-center justify-center gap-4 mt-12 overflow-hidden relative shadow-xl shadow-[#10b981]/20 hover:shadow-black/20"
                            >
                                <span className={loading ? 'opacity-0' : 'relative z-10'}>Verify & Access</span>
                                {!loading && <LogIn size={18} className="relative z-10 group-hover:translate-x-2 transition-transform duration-500" />}
                                {loading && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-black animate-ping"></div>
                                    </div>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
                
                <div className="mt-12 text-center text-[9px] font-bold uppercase tracking-[0.5em] text-zinc-300">
                    Proprietary Managed Environment &copy; {new Date().getFullYear()}
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
