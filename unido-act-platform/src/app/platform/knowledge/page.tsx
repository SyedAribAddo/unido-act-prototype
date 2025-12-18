'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, FileText, Sparkles, ChevronRight, Search, Share2, ShieldCheck, Network } from 'lucide-react';

const MOCK_SOURCES = [
    { id: 1, title: 'UNIDO Coffee Report 2024', type: 'PDF', page: 12, trusted: true, institution: 'UNIDO' },
    { id: 2, title: 'Climate Adaptation Strategy', type: 'PDF', page: 45, trusted: true, institution: 'World Bank' },
    { id: 3, title: 'EUDR Compliance Guide', type: 'DOCX', page: 8, trusted: true, institution: 'European Commission' },
    { id: 4, title: 'East Africa Value Chain Analysis', type: 'PDF', page: 22, trusted: false, institution: 'Independent' },
];

const MOCK_ANSWER = `Based on the UNIDO ACT Programme documents, the strategy for climate resilience in East African coffee production focuses on three key areas:

1. **Agroforestry & Soil Management:** Promoting shade-grown coffee and cover crops to retain moisture and reduce temperature stress (Source 2).
2. **Resistant Varieties:** Introducing drought-tolerant coffee varieties developed in partnership with local research institutes (Source 4).
3. **Water Efficiency:** Implementing small-scale irrigation systems and efficient processing methods to reduce water usage by up to 40% (Source 1).

This approach aligns with the EUDR requirements by ensuring no new deforestation occurs for coffee expansion.`;

const SEMANTIC_TAGS = ['Climate Resilience', 'Agroforestry', 'Water Efficiency', 'EUDR', 'East Africa'];

export default function KnowledgePage() {
    const [query, setQuery] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const [isThinking, setIsThinking] = useState(false);
    const [streamedAnswer, setStreamedAnswer] = useState('');
    const [showSources, setShowSources] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setHasSearched(true);
        setIsThinking(true);
        setStreamedAnswer('');
        setShowSources(false);

        // Simulate AI processing
        setTimeout(() => {
            setIsThinking(false);
            setShowSources(true);
            streamAnswer();
        }, 1500);
    };

    const streamAnswer = () => {
        let i = 0;
        const interval = setInterval(() => {
            setStreamedAnswer(MOCK_ANSWER.substring(0, i));
            i++;
            if (i > MOCK_ANSWER.length) clearInterval(interval);
        }, 15);
    };

    return (
        <div className="flex h-[calc(100vh-2rem)] flex-col bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="border-b border-gray-100 px-6 py-4 flex justify-between items-center bg-gray-50/50">
                <div>
                    <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-unido-blue" />
                        AI Knowledge Assistant
                    </h2>
                    <p className="text-xs text-gray-500">Semantic Search across Institutional Memory</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm">
                    <ShieldCheck className="h-3 w-3 text-green-600" />
                    <span>Trusted Sources Only</span>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
                {!hasSearched ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                        <div className="mb-6 rounded-full bg-blue-50 p-6 ring-8 ring-blue-50/50">
                            <Network className="h-12 w-12 text-unido-blue" />
                        </div>
                        <h1 className="mb-2 text-2xl font-bold text-gray-900">
                            Institutional Intelligence System
                        </h1>
                        <p className="mb-8 max-w-md text-gray-500">
                            Query the ACT Programme's consolidated knowledge base. Access reports, policy papers, and research with semantic understanding.
                        </p>

                        <div className="grid w-full max-w-2xl grid-cols-1 gap-4 md:grid-cols-2">
                            {['What are the 5 pillars?', 'Explain EUDR compliance', 'Climate strategy for Uganda', 'Latest production stats'].map((q) => (
                                <button
                                    key={q}
                                    onClick={() => { setQuery(q); }}
                                    className="rounded-xl border border-gray-200 p-4 text-left text-sm text-gray-600 transition-colors hover:border-unido-blue hover:bg-blue-50/50"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="mx-auto max-w-4xl space-y-8">
                        {/* User Query */}
                        <div className="flex gap-4">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200">
                                <span className="text-xs font-bold text-gray-600">You</span>
                            </div>
                            <p className="pt-1 text-lg font-medium text-gray-900">{query}</p>
                        </div>

                        {/* AI Response Area */}
                        <div className="flex gap-4">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-unido-blue">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>

                            <div className="flex-1 space-y-6">
                                {/* Thinking State */}
                                {isThinking && (
                                    <div className="flex items-center gap-2 text-sm text-gray-500 animate-pulse">
                                        <Search className="h-4 w-4" />
                                        Analyzing semantic connections...
                                    </div>
                                )}

                                {/* Sources */}
                                {showSources && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Trusted Sources</h3>
                                        <div className="flex gap-3 overflow-x-auto pb-2">
                                            {MOCK_SOURCES.map((source) => (
                                                <div
                                                    key={source.id}
                                                    className="flex min-w-[220px] cursor-pointer flex-col gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 transition-colors hover:border-unido-blue hover:bg-white"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                                            <FileText className="h-3 w-3" />
                                                            {source.type}
                                                        </div>
                                                        {source.trusted && (
                                                            <ShieldCheck className="h-3 w-3 text-green-600" />
                                                        )}
                                                    </div>
                                                    <p className="line-clamp-2 text-sm font-medium text-gray-900">
                                                        {source.title}
                                                    </p>
                                                    <div className="mt-auto flex justify-between text-xs text-gray-400">
                                                        <span>{source.institution}</span>
                                                        <span>Pg {source.page}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Answer */}
                                {streamedAnswer && (
                                    <div>
                                        <div className="prose prose-blue max-w-none text-gray-800 mb-6">
                                            <p className="whitespace-pre-line leading-relaxed">
                                                {streamedAnswer}
                                            </p>
                                        </div>

                                        {/* Semantic Connections (Mocked) */}
                                        <div className="border-t border-gray-100 pt-4">
                                            <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                <Network className="h-3 w-3" />
                                                Semantic Connections
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {SEMANTIC_TAGS.map(tag => (
                                                    <span key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-unido-blue hover:bg-blue-100 cursor-pointer">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-100 bg-white p-4">
                <form onSubmit={handleSearch} className="mx-auto max-w-3xl relative">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ask a question to the institutional memory..."
                        className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-4 pl-6 pr-14 text-gray-900 shadow-sm focus:border-unido-blue focus:bg-white focus:outline-none focus:ring-1 focus:ring-unido-blue"
                    />
                    <button
                        type="submit"
                        disabled={!query.trim() || isThinking}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-unido-blue p-2 text-white transition-colors hover:bg-blue-600 disabled:opacity-50"
                    >
                        <Send className="h-5 w-5" />
                    </button>
                </form>
                <p className="mt-2 text-center text-xs text-gray-400">
                    AI generated response based on verified ACT Programme documents.
                </p>
            </div>
        </div>
    );
}
