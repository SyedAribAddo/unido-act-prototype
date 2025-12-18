'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Globe, Lock } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Don't show public navbar on platform routes or login
    if (pathname?.startsWith('/platform') || pathname === '/login') return null;

    return (
        <nav
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8 lg:px-16">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-unido-dark' : 'text-white'}`}>
                        UNIDO <span className="font-light">ACT</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden items-center gap-8 md:flex">
                    {['About', 'Pillars', 'Regions', 'News', 'Resources'].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className={`text-sm font-medium transition-colors hover:text-unido-blue ${isScrolled ? 'text-gray-700' : 'text-white/90'
                                }`}
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden items-center gap-4 md:flex">
                    <button className={`p-2 transition-colors ${isScrolled ? 'text-gray-600' : 'text-white'}`}>
                        <Globe className="h-5 w-5" />
                    </button>
                    <Link
                        href="/login"
                        className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${isScrolled
                            ? 'bg-unido-blue text-white hover:bg-blue-600'
                            : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                            }`}
                    >
                        <Lock className="h-4 w-4" />
                        Partner Portal
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? (
                        <X className={`h-6 w-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
                    ) : (
                        <Menu className={`h-6 w-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="absolute top-full w-full bg-white shadow-lg md:hidden">
                    <div className="flex flex-col p-4">
                        {['About', 'Pillars', 'Regions', 'News', 'Resources'].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="py-3 text-sm font-medium text-gray-700 border-b border-gray-100"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                        <Link
                            href="/login"
                            className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-unido-blue py-3 font-semibold text-white"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <Lock className="h-4 w-4" />
                            Partner Portal Login
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
