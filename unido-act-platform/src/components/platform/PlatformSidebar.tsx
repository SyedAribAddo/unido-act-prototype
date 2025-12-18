'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { LayoutDashboard, Map, Database, Bookmark, Users, Settings, LogOut, ArrowRight, UploadCloud, FileEdit, ClipboardList, CheckCircle, ShieldAlert, ScanSearch } from 'lucide-react';

const navItems = [
    { name: 'Dashboard', href: '/platform', icon: LayoutDashboard, roles: ['partner', 'researcher', 'staff'] },
    { name: 'Regional Data', href: '/platform/regions', icon: Map, roles: ['partner', 'researcher', 'staff'] },
    { name: 'Knowledge Base', href: '/platform/knowledge-base', icon: Database, roles: ['partner', 'researcher', 'staff'] },
    { name: 'My Bookmarks', href: '/platform/bookmarks', icon: Bookmark, roles: ['partner', 'researcher', 'staff'] },
    // Researcher Specific
    { name: 'Upload Findings', href: '/platform/upload', icon: UploadCloud, roles: ['researcher'] },
    { name: 'Workspace', href: '/platform/workspace', icon: FileEdit, roles: ['researcher'] },
    { name: 'My Submissions', href: '/platform/submissions', icon: ClipboardList, roles: ['researcher'] },
    // Staff Specific
    { name: 'Review Center', href: '/platform/review', icon: CheckCircle, roles: ['staff'] },
    { name: 'Access Logs', href: '/platform/access-logs', icon: ShieldAlert, roles: ['staff'] },
    { name: 'Content Indexing', href: '/platform/content-indexing', icon: ScanSearch, roles: ['staff'] },
    { name: 'User Management', href: '/platform/users', icon: Users, roles: ['staff'] },
    { name: 'Settings', href: '/platform/settings', icon: Settings, roles: ['partner', 'researcher', 'staff'] },
];

export default function PlatformSidebar() {
    const pathname = usePathname();
    const [role, setRole] = useState<string | null>(null);

    useEffect(() => {
        // Ensure we access localStorage only on the client
        const storedRole = localStorage.getItem('act_user_role');
        setRole(storedRole || 'partner');
    }, []);

    // Filter nav items based on role
    const filteredNavItems = navItems.filter(item => {
        if (!role) return false;
        return item.roles.includes(role);
    });

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-72 border-r border-gray-200 bg-white transition-transform">
            <div className="flex h-full flex-col px-4 py-6">
                <div className="mb-10 flex items-center pl-2">
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-unido-dark">
                            ACT Platform
                        </span>
                        <span className="text-xs font-medium text-unido-blue">
                            Knowledge & Intelligence
                        </span>
                    </div>
                </div>

                <ul className="space-y-2 font-medium">
                    {filteredNavItems.map((item) => {
                        const isActive = pathname === item.href || (item.href !== '/platform' && pathname.startsWith(item.href));
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center rounded-lg p-3 group transition-colors ${isActive
                                        ? 'bg-unido-blue text-white'
                                        : 'text-gray-700 hover:bg-gray-50 hover:text-unido-blue'
                                        }`}
                                >
                                    <item.icon
                                        className={`h-5 w-5 transition duration-75 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-unido-blue'
                                            }`}
                                    />
                                    <span className="ml-3">{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-auto border-t border-gray-200 pt-6">
                    <div className="mb-6 px-2">
                        <div className="rounded-lg bg-green-50 p-4 text-xs text-green-800 border border-green-100">
                            <div className="mb-2 font-bold flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                System Online
                            </div>
                            SharePoint Sync Active
                        </div>
                    </div>

                    <Link
                        href="/"
                        className="flex items-center rounded-lg p-3 text-gray-700 hover:bg-blue-50 hover:text-unido-blue group mb-2 transition-colors"
                    >
                        <ArrowRight className="h-5 w-5 text-gray-400 transition duration-75 group-hover:text-unido-blue rotate-180" />
                        <span className="ml-3">Back to Home</span>
                    </Link>

                    <Link
                        href="/login"
                        className="flex items-center rounded-lg p-3 text-gray-700 hover:bg-red-50 hover:text-red-600 group transition-colors"
                    >
                        <LogOut className="h-5 w-5 text-gray-400 transition duration-75 group-hover:text-red-600" />
                        <span className="ml-3">Sign Out</span>
                    </Link>
                </div>
            </div>
        </aside>
    );
}
