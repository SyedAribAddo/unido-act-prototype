'use client';

import { useState } from 'react';
import { ScanSearch, RefreshCw, Database, FileText, CheckCircle, AlertCircle, Play } from 'lucide-react';

const indexStats = [
    { name: 'Total Documents', value: '1,245', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Indexed Chunks', value: '45,200', icon: Database, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Last Sync', value: '10 mins ago', icon: RefreshCw, color: 'text-green-600', bg: 'bg-green-50' },
];

const indexSources = [
    { id: 1, name: 'SharePoint - Policy Documents', status: 'Synced', items: 450, lastRun: '10 mins ago' },
    { id: 2, name: 'SharePoint - Research Reports', status: 'Synced', items: 320, lastRun: '12 mins ago' },
    { id: 3, name: 'Partner Uploads', status: 'Indexing...', items: 15, lastRun: 'Running now' },
    { id: 4, name: 'External News Feeds', status: 'Error', items: 0, lastRun: 'Failed 1 hour ago', error: 'Connection timeout' },
];

export default function ContentIndexingPage() {
    const [isReindexing, setIsReindexing] = useState(false);

    const handleReindex = () => {
        setIsReindexing(true);
        setTimeout(() => setIsReindexing(false), 3000);
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Content Indexing</h1>
                    <p className="text-gray-500">Manage the knowledge base index and document synchronization.</p>
                </div>
                <button
                    onClick={handleReindex}
                    disabled={isReindexing}
                    className="flex items-center gap-2 px-4 py-2.5 bg-unido-blue text-white rounded-lg font-medium hover:bg-blue-700 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    <RefreshCw className={`h-4 w-4 ${isReindexing ? 'animate-spin' : ''}`} />
                    {isReindexing ? 'Indexing...' : 'Re-index All'}
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {indexStats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
                        <div className={`h-12 w-12 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center`}>
                            <stat.icon className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Index Sources */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <ScanSearch className="h-5 w-5 text-gray-500" />
                        Index Sources
                    </h3>
                </div>
                <div className="divide-y divide-gray-100">
                    {indexSources.map((source) => (
                        <div key={source.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={`h-2 w-2 rounded-full ${source.status === 'Synced' ? 'bg-green-500' :
                                        source.status === 'Error' ? 'bg-red-500' :
                                            'bg-blue-500 animate-pulse'
                                    }`} />
                                <div>
                                    <h4 className="font-medium text-gray-900">{source.name}</h4>
                                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                                        <span>{source.items} items</span>
                                        <span>•</span>
                                        <span>{source.lastRun}</span>
                                        {source.error && (
                                            <span className="text-red-500 flex items-center gap-1">
                                                <AlertCircle className="h-3 w-3" /> {source.error}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {source.status === 'Error' ? (
                                    <button className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-sm font-medium flex items-center gap-2">
                                        <RefreshCw className="h-4 w-4" /> Retry
                                    </button>
                                ) : (
                                    <button className="p-2 text-gray-400 hover:text-unido-blue hover:bg-gray-100 rounded-lg transition-colors">
                                        <Play className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
