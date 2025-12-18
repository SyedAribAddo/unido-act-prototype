'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ExternalLink } from 'lucide-react';
import ArticleModal from '@/components/ui/ArticleModal';

const pressReleases = [
    {
        id: 1,
        title: 'UNIDO and Italy Launch €5M Initiative for African Coffee',
        date: 'Dec 03, 2025',
        source: 'UNIDO Press Office',
        image: '/images/news1.png',
        tags: ['Partnership', 'Funding', 'Sustainability'],
        content: `VIENNA, 3 December 2025 – The United Nations Industrial Development Organization (UNIDO) and the Government of Italy have officially launched a €5 million initiative aimed at transforming the coffee sector in East Africa. The "Accelerating Coffee Transformation" (ACT) programme will focus on empowering smallholder farmers, enhancing value addition, and ensuring compliance with new global sustainability standards.

    "This partnership represents a significant step towards a more equitable and sustainable coffee value chain," said the UNIDO Director General. "By combining Italy's coffee heritage with UNIDO's technical expertise, we can create lasting impact for millions of farmers."

    The programme will roll out across Ethiopia, Kenya, Uganda, Tanzania, and Rwanda over the next three years. Key activities include the establishment of modern processing centers, climate resilience training, and direct market linkage support.
    
    The Italian Agency for Development Cooperation (AICS) emphasized that this funding is part of a broader commitment to the "Mattei Plan" for Africa, prioritizing agricultural development and food security.`
    },
    {
        id: 2,
        title: 'G25 Summit: African Leaders Commit to Value Addition',
        date: 'Nov 28, 2025',
        source: 'African Union',
        image: '/images/news2.png',
        tags: ['Policy', 'Trade', 'G25'],
        content: `ADDIS ABABA, 28 November 2025 – African heads of state at the G25 Coffee Summit have signed a historic declaration committing to process at least 50% of coffee domestically by 2030. Currently, less than 5% of Africa's coffee is processed within the continent, with the vast majority exported as raw green beans.

    The "Addis Declaration on Coffee Value Addition" outlines a roadmap for infrastructure investment, tax incentives for local roasters, and the removal of trade barriers between African nations.
    
    "We can no longer be mere suppliers of raw materials," stated the Chairperson of the African Union. "The true value of our coffee belongs to our people." The ACT Programme was highlighted as a key enabler for this transition, providing the necessary technical assistance and quality assurance frameworks.`
    },
    {
        id: 3,
        title: 'New Climate Fund to Support 50,000 Smallholder Farmers',
        date: 'Nov 15, 2025',
        source: 'Italian Climate Fund',
        image: '/images/hero.png',
        tags: ['Climate', 'Finance', 'Resilience'],
        content: `ROME, 15 November 2025 – The Italian Climate Fund has announced a targeted grant to support 50,000 smallholder coffee farmers in adapting to climate change. The funds will be administered through the ACT Programme to distribute drought-resistant coffee seedlings and install efficient irrigation systems.

    Climate change poses an existential threat to Arabica coffee, which is highly sensitive to temperature fluctuations. Without intervention, suitable growing areas in East Africa could decrease by 40% by 2050.
    
    "This investment is not just about protecting crops; it's about protecting livelihoods," said the Minister of Environment. The project will also pilot a crop insurance scheme to protect farmers against extreme weather events.`
    }
];

export default function PressSection() {
    const [selectedArticle, setSelectedArticle] = useState<typeof pressReleases[0] | null>(null);

    return (
        <section className="bg-white py-20 border-t border-gray-100">
            <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
                <div className="mb-12 flex items-end justify-between">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Press & Media</h2>
                        <p className="mt-2 text-gray-600">Official announcements and coverage of the ACT Programme.</p>
                    </div>
                    <Link href="/media-kit" className="hidden items-center gap-2 font-medium text-unido-blue hover:text-blue-700 md:flex">
                        Media Kit <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {pressReleases.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group flex flex-col gap-4"
                        >
                            <div className="relative h-64 w-full overflow-hidden rounded-xl bg-gray-100 cursor-pointer" onClick={() => setSelectedArticle(item)}>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white/90">
                                        <span className="bg-unido-blue px-2 py-0.5 rounded">{item.source}</span>
                                        <span>{item.date}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3
                                    className="mb-2 text-xl font-bold leading-snug text-gray-900 group-hover:text-unido-blue transition-colors cursor-pointer"
                                    onClick={() => setSelectedArticle(item)}
                                >
                                    {item.title}
                                </h3>
                                <button
                                    onClick={() => setSelectedArticle(item)}
                                    className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-unido-blue"
                                >
                                    Read Release <ExternalLink className="h-3 w-3" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ArticleModal
                isOpen={!!selectedArticle}
                onClose={() => setSelectedArticle(null)}
                article={selectedArticle}
            />
        </section>
    );
}
