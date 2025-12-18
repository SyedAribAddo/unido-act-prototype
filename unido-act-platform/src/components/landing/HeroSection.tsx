'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const slides = [
    {
        id: 1,
        image: '/images/hero_empowerment_farming.png',
        title: 'Empowering African Coffee',
        subtitle: 'Sustainable Growth through Innovation & Partnership',
        description: 'The ACT Programme connects farmers, researchers, and policymakers to transform the coffee value chain.',
    },
    {
        id: 2,
        image: '/images/hero_collaboration_meeting.png',
        title: 'Fostering Collaboration',
        subtitle: 'United for a Sustainable Future',
        description: 'Building strong cooperatives and knowledge networks to ensure fair value distribution.',
    },
    {
        id: 3,
        image: '/images/hero_modern_processing.png',
        title: 'Modernizing Production',
        subtitle: 'Quality through Technology',
        description: 'Implementing state-of-the-art processing standards to meet global market demands.',
    },
];

export default function HeroSection() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden bg-unido-dark">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                >
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url('${slides[current].image}')` }}
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-unido-dark/90 via-unido-dark/60 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 flex h-full items-center px-4 md:px-8 lg:px-16">
                <div className="max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <span className="mb-4 inline-block rounded-full bg-unido-blue/20 px-4 py-1.5 text-sm font-semibold text-unido-blue backdrop-blur-sm">
                                {slides[current].subtitle}
                            </span>
                            <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                                {slides[current].title}
                            </h1>
                            <p className="mb-8 text-lg text-gray-200 md:text-xl max-w-2xl">
                                {slides[current].description}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/login"
                                    className="group flex items-center gap-2 rounded-full bg-unido-blue px-8 py-4 font-semibold text-white transition-all hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30"
                                >
                                    Partner Access
                                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </Link>
                                <Link
                                    href="#pillars"
                                    className="rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                                >
                                    Explore Pillars
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Dots Navigation */}
            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`h-3 rounded-full transition-all duration-300 ${index === current ? 'w-12 bg-unido-blue' : 'w-3 bg-white/50 hover:bg-white'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
