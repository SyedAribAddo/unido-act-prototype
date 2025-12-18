'use client';

import { motion } from 'framer-motion';
import InteractiveMap from './InteractiveMap';

export default function RegionalSection() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="mb-6 text-3xl font-bold text-unido-dark md:text-4xl">
                            Regional Impact
                        </h2>
                        <p className="mb-8 text-lg text-gray-600">
                            The ACT Programme operates across 25 African countries, with a strategic focus on the "G25" coffee-producing nations. We are building a unified regional framework to enhance trade, harmonize policies, and share technical knowledge.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-unido-blue font-bold">
                                    25
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Partner Countries</h3>
                                    <p className="text-gray-600">United under the G25 declaration for coffee transformation.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 font-bold">
                                    5M
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Farmers Reached</h3>
                                    <p className="text-gray-600">Targeting smallholders with training and resources.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <InteractiveMap />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
