'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, TrendingUp, ShieldCheck, Microscope, Users, X, ArrowRight, Minus } from 'lucide-react';

const pillars = [
    {
        id: 'climate',
        title: 'Climate Resilience',
        icon: Leaf,
        shortDesc: 'Balancing production with circular agriculture, forest conservation, and climate adaptation.',
        fullDesc: `The climate pillar seeks to balance increased production and quality improvements with circular and regenerative agricultural practices. This involves conserving forests and prioritizing environmental care, while financing sustainable initiatives that boost yields such as promoting agro-forestry, soils fertility management practices and rejuvenating low-yielding plantations with improved climate resistant varieties. A primary objective is to equip coffee-growing regions to adapt to climate change, ensuring resilience against unpredictable weather and ecological changes. Additionally, this pillar supports governments in implementing climate adaptation measures through investments from the Italian Climate Fund.`,
        color: 'bg-green-50 text-green-600',
        borderColor: 'border-green-100',
        hoverBorder: 'group-hover:border-green-300',
    },
    {
        id: 'value',
        title: 'Value Addition',
        icon: TrendingUp,
        shortDesc: 'Enhancing productivity, quality, and market access through training and innovation.',
        fullDesc: `This pillar focuses on enhancing productivity, standards, and market access for coffee producers through strong institutional support. It involves upskilling workers and establishing Coffee Training Centers that impart knowledge on best practices, innovation on product diversification (by circular economy practices), and market trends. Furthermore, this pillar supports governments in establishing credit lines to drive impact investments throughout the coffee value chain, addressing economic, social, and environmental dimensions. This initiative aims to enhance sector competitiveness and improve product quality.`,
        color: 'bg-blue-50 text-blue-600',
        borderColor: 'border-blue-100',
        hoverBorder: 'group-hover:border-blue-300',
    },
    {
        id: 'compliance',
        title: 'Compliance',
        icon: ShieldCheck,
        shortDesc: 'Meeting strict regulatory standards like EUDR and CSDDD for traceability and sustainability.',
        fullDesc: `As regulatory requirements intensify, coffee production must meet strict traceability and due diligence standards. The European Union's Deforestation Regulation (EUDR), for example, prohibits imports of coffee from recently deforested land. Similarly, the Corporate Sustainability Due Diligence Directive (CSDDD) requires businesses to respect human rights and protect the environment throughout their supply chains. Importing nations are increasingly implementing such sustainability-focused regulatory frameworks. This pillar equips coffee institutions and smallholders to overcome technical and financial barriers, enabling them to comply with these standards, secure market access, and adopt sustainable production practices.`,
        color: 'bg-purple-50 text-purple-600',
        borderColor: 'border-purple-100',
        hoverBorder: 'group-hover:border-purple-300',
    },
    {
        id: 'research',
        title: 'Research & Innovation',
        icon: Microscope,
        shortDesc: 'Collaborating with institutes to address regional challenges in productivity and quality.',
        fullDesc: `Aligned with initiatives like the EU’s DeSIRA Plus, this pillar promotes research and innovation in agriculture, targeting sustainable practices and improved coffee production methods. By collaborating with local coffee research institutes, the programme seeks to address regional challenges in productivity, quality, and socio-environmental impact, fostering the sector's long-term sustainability and competitiveness.`,
        color: 'bg-indigo-50 text-indigo-600',
        borderColor: 'border-indigo-100',
        hoverBorder: 'group-hover:border-indigo-300',
    },
    {
        id: 'social',
        title: 'Social Inclusion',
        icon: Users,
        shortDesc: 'Improving socio-economic conditions, fair wages, and empowering women and youth.',
        fullDesc: `The social pillar improves socio-economic conditions for coffee farmers, ensuring fair wages, resource access, and enhanced living standards. It prioritizes eradicating child labor, reducing gender inequality, and empowering women farmers through training and support. Furthermore, it seeks to close generational gaps by engaging younger farmers through education and incentives, fostering a sustainable and socially inclusive coffee sector for future generations.`,
        color: 'bg-orange-50 text-orange-600',
        borderColor: 'border-orange-100',
        hoverBorder: 'group-hover:border-orange-300',
    },
];

export default function PillarsSection() {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <section id="pillars" className="w-full py-20 px-4 md:px-8 lg:px-16 bg-white scroll-mt-20">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-unido-dark mb-4">
                        Our Strategic Pillars
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        A comprehensive approach to transforming the African coffee sector through five key areas of action.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                    {pillars.map((pillar) => {
                        const isExpanded = expandedId === pillar.id;

                        return (
                            <motion.div
                                layout
                                key={pillar.id}
                                onClick={() => setExpandedId(isExpanded ? null : pillar.id)}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ layout: { duration: 0.3, type: "spring" } }}
                                className={`group cursor-pointer relative overflow-hidden rounded-2xl border bg-white p-8 shadow-sm hover:shadow-md transition-all ${pillar.borderColor} ${pillar.hoverBorder} ${isExpanded ? 'md:col-span-2 lg:col-span-2 row-span-2' : ''}`}
                            >
                                <motion.div layout className="flex items-start justify-between mb-6">
                                    <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${pillar.color}`}>
                                        <pillar.icon className="h-7 w-7" />
                                    </div>
                                    <motion.div
                                        animate={{ rotate: isExpanded ? 180 : 0 }}
                                        className="text-gray-400"
                                    >
                                        {isExpanded ? <Minus className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
                                    </motion.div>
                                </motion.div>

                                <motion.h3 layout className="mb-3 text-xl font-bold text-gray-900 group-hover:text-unido-blue transition-colors">
                                    {pillar.title}
                                </motion.h3>

                                <motion.div layout>
                                    <p className="text-gray-600 leading-relaxed">
                                        {pillar.shortDesc}
                                    </p>

                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pt-6 mt-6 border-t border-gray-100">
                                                    <p className="text-gray-700 leading-relaxed text-lg">
                                                        {pillar.fullDesc}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>

                                {!isExpanded && (
                                    <div className="mt-6 flex items-center text-sm font-semibold text-unido-blue opacity-0 group-hover:opacity-100 transition-opacity">
                                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
