'use client';

import { useState } from 'react';
import { ShieldAlert, Search, Filter, Download, AlertTriangle, CheckCircle, User } from 'lucide-react';

const logs = [
    { id: 1, user: 'Dr. Sarah Smith', action: 'Uploaded Document', resource: 'Annual Coffee Report 2024', ip: '192.168.1.45', time: '10 mins ago', status: 'Success' },
    { id: 2, user: 'John Doe', action: 'Login Attempt', resource: 'Platform Portal', ip: '45.23.12.99', time: '25 mins ago', status: 'Failed' },
    { id: 3, user: 'Admin User', action: 'Approved Submission', resource: 'Yield Improvement Case Study', ip: '10.0.0.1', time: '1 hour ago', status: 'Success' },
    { id: 4, user: 'Regional Office', action: 'Exported Data', resource: 'Q4 Impact Metrics', ip: '172.16.0.23', time: '2 hours ago', status: 'Success' },
    { id: 5, user: 'Unknown', action: 'API Access', resource: '/api/v1/farmers', ip: '88.12.43.11', time: '3 hours ago', status: 'Blocked' },
];

export default function AccessLogsPage() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Logs & Security</h1>
                    <p className="text-gray-500">Monitor system activity, user actions, and security events.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                    <Download className="h-4 w-4" />
                    Export Logs
                </button>
            </div>

            {/* Filters */}
            <div className="mb-6 flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by user, IP, or action..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 pl-10 pr-4 py-2.5 text-sm focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                    <Filter className="h-4 w-4" />
                    Filter
                </button>
            </div>

            {/* Logs Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">Action</th>
                            <th className="px-6 py-4">Resource</th>
                            <th className="px-6 py-4">IP Address</th>
                            <th className="px-6 py-4">Time</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {logs.map((log) => (
                            <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-2">
                                    <User className="h-3.5 w-3.5 text-gray-400" />
                                    {log.user}
                                </td>
                                <td className="px-6 py-4 text-gray-600">{log.action}</td>
                                <td className="px-6 py-4 text-gray-500 font-mono text-xs">{log.resource}</td>
                                <td className="px-6 py-4 text-gray-500 font-mono text-xs">{log.ip}</td>
                                <td className="px-6 py-4 text-gray-500">{log.time}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${log.status === 'Success' ? 'bg-green-50 text-green-700 border-green-100' :
                                            log.status === 'Failed' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                                                'bg-red-50 text-red-700 border-red-100'
                                        }`}>
                                        {log.status === 'Success' && <CheckCircle className="h-3 w-3" />}
                                        {log.status === 'Failed' && <AlertTriangle className="h-3 w-3" />}
                                        {log.status === 'Blocked' && <ShieldAlert className="h-3 w-3" />}
                                        {log.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
