'use client';

import { CheckCircle, XCircle, Clock, FileText, ExternalLink } from 'lucide-react';

const submissions = [
    { id: 1, title: 'Annual Coffee Production Report 2024', date: 'Dec 08, 2025', status: 'Pending', type: 'Report' },
    { id: 2, title: 'Soil Analysis Data - Region A', date: 'Dec 05, 2025', status: 'Approved', type: 'Data Set' },
    { id: 3, title: 'Draft Policy on Water Usage', date: 'Nov 28, 2025', status: 'Rejected', type: 'Policy Brief', feedback: 'Please add more citations.' },
    { id: 4, title: 'Yield Improvement Case Study', date: 'Nov 15, 2025', status: 'Approved', type: 'Case Study' },
];

export default function SubmissionsPage() {
    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">My Submissions</h1>
                <p className="text-gray-500">Track the status of your submitted documents.</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4">Document Name</th>
                            <th className="px-6 py-4">Type</th>
                            <th className="px-6 py-4">Date Submitted</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {submissions.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                                            <FileText className="h-4 w-4" />
                                        </div>
                                        <span className="font-medium text-gray-900">{item.title}</span>
                                    </div>
                                    {item.feedback && (
                                        <p className="text-xs text-red-500 mt-1 ml-11">Feedback: {item.feedback}</p>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-gray-600">{item.type}</td>
                                <td className="px-6 py-4 text-gray-600">{item.date}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${item.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-100' :
                                            item.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-100' :
                                                'bg-yellow-50 text-yellow-700 border-yellow-100'
                                        }`}>
                                        {item.status === 'Approved' && <CheckCircle className="h-3 w-3" />}
                                        {item.status === 'Rejected' && <XCircle className="h-3 w-3" />}
                                        {item.status === 'Pending' && <Clock className="h-3 w-3" />}
                                        {item.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-unido-blue hover:text-blue-700 font-medium text-xs flex items-center justify-end gap-1 ml-auto">
                                        View Details <ExternalLink className="h-3 w-3" />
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
