'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileText, Users, Activity, Database, ShieldCheck, Cloud, BarChart3, Globe, Lock, UserPlus, Settings } from 'lucide-react';
import KnowledgeAssistant from '@/components/platform/KnowledgeAssistant';

export default function DashboardPage() {
    const [role, setRole] = useState('partner');

    useEffect(() => {
        const storedRole = localStorage.getItem('act_user_role');
        if (storedRole) setRole(storedRole);
    }, []);

    // --- PARTNER VIEW (Read-Only, Visual, Impact Focused) ---
    if (role === 'partner') {
        return (
            <div className="max-w-[1600px] mx-auto h-[calc(100vh-8rem)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                    {/* Left Column: Stats & Quick Links (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col gap-6 overflow-y-auto pr-2">
                        <div className="bg-gradient-to-r from-unido-dark to-unido-blue rounded-2xl p-8 text-white shadow-lg shrink-0">
                            <h1 className="text-3xl font-bold mb-2">Welcome, Partner</h1>
                            <p className="text-blue-100">
                                Access the latest impact reports, regional insights, and knowledge resources from the ACT Programme.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 shrink-0">
                            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="p-2 bg-green-50 rounded-lg text-green-600 w-fit mb-3"><Globe className="h-5 w-5" /></div>
                                <h3 className="font-semibold text-gray-900">Regional Data</h3>
                                <Link href="/platform/regions" className="text-xs font-medium text-unido-blue hover:underline flex items-center gap-1 mt-2">
                                    View Map <ArrowRight className="h-3 w-3" />
                                </Link>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="p-2 bg-purple-50 rounded-lg text-purple-600 w-fit mb-3"><BarChart3 className="h-5 w-5" /></div>
                                <h3 className="font-semibold text-gray-900">Impact Metrics</h3>
                                <span className="text-xs font-medium text-gray-400 flex items-center gap-1 mt-2">
                                    Coming Soon
                                </span>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex-1">
                            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Activity className="h-5 w-5 text-unido-blue" />
                                Latest Insights
                            </h2>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex gap-4 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                        <div className="h-12 w-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center shrink-0 group-hover:border-unido-blue transition-colors">
                                            <FileText className="h-6 w-6 text-gray-400 group-hover:text-unido-blue" />
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-bold text-unido-blue uppercase tracking-wider">Report</span>
                                            <h4 className="text-sm font-semibold text-gray-900 leading-tight mb-1">Annual Sustainability Review 2024</h4>
                                            <p className="text-[10px] text-gray-500">Published 2 days ago</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Knowledge Assistant (7 cols) */}
                    <div className="lg:col-span-7 h-full">
                        <KnowledgeAssistant />
                    </div>
                </div>
            </div>
        );
    }

    // --- RESEARCHER VIEW (Data Tools, Uploads, Technical) ---
    if (role === 'researcher') {
        return (
            <div className="p-6 max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Researcher Workspace</h1>
                        <p className="text-gray-500">Data analysis, document submission, and technical resources.</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-unido-blue text-white rounded-lg text-sm font-medium hover:bg-blue-600">
                        <Cloud className="h-4 w-4" /> Upload Findings
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="font-semibold text-gray-900 mb-4">Research Activity</h3>
                        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed border-gray-200 text-gray-400">
                            Activity Chart Placeholder
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <h3 className="font-semibold text-gray-900 mb-4">Quick Tools</h3>
                            <div className="space-y-2">
                                <button className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 hover:bg-blue-50 text-sm font-medium text-gray-700 hover:text-unido-blue transition-colors flex items-center justify-between group">
                                    <span>Data Explorer</span>
                                    <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                                <button className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 hover:bg-blue-50 text-sm font-medium text-gray-700 hover:text-unido-blue transition-colors flex items-center justify-between group">
                                    <span>Citation Generator</span>
                                    <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                                <button className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 hover:bg-blue-50 text-sm font-medium text-gray-700 hover:text-unido-blue transition-colors flex items-center justify-between group">
                                    <span>Submit Peer Review</span>
                                    <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // --- STAFF VIEW (Management, System Health, Admin) ---
    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">System Administration</h1>
                    <p className="text-sm text-gray-500">Overview of platform health, users, and content synchronization.</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700 border border-green-100">
                    <Activity className="h-4 w-4" />
                    All Systems Operational
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-4 mb-8">
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-unido-blue">
                        <Users className="h-5 w-5" />
                    </div>
                    <p className="text-sm text-gray-500">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900">142</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                        <Database className="h-5 w-5" />
                    </div>
                    <p className="text-sm text-gray-500">Documents</p>
                    <p className="text-2xl font-bold text-gray-900">1,248</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                        <ShieldCheck className="h-5 w-5" />
                    </div>
                    <p className="text-sm text-gray-500">Pending Approvals</p>
                    <p className="text-2xl font-bold text-gray-900">5</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                        <Settings className="h-5 w-5" />
                    </div>
                    <p className="text-sm text-gray-500">System Version</p>
                    <p className="text-2xl font-bold text-gray-900">v2.1.0</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Management Tools</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/platform/users" className="p-4 rounded-xl border border-gray-100 hover:border-unido-blue hover:bg-blue-50 transition-all group text-center">
                            <Users className="h-8 w-8 text-gray-400 group-hover:text-unido-blue mx-auto mb-2" />
                            <span className="block font-medium text-gray-900">User Management</span>
                        </Link>
                        <button className="p-4 rounded-xl border border-gray-100 hover:border-unido-blue hover:bg-blue-50 transition-all group text-center">
                            <Database className="h-8 w-8 text-gray-400 group-hover:text-unido-blue mx-auto mb-2" />
                            <span className="block font-medium text-gray-900">Content Indexing</span>
                        </button>
                        <button className="p-4 rounded-xl border border-gray-100 hover:border-unido-blue hover:bg-blue-50 transition-all group text-center">
                            <Lock className="h-8 w-8 text-gray-400 group-hover:text-unido-blue mx-auto mb-2" />
                            <span className="block font-medium text-gray-900">Access Logs</span>
                        </button>
                        <button className="p-4 rounded-xl border border-gray-100 hover:border-unido-blue hover:bg-blue-50 transition-all group text-center">
                            <Cloud className="h-8 w-8 text-gray-400 group-hover:text-unido-blue mx-auto mb-2" />
                            <span className="block font-medium text-gray-900">SharePoint Sync</span>
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Recent System Activity</h2>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <div className="h-2 w-2 mt-2 rounded-full bg-green-500" />
                            <div>
                                <p className="text-sm font-medium text-gray-900">Backup Completed Successfully</p>
                                <p className="text-xs text-gray-500">10 mins ago • Automated</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="h-2 w-2 mt-2 rounded-full bg-blue-500" />
                            <div>
                                <p className="text-sm font-medium text-gray-900">New Partner Registered: Coffee Board of Kenya</p>
                                <p className="text-xs text-gray-500">1 hour ago • User Mgmt</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="h-2 w-2 mt-2 rounded-full bg-orange-500" />
                            <div>
                                <p className="text-sm font-medium text-gray-900">Failed Login Attempt (IP: 192.168.x.x)</p>
                                <p className="text-xs text-gray-500">3 hours ago • Security</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
