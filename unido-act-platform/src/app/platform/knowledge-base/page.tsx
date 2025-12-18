'use client';

import { FileText, Clock, Download, Search, Filter, Database, Bookmark } from 'lucide-react';
import { useState } from 'react';

const documents = [
    { id: 1, title: 'UNIDO Coffee Report 2024', type: 'PDF', date: 'Dec 01, 2025', size: '2.4 MB', author: 'UNIDO Research Team' },
    { id: 2, title: 'Climate Adaptation Strategy - East Africa', type: 'PDF', date: 'Nov 20, 2025', size: '4.1 MB', author: 'World Bank / ACT' },
    { id: 3, title: 'EUDR Compliance Technical Guide', type: 'DOCX', date: 'Nov 15, 2025', size: '1.2 MB', author: 'Legal Dept' },
    { id: 4, title: 'Kenya Value Chain Analysis', type: 'PDF', date: 'Oct 30, 2025', size: '3.5 MB', author: 'Kenya Coffee Directorate' },
    { id: 5, title: 'Gender Inclusion Survey Results', type: 'XLSX', date: 'Oct 12, 2025', size: '850 KB', author: 'Social Pillar Lead' },
];

export default function KnowledgeBasePage() {
    const [bookmarked, setBookmarked] = useState<number[]>([]);

    const toggleBookmark = (id: number) => {
        setBookmarked(prev =>
            prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
        );
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-8 flex items-start justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Knowledge Base</h1>
                    <p className="text-gray-500">Centralized archive of all programme documents, reports, and policy papers.</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                    <Database className="h-3 w-3" />
                    Synced with SharePoint
                </div>
            </div>

            {/* Search & Filter */}
            <div className="mb-6 flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search documents..."
                        className="w-full rounded-lg border border-gray-200 pl-10 pr-4 py-2.5 text-sm focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                    <Filter className="h-4 w-4" />
                    Filters
                </button>
            </div>

            {/* Document List */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium">
                            <tr>
                                <th className="px-6 py-3">Document Name</th>
                                <th className="px-6 py-3">Type</th>
                                <th className="px-6 py-3">Author</th>
                                <th className="px-6 py-3">Date Modified</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {documents.map((doc) => (
                                <tr key={doc.id} className="hover:bg-gray-50/50 group transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center text-unido-blue">
                                                <FileText className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{doc.title}</p>
                                                <p className="text-xs text-gray-400">{doc.size}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`uppercase text-xs font-bold px-2.5 py-1 rounded border ${doc.type === 'PDF' ? 'bg-red-50 text-red-600 border-red-100' :
                                                doc.type === 'DOCX' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                    'bg-green-50 text-green-600 border-green-100'
                                            }`}>
                                            {doc.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{doc.author}</td>
                                    <td className="px-6 py-4 text-gray-600 flex items-center gap-2">
                                        <Clock className="h-3 w-3 text-gray-400" />
                                        {doc.date}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => toggleBookmark(doc.id)}
                                                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors text-xs font-medium ${bookmarked.includes(doc.id)
                                                    ? 'text-unido-blue bg-blue-50 border border-blue-100'
                                                    : 'text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200'
                                                    }`}
                                                title={bookmarked.includes(doc.id) ? "Remove Bookmark" : "Bookmark"}
                                            >
                                                <Bookmark className={`h-3.5 w-3.5 ${bookmarked.includes(doc.id) ? 'fill-current' : ''}`} />
                                                {bookmarked.includes(doc.id) ? 'Saved' : 'Save'}
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-unido-blue hover:bg-blue-50 rounded-lg transition-colors" title="Download">
                                                <Download className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
