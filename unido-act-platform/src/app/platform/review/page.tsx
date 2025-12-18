'use client';

import { useState } from 'react';
import { Check, X, Eye, FileText, User, Calendar, Clock } from 'lucide-react';

const pendingReviews = [
    { id: 1, title: 'Annual Coffee Production Report 2024', author: 'Dr. Sarah Smith (Researcher)', date: 'Dec 08, 2025', type: 'Report' },
    { id: 2, title: 'Pest Control Efficacy Study', author: 'John Doe (Partner)', date: 'Dec 09, 2025', type: 'Case Study' },
    { id: 3, title: 'Q4 Regional Impact Metrics', author: 'Regional Office', date: 'Dec 09, 2025', type: 'Data Set' },
];

export default function ReviewPage() {
    const [reviews, setReviews] = useState(pendingReviews);

    const handleAction = (id: number, action: 'approve' | 'reject') => {
        setReviews(reviews.filter(r => r.id !== id));
        // In real app, send API request
        alert(`Document ${action}d successfully.`);
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Review Center</h1>
                    <p className="text-gray-500">Review and approve submissions from partners and researchers.</p>
                </div>
                <div className="px-4 py-2 bg-blue-50 text-unido-blue rounded-lg text-sm font-medium border border-blue-100">
                    {reviews.length} Pending Reviews
                </div>
            </div>

            <div className="grid gap-4">
                {reviews.length > 0 ? (
                    reviews.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center gap-6">
                            <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 shrink-0">
                                <FileText className="h-6 w-6" />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider border border-blue-100">
                                        {item.type}
                                    </span>
                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                        <Clock className="h-3 w-3" /> {item.date}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <User className="h-3.5 w-3.5" />
                                    {item.author}
                                </div>
                            </div>

                            <div className="flex items-center gap-3 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                                <button className="p-2 text-gray-500 hover:text-unido-blue hover:bg-gray-100 rounded-lg transition-colors" title="Preview">
                                    <Eye className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => handleAction(item.id, 'reject')}
                                    className="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                                >
                                    <X className="h-4 w-4" /> Reject
                                </button>
                                <button
                                    onClick={() => handleAction(item.id, 'approve')}
                                    className="px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm"
                                >
                                    <Check className="h-4 w-4" /> Approve
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-gray-900">All Caught Up!</h3>
                        <p className="text-gray-500">There are no pending submissions to review.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
