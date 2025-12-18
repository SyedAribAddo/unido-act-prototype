'use client';

import { FileText, Bookmark, Download, ExternalLink, Trash2 } from 'lucide-react';

const myBookmarks = [
    { id: 1, name: 'UNIDO Coffee Report 2024', source: 'Knowledge Base', date: 'Saved 2 hours ago', type: 'PDF' },
    { id: 2, name: 'Climate Adaptation Strategy - East Africa', source: 'Knowledge Base', date: 'Saved yesterday', type: 'PDF' },
    { id: 3, name: 'EUDR Compliance Guide', source: 'Knowledge Base', date: 'Saved Dec 02, 2025', type: 'DOCX' },
];

export default function MyBookmarksPage() {
    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">My Bookmarks</h1>
                    <p className="text-gray-500">Access your saved documents and reports from the Knowledge Base.</p>
                </div>
                <div className="flex gap-3">
                    {/* Upload button removed as per requirements */}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {myBookmarks.map((doc) => (
                    <div key={doc.id} className="group relative bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="absolute top-4 right-4">
                            <Bookmark className="h-5 w-5 text-unido-blue fill-current" />
                        </div>
                        <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-unido-blue mb-4">
                            <FileText className="h-6 w-6" />
                        </div>
                        <h3 className="font-semibold text-gray-900 truncate mb-1" title={doc.name}>{doc.name}</h3>
                        <p className="text-xs text-gray-500 mb-4">{doc.date} • {doc.type}</p>

                        <div className="flex gap-2 mt-auto pt-4 border-t border-gray-50">
                            <button className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 rounded transition-colors">
                                <Download className="h-3 w-3" /> Download
                            </button>
                            <button className="flex items-center justify-center p-2 text-red-400 hover:bg-red-50 rounded transition-colors" title="Remove Bookmark">
                                <Trash2 className="h-3 w-3" />
                            </button>
                        </div>
                    </div>
                ))}

                {/* Empty State Placeholder if needed */}
                {myBookmarks.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-gray-200 rounded-xl">
                        <Bookmark className="h-12 w-12 text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No bookmarks yet</h3>
                        <p className="text-gray-500">Browse the Knowledge Base to save important documents here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
