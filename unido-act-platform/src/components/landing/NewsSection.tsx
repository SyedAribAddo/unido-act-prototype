'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import ArticleModal from '@/components/ui/ArticleModal';

const newsItems = [
    {
        id: 1,
        title: 'Training Workshop: Sustainable Farming Practices in Jimma',
        date: 'Dec 10, 2025',
        category: 'Events',
        readTime: '3 min read',
        image: '/images/news_training_workshop.png',
        tags: ['Training', 'Ethiopia', 'Agriculture'],
        content: `JIMMA, ETHIOPIA – The ACT Programme successfully concluded a three-day workshop in Jimma, attended by over 200 local coffee farmers. The sessions focused on regenerative agriculture techniques designed to improve soil health and water retention.

    Experts from the Coffee Research Institute demonstrated pruning methods and organic composting. "I learned how to manage shade trees to protect my coffee from the midday sun," said Alemu, a participant. "This will help my cherries ripen more slowly and develop better flavor."

    The workshop also distributed 5,000 seedlings of improved coffee varieties. This event is part of a series of regional trainings aimed at reaching 10,000 farmers by the end of the year.`
    },
    {
        id: 2,
        title: 'Market Report: Q4 2025 Coffee Trends in East Africa',
        date: 'Dec 05, 2025',
        category: 'Analysis',
        readTime: '5 min read',
        image: '/images/news_market_trends.png',
        tags: ['Market', 'Trends', 'Export'],
        content: `The Q4 2025 Market Report highlights a 12% increase in demand for specialty Robusta from Uganda and Tanzania. This shift is driven by rising global Arabica prices and improved processing quality in the region.

    Key findings include:
    - **Price Premiums:** Washed Arabica from Rwanda is commanding a 15% premium over the NY 'C' price.
    - **Direct Trade:** Direct trade volumes have grown by 8% year-on-year, bypassing traditional auction systems.
    - **Sustainability:** 40% of European buyers now require verified deforestation-free certification.

    The report advises cooperatives to focus on consistency and certification to capture these emerging opportunities.`
    },
    {
        id: 3,
        title: 'Tech Spotlight: Blockchain for Supply Chain Transparency',
        date: 'Nov 22, 2025',
        category: 'Innovation',
        readTime: '4 min read',
        image: '/images/news_blockchain_tech.png',
        tags: ['Tech', 'Blockchain', 'Traceability'],
        content: `A new pilot project in Kenya is using blockchain technology to trace coffee beans from the farm gate to the cup. The system, developed in partnership with local tech startups, records every transaction on an immutable ledger.

    Farmers receive an SMS notification whenever their coffee is sold, ensuring transparency in pricing. "For the first time, I know exactly how much my coffee was sold for in Nairobi," explains Mary, a cooperative member in Nyeri.

    This technology is crucial for meeting the EU's new digital product passport requirements, which demand full traceability for all imported agricultural goods.`
    }
];

export default function NewsSection() {
    const [selectedNews, setSelectedNews] = useState<typeof newsItems[0] | null>(null);

    return (
        <section id="news" className="bg-gray-50 py-20">
            <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
                <div className="mb-12 flex items-end justify-between">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Latest Updates</h2>
                        <p className="mt-2 text-gray-600">Stories from the field and market insights.</p>
                    </div>
                    <Link href="/news" className="hidden items-center gap-2 font-medium text-unido-blue hover:text-blue-700 md:flex">
                        View All News <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {newsItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md cursor-pointer"
                            onClick={() => setSelectedNews(item)}
                        >
                            <div>
                                <div className="relative h-48 w-full mb-4 overflow-hidden rounded-xl">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-unido-blue">
                                        {item.category}
                                    </span>
                                    <div className="flex items-center gap-1 text-xs text-gray-400">
                                        <Clock className="h-3 w-3" /> {item.readTime}
                                    </div>
                                </div>
                                <h3 className="mb-3 text-xl font-bold leading-tight text-gray-900 group-hover:text-unido-blue transition-colors">
                                    {item.title}
                                </h3>
                                <p className="mb-4 text-sm text-gray-500 line-clamp-3">
                                    {item.content}
                                </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <Calendar className="h-3 w-3" /> {item.date}
                                </div>
                                <button className="text-sm font-medium text-unido-blue hover:underline">
                                    Read More
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ArticleModal
                isOpen={!!selectedNews}
                onClose={() => setSelectedNews(null)}
                article={selectedNews ? { ...selectedNews, source: selectedNews.category } : null}
            />
        </section>
    );
}
