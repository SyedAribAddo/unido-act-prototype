'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Download, FileText, Image as ImageIcon, Copy } from 'lucide-react';

export default function MediaKitPage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-unido-dark py-20 text-white">
                <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
                    <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                    <h1 className="mb-4 text-4xl font-bold md:text-5xl">Media Kit</h1>
                    <p className="max-w-2xl text-lg text-gray-300">
                        Resources, assets, and guidelines for press and partners.
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 lg:px-16">
                {/* Introduction */}
                <div className="mb-16 max-w-3xl">
                    <h2 className="mb-6 text-2xl font-bold text-gray-900">About the Media Kit</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        This media kit provides official resources for journalists, broadcasters, and partners covering the UNIDO ACT Coffee Programme.
                        Here you will find high-resolution logos, leadership bios, approved photography, and our brand style guide.
                        Please ensure all materials are used in accordance with our usage guidelines.
                    </p>
                </div>

                {/* Brand Assets */}
                <section className="mb-20">
                    <h2 className="mb-8 text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <ImageIcon className="h-6 w-6 text-unido-blue" /> Brand Assets
                    </h2>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* Logo Pack */}
                        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-all hover:border-unido-blue hover:shadow-md">
                            <div className="mb-6 flex h-32 items-center justify-center rounded-xl bg-white p-6 shadow-sm">
                                <div className="text-2xl font-bold text-unido-blue">UNIDO ACT</div>
                            </div>
                            <h3 className="mb-2 text-lg font-bold text-gray-900">Official Logo Pack</h3>
                            <p className="mb-6 text-sm text-gray-500">Includes PNG, SVG, and EPS formats in full color, white, and black.</p>
                            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50">
                                <Download className="h-4 w-4" /> Download ZIP (12MB)
                            </button>
                        </div>

                        {/* Brand Guide */}
                        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-all hover:border-unido-blue hover:shadow-md">
                            <div className="mb-6 flex h-32 items-center justify-center rounded-xl bg-white p-6 shadow-sm">
                                <div className="flex flex-col gap-2">
                                    <div className="flex gap-2">
                                        <div className="h-8 w-8 rounded bg-[#009EDB]" />
                                        <div className="h-8 w-8 rounded bg-[#002B5C]" />
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="h-8 w-8 rounded bg-[#F59E0B]" />
                                        <div className="h-8 w-8 rounded bg-[#10B981]" />
                                    </div>
                                </div>
                            </div>
                            <h3 className="mb-2 text-lg font-bold text-gray-900">Brand Guidelines</h3>
                            <p className="mb-6 text-sm text-gray-500">PDF guide covering typography, color palette, and usage rules.</p>
                            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50">
                                <Download className="h-4 w-4" /> Download PDF (5MB)
                            </button>
                        </div>

                        {/* Press Photos */}
                        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-all hover:border-unido-blue hover:shadow-md">
                            <div className="mb-6 flex h-32 items-center justify-center rounded-xl bg-white p-6 shadow-sm overflow-hidden relative">
                                <div className="absolute inset-0 bg-gray-200" />
                                <span className="relative z-10 font-medium text-gray-500">Preview</span>
                            </div>
                            <h3 className="mb-2 text-lg font-bold text-gray-900">Press Photography</h3>
                            <p className="mb-6 text-sm text-gray-500">Curated selection of high-res images from the field.</p>
                            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50">
                                <Download className="h-4 w-4" /> Download ZIP (45MB)
                            </button>
                        </div>
                    </div>
                </section>

                {/* Fact Sheet */}
                <section>
                    <h2 className="mb-8 text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <FileText className="h-6 w-6 text-unido-blue" /> Key Facts
                    </h2>
                    <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                            <div>
                                <h3 className="mb-4 text-lg font-bold text-gray-900">Programme Overview</h3>
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex gap-3">
                                        <span className="font-semibold text-unido-blue">•</span>
                                        <span><strong>Full Name:</strong> Accelerating Coffee Transformation (ACT)</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="font-semibold text-unido-blue">•</span>
                                        <span><strong>Duration:</strong> 2025 - 2030</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="font-semibold text-unido-blue">•</span>
                                        <span><strong>Budget:</strong> €150 Million (Phase 1)</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="font-semibold text-unido-blue">•</span>
                                        <span><strong>Target:</strong> 25 African Countries</span>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="mb-4 text-lg font-bold text-gray-900">Media Contact</h3>
                                <div className="rounded-xl bg-gray-50 p-6">
                                    <p className="font-bold text-gray-900">Sarah Jenkins</p>
                                    <p className="text-sm text-gray-500 mb-4">Head of Communications</p>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-500">Email:</span>
                                            <span className="font-medium text-gray-900">press@unido-act.org</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-500">Phone:</span>
                                            <span className="font-medium text-gray-900">+43 1 26026 0</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
