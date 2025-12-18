'use client';

import { FileEdit, MoreVertical, Plus, Calendar, Clock } from 'lucide-react';

const drafts = [
    { id: 1, title: 'Draft: Coffee Value Chain Analysis 2025', lastEdited: '2 hours ago', progress: 75 },
    { id: 2, title: 'Notes: Stakeholder Meeting - Kenya', lastEdited: '1 day ago', progress: 30 },
    { id: 3, title: 'Research: Climate Impact on Arabica', lastEdited: '3 days ago', progress: 10 },
];

export default function WorkspacePage() {
    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">My Workspace</h1>
                    <p className="text-gray-500">Manage your drafts and ongoing research projects.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-unido-blue text-white rounded-lg font-medium hover:bg-blue-700 shadow-sm">
                    <Plus className="h-4 w-4" />
                    New Draft
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {drafts.map((draft) => (
                    <div key={draft.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                        <div className="flex justify-between items-start mb-4">
                            <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center text-unido-blue group-hover:bg-unido-blue group-hover:text-white transition-colors">
                                <FileEdit className="h-5 w-5" />
                            </div>
                            <button className="text-gray-400 hover:text-gray-600">
                                <MoreVertical className="h-5 w-5" />
                            </button>
                        </div>

                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">{draft.title}</h3>

                        <div className="mb-4">
                            <div className="flex justify-between text-xs text-gray-500 mb-1">
                                <span>Progress</span>
                                <span>{draft.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-1.5">
                                <div
                                    className="bg-unido-blue h-1.5 rounded-full transition-all duration-500"
                                    style={{ width: `${draft.progress}%` }}
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-gray-400 border-t border-gray-100 pt-4">
                            <div className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" />
                                {draft.lastEdited}
                            </div>
                            <div className="flex items-center gap-1 ml-auto">
                                <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">Draft</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Create New Placeholder */}
                <button className="border-2 border-dashed border-gray-200 rounded-xl p-5 flex flex-col items-center justify-center text-gray-400 hover:border-unido-blue hover:text-unido-blue hover:bg-blue-50 transition-all min-h-[200px]">
                    <Plus className="h-10 w-10 mb-2" />
                    <span className="font-medium">Create New Document</span>
                </button>
            </div>
        </div>
    );
}
