'use client';

import { useState } from 'react';
import { Bell, Check, Trash2, Info, CheckCircle, AlertTriangle } from 'lucide-react';

const initialNotifications = [
    { id: 1, title: 'Document Approved', message: 'Your submission "Annual Coffee Production Report 2024" has been approved.', time: '2 hours ago', type: 'success', read: false },
    { id: 2, title: 'New Comment', message: 'Dr. Smith commented on your draft "Coffee Value Chain Analysis".', time: '5 hours ago', type: 'info', read: false },
    { id: 3, title: 'System Maintenance', message: 'The platform will be undergoing scheduled maintenance tonight at 02:00 UTC.', time: '1 day ago', type: 'warning', read: true },
    { id: 4, title: 'Welcome to ACT Platform', message: 'Get started by exploring the Knowledge Base or uploading your first finding.', time: '3 days ago', type: 'info', read: true },
];

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState(initialNotifications);

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const deleteNotification = (id: number) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Notifications</h1>
                    <p className="text-gray-500">Stay updated with the latest activity and alerts.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={markAllAsRead}
                        className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-unido-blue hover:bg-gray-50 rounded-lg transition-colors"
                    >
                        Mark all as read
                    </button>
                    <button
                        onClick={clearAll}
                        className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        Clear all
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <div
                            key={notification.id}
                            className={`p-5 rounded-xl border transition-all ${notification.read
                                    ? 'bg-white border-gray-200'
                                    : 'bg-blue-50/50 border-blue-100 shadow-sm'
                                }`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${notification.type === 'success' ? 'bg-green-100 text-green-600' :
                                        notification.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                                            'bg-blue-100 text-blue-600'
                                    }`}>
                                    {notification.type === 'success' && <CheckCircle className="h-5 w-5" />}
                                    {notification.type === 'warning' && <AlertTriangle className="h-5 w-5" />}
                                    {notification.type === 'info' && <Info className="h-5 w-5" />}
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className={`font-semibold ${notification.read ? 'text-gray-900' : 'text-unido-blue'}`}>
                                            {notification.title}
                                        </h3>
                                        <span className="text-xs text-gray-400">{notification.time}</span>
                                    </div>
                                    <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                                </div>

                                <div className="flex flex-col gap-2">
                                    {!notification.read && (
                                        <button
                                            onClick={() => markAsRead(notification.id)}
                                            className="p-2 text-gray-400 hover:text-unido-blue hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Mark as read"
                                        >
                                            <Check className="h-4 w-4" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteNotification(notification.id)}
                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-gray-900">No Notifications</h3>
                        <p className="text-gray-500">You're all caught up!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
