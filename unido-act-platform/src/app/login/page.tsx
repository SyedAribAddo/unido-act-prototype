'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, User, ArrowRight, Shield, Info } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [role, setRole] = useState('partner');
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate network delay
        setTimeout(() => {
            // Store role in localStorage for demo purposes
            if (typeof window !== 'undefined') {
                localStorage.setItem('act_user_role', role);
            }
            router.push('/platform');
        }, 1500);
    };

    const fillCredentials = (selectedRole: string) => {
        setRole(selectedRole);
        setEmail(`${selectedRole}@unido.org`);
        setPassword('password123');
    };

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-unido-dark/5 px-4 pt-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-gray-100 relative z-10"
            >
                {/* Header */}
                <div className="bg-unido-dark px-8 py-10 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                        <Shield className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">ACT Knowledge Platform</h1>
                    <p className="mt-2 text-sm text-blue-100">Institutional Intelligence System</p>
                </div>

                {/* Form */}
                <div className="p-8">
                    <div className="mb-6 rounded-lg bg-blue-50 p-4 text-xs text-blue-800">
                        <div className="mb-2 flex items-center gap-2 font-bold">
                            <Info className="h-4 w-4" />
                            <span>Demo Credentials</span>
                        </div>
                        <p className="mb-2">Click a role to auto-fill:</p>
                        <div className="flex gap-2">
                            {['partner', 'staff', 'researcher'].map((r) => (
                                <button
                                    key={r}
                                    onClick={() => fillCredentials(r)}
                                    className="rounded border border-blue-200 bg-white px-2 py-1 capitalize hover:bg-blue-100"
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">Email Address</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue"
                                        placeholder="name@organization.org"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="group flex w-full items-center justify-center gap-2 rounded-lg bg-unido-blue py-3 font-semibold text-white transition-all hover:bg-blue-600 disabled:opacity-70"
                        >
                            {loading ? (
                                'Authenticating...'
                            ) : (
                                <>
                                    Sign In <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="bg-gray-50 px-8 py-4 text-center text-xs text-gray-500">
                    Protected by UNIDO Secure Gateway &copy; 2025
                </div>
            </motion.div>
        </div>
    );
}
