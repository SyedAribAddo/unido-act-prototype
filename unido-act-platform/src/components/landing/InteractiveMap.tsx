'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// More accurate relative paths for East African context
// The viewbox is focused on the East African region
const mapData = {
    viewBox: "0 0 800 800",
    africaOutline: "M 250,150 C 250,150 180,180 150,250 C 120,320 140,450 200,550 C 260,650 350,750 450,700 C 550,650 650,550 620,400 C 590,250 500,150 400,120 C 350,110 250,150 250,150 Z", // Simplified continent context
    countries: [
        {
            id: 'ethiopia',
            name: 'Ethiopia',
            path: "M 480,320 L 540,310 L 580,350 L 560,400 L 500,410 L 460,380 Z", // Stylized polygon
            color: '#009EDB',
            stats: { farmers: '2.4M', production: '450k Tons', type: 'Arabica' }
        },
        {
            id: 'kenya',
            name: 'Kenya',
            path: "M 460,380 L 500,410 L 510,460 L 470,480 L 450,430 Z",
            color: '#002B5C',
            stats: { farmers: '800k', production: '50k Tons', type: 'Arabica' }
        },
        {
            id: 'uganda',
            name: 'Uganda',
            path: "M 420,380 L 460,380 L 450,430 L 410,420 Z",
            color: '#F59E0B',
            stats: { farmers: '1.7M', production: '280k Tons', type: 'Robusta' }
        },
        {
            id: 'tanzania',
            name: 'Tanzania',
            path: "M 410,420 L 450,430 L 470,480 L 500,490 L 480,550 L 420,530 Z",
            color: '#10B981',
            stats: { farmers: '450k', production: '60k Tons', type: 'Arabica/Robusta' }
        },
        {
            id: 'rwanda',
            name: 'Rwanda',
            path: "M 415,435 L 425,435 L 425,445 L 415,445 Z",
            color: '#EF4444',
            stats: { farmers: '400k', production: '20k Tons', type: 'Arabica' }
        }
    ]
};

export default function InteractiveMap() {
    const [hoveredCountry, setHoveredCountry] = useState<typeof mapData.countries[0] | null>(null);

    return (
        <div className="relative h-[600px] w-full overflow-hidden rounded-3xl bg-blue-50/30 p-4 md:p-8 border border-blue-100">
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.svg
                    viewBox="300 200 400 400" // Focused viewbox
                    className="h-full w-full max-w-3xl drop-shadow-2xl"
                    initial={false}
                    animate={
                        hoveredCountry
                            ? {
                                scale: 1.1,
                                x: hoveredCountry.id === 'ethiopia' ? 20 : hoveredCountry.id === 'tanzania' ? -20 : 0,
                                y: hoveredCountry.id === 'ethiopia' ? 20 : hoveredCountry.id === 'tanzania' ? -20 : 0,
                            }
                            : { scale: 1, x: 0, y: 0 }
                    }
                    transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
                >
                    {/* Contextual Background (Horn of Africa) */}
                    <path
                        d="M 350,250 L 650,250 L 600,600 L 350,550 Z" // Abstract background shape
                        fill="#E5E7EB"
                        className="opacity-30"
                        style={{ filter: 'blur(20px)' }}
                    />

                    {mapData.countries.map((country) => (
                        <motion.path
                            key={country.id}
                            d={country.path}
                            fill={country.color}
                            stroke="white"
                            strokeWidth="1.5"
                            className="cursor-pointer transition-all duration-300"
                            initial={{ opacity: 0.8, pathLength: 0 }}
                            animate={{ opacity: hoveredCountry && hoveredCountry.id !== country.id ? 0.4 : 1, pathLength: 1 }}
                            whileHover={{ scale: 1.02, strokeWidth: "2.5" }}
                            onHoverStart={() => setHoveredCountry(country)}
                            onHoverEnd={() => setHoveredCountry(null)}
                        />
                    ))}
                </motion.svg>
            </div>

            {/* Info Card */}
            <AnimatePresence mode="wait">
                {hoveredCountry ? (
                    <motion.div
                        key="info"
                        initial={{ opacity: 0, y: 20, x: 20 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, y: 10, x: 10 }}
                        transition={{ duration: 0.3 }}
                        className="absolute right-6 top-6 w-72 rounded-2xl bg-white/95 p-6 shadow-xl backdrop-blur-md border border-gray-100"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: hoveredCountry.color }} />
                            <h3 className="text-2xl font-bold text-gray-900">{hoveredCountry.name}</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Farmers</span>
                                <span className="text-lg font-bold text-unido-blue">{hoveredCountry.stats.farmers}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Production</span>
                                <span className="text-lg font-bold text-gray-900">{hoveredCountry.stats.production}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Type</span>
                                <span className="text-lg font-bold text-gray-900">{hoveredCountry.stats.type}</span>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute bottom-8 left-8 max-w-xs bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-white/50 shadow-sm"
                    >
                        <p className="text-sm text-gray-600 font-medium">
                            Explore the G25 Region
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                            Hover over the map to see country-specific impact data.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
