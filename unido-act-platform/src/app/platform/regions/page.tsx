'use client';

import { MapPin, TrendingUp, Users, CloudRain } from 'lucide-react';
import InteractiveMap from '@/components/landing/InteractiveMap';

const regionalData = [
    { country: 'Ethiopia', farmers: '4.2M', production: '450k Tons', climate_risk: 'High', projects: 12 },
    { country: 'Uganda', farmers: '1.7M', production: '280k Tons', climate_risk: 'Medium', projects: 8 },
    { country: 'Kenya', farmers: '800K', production: '40k Tons', climate_risk: 'High', projects: 6 },
    { country: 'Tanzania', farmers: '450K', production: '60k Tons', climate_risk: 'Medium', projects: 5 },
    { country: 'Rwanda', farmers: '400K', production: '20k Tons', climate_risk: 'Low', projects: 4 },
];

export default function RegionalDataPage() {
    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Regional Data Intelligence</h1>
                <p className="text-gray-600 font-medium">Real-time monitoring of production, climate risks, and project impact across East Africa.</p>
            </div>

            {/* Interactive Map */}
            <div className="mb-8">
                <InteractiveMap />
            </div>

            {/* Data Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-gray-600 font-medium text-sm">
                        <Users className="h-4 w-4" /> Total Farmers
                    </div>
                    <p className="text-2xl font-bold text-gray-900">7.55M</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-gray-600 font-medium text-sm">
                        <TrendingUp className="h-4 w-4" /> Total Production
                    </div>
                    <p className="text-2xl font-bold text-gray-900">850k Tons</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-gray-600 font-medium text-sm">
                        <CloudRain className="h-4 w-4" /> Avg Climate Risk
                    </div>
                    <p className="text-2xl font-bold text-orange-600">Medium-High</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-gray-600 font-medium text-sm">
                        <MapPin className="h-4 w-4" /> Active Projects
                    </div>
                    <p className="text-2xl font-bold text-unido-blue">35</p>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                    <h3 className="font-bold text-gray-900">Country-Level Breakdown</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100 text-gray-700 font-semibold">
                            <tr>
                                <th className="px-6 py-3">Country</th>
                                <th className="px-6 py-3">Farmers Reached</th>
                                <th className="px-6 py-3">Annual Production</th>
                                <th className="px-6 py-3">Climate Risk Index</th>
                                <th className="px-6 py-3">Active Projects</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {regionalData.map((row) => (
                                <tr key={row.country} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-gray-900">{row.country}</td>
                                    <td className="px-6 py-4 text-gray-700 font-medium">{row.farmers}</td>
                                    <td className="px-6 py-4 text-gray-700 font-medium">{row.production}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${row.climate_risk === 'High' ? 'bg-red-100 text-red-700' :
                                            row.climate_risk === 'Medium' ? 'bg-orange-100 text-orange-700' :
                                                'bg-green-100 text-green-700'
                                            }`}>
                                            {row.climate_risk}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-700 font-medium">{row.projects}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
