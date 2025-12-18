'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Search, Filter } from 'lucide-react';
import ArticleModal from '@/components/ui/ArticleModal';

const allNews = [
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
    },
    {
        id: 4,
        title: 'Women in Coffee: Empowering Female Farmers in Rwanda',
        date: 'Nov 18, 2025',
        category: 'Impact',
        readTime: '6 min read',
        image: '/images/hero_empowerment_farming.png',
        tags: ['Gender', 'Rwanda', 'Social'],
        content: `In the heart of Rwanda's coffee belt, a new cooperative led entirely by women is changing the narrative. The "Abakundakawa" cooperative has seen a 30% increase in yields since implementing gender-inclusive training programs.`
    },
    {
        id: 5,
        title: 'New Processing Standards Adopted by G25 Nations',
        date: 'Nov 10, 2025',
        category: 'Policy',
        readTime: '4 min read',
        image: '/images/hero_modern_processing.png',
        tags: ['Policy', 'Standards', 'Quality'],
        content: `The G25 nations have unanimously adopted a new set of coffee processing standards aimed at boosting quality and consistency across the continent. This move is expected to increase the value of African coffee exports by $500 million annually.`
    },
    {
        id: 6,
        title: 'Annual Research Symposium Announced for Nairobi',
        date: 'Oct 30, 2025',
        category: 'Events',
        readTime: '2 min read',
        image: '/images/hero_collaboration_meeting.png',
        tags: ['Research', 'Conference', 'Kenya'],
        content: `UNIDO is proud to announce the upcoming Annual Coffee Research Symposium, to be held in Nairobi next March. The event will bring together leading scientists, agronomists, and industry experts to discuss climate-resilient coffee varieties.`
    }
];

const categories = ['All', 'Events', 'Analysis', 'Innovation', 'Impact', 'Policy'];

export default function NewsPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedArticle, setSelectedArticle] = useState<typeof allNews[0] | null>(null);

    const filteredNews = allNews.filter(item => {
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-unido-dark py-20 text-white">
                <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
                    <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                    <h1 className="mb-4 text-4xl font-bold md:text-5xl">News & Updates</h1>
                    <p className="max-w-2xl text-lg text-gray-300">
                        Stay informed with the latest stories, market analysis, and announcements from the ACT Programme.
                    </p>
                </div>
            </div>

            {/* Filters & Grid */}
            <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 lg:px-16">
                {/* Controls */}
                <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${selectedCategory === cat
                                    ? 'bg-unido-blue text-white shadow-md'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search news..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-xl border-0 bg-white py-3 pl-10 pr-4 text-sm shadow-sm ring-1 ring-gray-200 focus:ring-2 focus:ring-unido-blue"
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {filteredNews.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                            onClick={() => setSelectedArticle(item)}
                        >
                            <div className="relative h-56 w-full overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-unido-dark backdrop-blur-sm">
                                    {item.category}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                                    <Calendar className="h-3 w-3" /> {item.date}
                                    <span className="mx-1">•</span>
                                    <Clock className="h-3 w-3" /> {item.readTime}
                                </div>
                                <h3 className="mb-3 text-xl font-bold leading-tight text-gray-900 group-hover:text-unido-blue">
                                    {item.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="text-xs font-medium text-gray-400">#{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredNews.length === 0 && (
                    <div className="py-20 text-center text-gray-500">
                        <Filter className="mx-auto mb-4 h-12 w-12 opacity-20" />
                        <p>No articles found matching your criteria.</p>
                    </div>
                )}
            </div>

            <ArticleModal
                isOpen={!!selectedArticle}
                onClose={() => setSelectedArticle(null)}
                article={selectedArticle ? { ...selectedArticle, source: selectedArticle.category } : null}
            />
        </main>
    );
}
