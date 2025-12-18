'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Share2, Printer } from 'lucide-react';

interface ArticleModalProps {
    isOpen: boolean;
    onClose: () => void;
    article: {
        title: string;
        date: string;
        source: string;
        image?: string;
        content: string;
        tags?: string[];
    } | null;
}

export default function ArticleModal({ isOpen, onClose, article }: ArticleModalProps) {
    if (!isOpen || !article) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
                >
                    {/* Header Image */}
                    {article.image && (
                        <div className="relative h-64 w-full">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url('${article.image}')` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 rounded-full bg-black/30 p-2 text-white hover:bg-black/50 backdrop-blur-sm transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    )}

                    <div className="p-8 md:p-10">
                        {/* Metadata */}
                        <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1.5 font-medium text-unido-blue">
                                <User className="h-4 w-4" /> {article.source}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Calendar className="h-4 w-4" /> {article.date}
                            </span>
                        </div>

                        <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                            {article.title}
                        </h2>

                        {/* Content */}
                        <div className="prose prose-lg prose-blue max-w-none text-gray-600">
                            {article.content.split('\n\n').map((paragraph, idx) => (
                                <p key={idx} className="mb-4">{paragraph}</p>
                            ))}
                        </div>

                        {/* Footer Actions */}
                        <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">
                            <div className="flex gap-2">
                                {article.tags?.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-3">
                                <button className="p-2 text-gray-400 hover:text-unido-blue transition-colors">
                                    <Share2 className="h-5 w-5" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-unido-blue transition-colors">
                                    <Printer className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
