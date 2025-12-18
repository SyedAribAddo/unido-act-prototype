'use client';

import { motion } from 'framer-motion';

const stats = [
    { value: '25', label: 'African Nations' },
    { value: '12.5M', label: 'Smallholder Farms' },
    { value: '$2.5B', label: 'Target Investment' },
    { value: '100%', label: 'EUDR Compliant' },
];

export default function ImpactSection() {
    return (
        <section id="about" className="bg-unido-dark py-20 text-white scroll-mt-20">
            <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="mb-6 text-3xl font-bold leading-tight md:text-4xl">
                            Why ACT Matters
                        </h2>
                        <p className="mb-6 text-lg text-blue-100">
                            Coffee is more than a crop; it's the economic backbone of millions.
                            The ACT Programme unites global partners to secure the future of African coffee
                            against climate change and market volatility.
                        </p>
                        <p className="text-blue-200">
                            By integrating climate resilience, value addition, and digital innovation,
                            we are building a sustainable ecosystem that benefits farmers, governments,
                            and consumers alike.
                        </p>
                    </motion.div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="rounded-xl bg-white/10 p-6 backdrop-blur-sm"
                            >
                                <div className="mb-2 text-4xl font-bold text-unido-blue">
                                    {stat.value}
                                </div>
                                <div className="text-sm font-medium text-gray-300">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
