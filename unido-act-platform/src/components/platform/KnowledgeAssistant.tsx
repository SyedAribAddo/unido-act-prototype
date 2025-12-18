'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Bookmark, Share2, Copy, ThumbsUp, ThumbsDown, ArrowRight, Search, Maximize2, FileText } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
    "What is the expected production of coffee in Uganda for 2025?",
    "Is there any report on climatic risks on coffee production for year 2025-26?",
    "How can I mitigate climate related risks for coffee crop?",
    "What are the latest methods to increase coffee production and protect from pests?"
];

const MOCK_ANSWERS: Record<string, string> = {
    default: "I can help you analyze reports, forecast trends, and find specific data points within the UNIDO ACT knowledge base. Try asking about production stats or climate risks.",
    "production": `Based on the latest **Uganda Coffee Development Authority (UCDA)** projections and UNIDO field data:

**Expected Production 2025:**
The total coffee production in Uganda is projected to reach **9.2 million 60kg bags** in 2025, representing a **12% increase** year-on-year.

**Key Drivers:**
*   **Maturation of new plantings:** 15 million seedlings distributed in 2021 are entering peak production.
*   **Improved agronomy:** Adoption of stumping and fertilizer application in the Central and Western regions.

**Breakdown by Type:**
*   **Robusta:** 7.5 million bags (81%)
*   **Arabica:** 1.7 million bags (19%)`,
    "climatic": `Yes, the **2025-2026 East Africa Climate Outlook** report identifies several key risks:

**Primary Risks:**
1.  **La Niña Effect:** Predicted below-average rainfall for the Horn of Africa during the March-May 2025 season, potentially affecting flowering in Ethiopia and Kenya.
2.  **Temperature Rise:** Average temperatures in coffee-growing zones are expected to be **1.2°C higher** than the 10-year average.

**Impact Assessment:**
*   **High Risk:** Low-altitude Arabica farms (<1,200m) face increased heat stress.
*   **Moderate Risk:** Increased prevalence of Coffee Berry Borer due to warmer conditions.`,
    "mitigate": `To mitigate climate-related risks for the upcoming season, the **ACT Resilience Framework** recommends:

**Immediate Actions:**
*   **Mulching:** Apply 5-10cm of organic mulch to retain soil moisture and reduce root temperature.
*   **Shade Management:** Plant fast-growing temporary shade trees (e.g., *Sesbania sesban*) to protect bushes from direct sun scorch.

**Long-term Strategies:**
*   **Irrigation:** Invest in small-scale drip irrigation systems, which have shown to increase survival rates by **40%** during droughts.
*   **Diversification:** Intercrop with bananas or fruit trees to create a microclimate and provide supplementary income.`,
    "methods": `**Latest Methods for Yield & Pest Management:**

**1. Regenerative Pruning (Stumping):**
Cyclic stumping of old trees (>20 years) can increase yields by **300%** within 2 years. The ACT Programme offers grants for stumping labor.

**2. Integrated Pest Management (IPM) for Pests:**
*   **Coffee Berry Borer:** Use ethanol-baited traps (15 per hectare) and ensure thorough harvesting (gleaning) to remove breeding grounds.
*   **Stem Borer:** Apply neem-based bio-pesticides and maintain proper shade levels (40-50%) to discourage infestation.

**3. Bio-stimulants:**
Recent trials in Rwanda show that applying amino-acid based bio-stimulants during flowering increases fruit set by **15%**.`
};

export default function KnowledgeAssistant({ isFullScreen = false }: { isFullScreen?: boolean }) {
    const [query, setQuery] = useState('');
    const [answer, setAnswer] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [bookmarked, setBookmarked] = useState(false);
    const router = useRouter();

    const handleSearch = (e: React.FormEvent | string) => {
        if (typeof e !== 'string') e.preventDefault();
        const q = typeof e === 'string' ? e : query;
        if (!q.trim()) return;

        setQuery(q);
        setIsThinking(true);
        setShowResults(true);
        setBookmarked(false);
        setAnswer('');

        // Simulate AI delay
        setTimeout(() => {
            setIsThinking(false);
            // Simple keyword matching for mock demo
            const lowerQ = q.toLowerCase();
            if (lowerQ.includes('uganda') || lowerQ.includes('production')) setAnswer(MOCK_ANSWERS['production']);
            else if (lowerQ.includes('climatic') || lowerQ.includes('risk')) setAnswer(MOCK_ANSWERS['climatic']);
            else if (lowerQ.includes('mitigate')) setAnswer(MOCK_ANSWERS['mitigate']);
            else if (lowerQ.includes('methods') || lowerQ.includes('pest')) setAnswer(MOCK_ANSWERS['methods']);
            else setAnswer(MOCK_ANSWERS['default']);
        }, 1500);
    };

    const handleBookmark = () => {
        setBookmarked(!bookmarked);
        // In a real app, this would save to the backend
    };

    return (
        <div className={`flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 ${isFullScreen ? 'h-full' : ''}`}>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 px-6 py-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-unido-blue/10 text-unido-blue">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-900">Knowledge Assistant</h2>
                        <p className="text-xs text-gray-500">Powered by ACT Institutional Memory</p>
                    </div>
                </div>
                {!isFullScreen && (
                    <button
                        onClick={() => router.push('/platform/assistant')}
                        className="text-xs font-medium text-unido-blue hover:underline flex items-center gap-1"
                    >
                        Full Screen <Maximize2 className="h-3 w-3" />
                    </button>
                )}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200">
                {!showResults ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                        <div className="mb-6 rounded-full bg-blue-50 p-4">
                            <Search className="h-8 w-8 text-unido-blue" />
                        </div>
                        <h3 className="mb-2 text-lg font-semibold text-gray-900">How can I help you today?</h3>
                        <p className="mb-8 max-w-sm text-sm text-gray-500">
                            Ask about production stats, climate reports, or best practices from our verified knowledge base.
                        </p>
                        <div className="grid w-full gap-3">
                            {SUGGESTED_QUESTIONS.map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSearch(q)}
                                    className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3 text-left text-sm text-gray-600 shadow-sm transition-all hover:border-unido-blue hover:shadow-md group"
                                >
                                    <span className="line-clamp-1">{q}</span>
                                    <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100 text-unido-blue" />
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* User Query */}
                        <div className="flex gap-4">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">
                                You
                            </div>
                            <p className="pt-1 text-gray-900 font-medium">{query}</p>
                        </div>

                        {/* AI Response */}
                        <div className="flex gap-4">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-unido-blue text-white">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                                {isThinking ? (
                                    <div className="flex items-center gap-2 text-sm text-gray-500 animate-pulse pt-1">
                                        <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                                        <span className="ml-2">Analyzing 1,200+ documents...</span>
                                    </div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <div className="prose prose-sm max-w-none text-gray-800 mb-4">
                                            <div className="whitespace-pre-line leading-relaxed">
                                                {answer.split('**').map((part, i) =>
                                                    i % 2 === 1 ? <strong key={i} className="text-gray-900 font-bold">{part}</strong> : part
                                                )}
                                            </div>
                                        </div>

                                        {/* Sources Section */}
                                        <div className="mb-4 rounded-lg bg-gray-50 p-3 border border-gray-100">
                                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Sources Used</h4>
                                            <div className="flex flex-col gap-2">
                                                <div className="flex items-center gap-2 text-xs text-blue-600 hover:underline cursor-pointer">
                                                    <FileText className="h-3 w-3" />
                                                    UCDA Annual Report 2024 (Page 45)
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-blue-600 hover:underline cursor-pointer">
                                                    <FileText className="h-3 w-3" />
                                                    East Africa Climate Outlook 2025 (Page 12)
                                                </div>
                                            </div>
                                        </div>

                                        {/* Semantic Tags */}
                                        <div className="mb-4 flex flex-wrap gap-2">
                                            {['Production', 'Uganda', 'Climate Resilience', '2025 Forecast'].map(tag => (
                                                <span key={tag} className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-medium border border-blue-100">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2 border-t border-gray-100 pt-3">
                                            <button
                                                onClick={handleBookmark}
                                                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${bookmarked
                                                    ? 'bg-blue-50 text-unido-blue'
                                                    : 'text-gray-500 hover:bg-gray-100'
                                                    }`}
                                            >
                                                <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                                                {bookmarked ? 'Saved to Bookmarks' : 'Bookmark'}
                                            </button>
                                            <button className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100 transition-colors">
                                                <Copy className="h-3.5 w-3.5" /> Copy
                                            </button>
                                            <div className="ml-auto flex gap-1">
                                                <button className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                                                    <ThumbsUp className="h-3.5 w-3.5" />
                                                </button>
                                                <button className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                                                    <ThumbsDown className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-100 bg-white p-4">
                <form
                    onSubmit={(e) => handleSearch(e)}
                    className="relative flex items-center"
                >
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ask anything..."
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-4 pr-12 text-sm text-gray-900 placeholder-gray-400 focus:border-unido-blue focus:bg-white focus:outline-none focus:ring-1 focus:ring-unido-blue"
                    />
                    <button
                        type="submit"
                        disabled={!query.trim() || isThinking}
                        className="absolute right-2 rounded-lg bg-unido-blue p-1.5 text-white transition-colors hover:bg-blue-600 disabled:opacity-50"
                    >
                        <Send className="h-4 w-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}
