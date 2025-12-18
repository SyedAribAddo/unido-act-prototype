'use client';

import Link from 'next/link';
import { Bell, User, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PortalHeader() {
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('act_user_role');
        router.push('/login');
    };

    return (
        <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white shadow-sm">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4">
                    <Link href="/platform" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-unido-blue text-white font-bold">
                            ACT
                        </div>
                        <span className="text-lg font-bold text-gray-900 hidden sm:block">Partner Portal</span>
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/platform/notifications" className="relative p-2 text-gray-400 hover:text-unido-blue hover:bg-gray-100 rounded-full transition-colors">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
                    </Link>

                    <div className="h-8 w-px bg-gray-200" />

                    <div className="flex items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-medium text-gray-900">Partner User</p>
                            <p className="text-xs text-gray-500">Coffee Board of Kenya</p>
                        </div>
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-unido-blue font-semibold">
                            CB
                        </div>
                        <button
                            onClick={handleLogout}
                            className="ml-2 rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                            title="Sign Out"
                        >
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
