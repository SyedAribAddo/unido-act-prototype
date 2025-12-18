'use client';

import { Users, UserPlus, MoreHorizontal, Shield } from 'lucide-react';

const users = [
    { id: 1, name: 'Alice Johnson', email: 'alice@partner.org', role: 'Partner', status: 'Active', lastActive: '2 mins ago' },
    { id: 2, name: 'Dr. M. Okello', email: 'm.okello@research.ug', role: 'Researcher', status: 'Active', lastActive: '1 hour ago' },
    { id: 3, name: 'Sarah Smith', email: 's.smith@unido.org', role: 'Staff', status: 'Active', lastActive: 'Just now' },
    { id: 4, name: 'John Doe', email: 'j.doe@coffee.ke', role: 'Partner', status: 'Pending', lastActive: 'Never' },
];

export default function UserManagementPage() {
    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                    <p className="text-gray-500">Manage access, roles, and permissions for the platform.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-unido-blue text-white rounded-lg text-sm font-medium hover:bg-blue-600">
                    <UserPlus className="h-4 w-4" />
                    Invite User
                </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 font-medium">
                        <tr>
                            <th className="px-6 py-3">User</th>
                            <th className="px-6 py-3">Role</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Last Active</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-50/50">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${user.role === 'Staff' ? 'bg-purple-50 text-purple-700' :
                                            user.role === 'Researcher' ? 'bg-blue-50 text-blue-700' :
                                                'bg-green-50 text-green-700'
                                        }`}>
                                        <Shield className="h-3 w-3" />
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${user.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
                                        }`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-500">{user.lastActive}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-1 text-gray-400 hover:text-gray-600">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
