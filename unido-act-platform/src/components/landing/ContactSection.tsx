'use client';

import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
    return (
        <section className="bg-unido-dark py-20 text-white">
            <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                    {/* Contact Info */}
                    <div>
                        <h2 className="mb-6 text-3xl font-bold md:text-4xl">Get in Touch</h2>
                        <p className="mb-8 text-lg text-blue-100">
                            Interested in partnering with the ACT Programme? Contact our coordination team for more information.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-unido-blue">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Headquarters</h3>
                                    <p className="text-blue-100">UNIDO Vienna International Centre</p>
                                    <p className="text-blue-100">Wagramer Str. 5, 1400 Wien, Austria</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-unido-blue">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Email Us</h3>
                                    <p className="text-blue-100">act-programme@unido.org</p>
                                    <p className="text-blue-100">partnerships@unido.org</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-unido-blue">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Call Us</h3>
                                    <p className="text-blue-100">+43 1 26026 0</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="rounded-2xl bg-white p-8 text-gray-900">
                        <h3 className="mb-6 text-2xl font-bold">Send us a Message</h3>
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">First Name</label>
                                    <input type="text" className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue" placeholder="John" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">Last Name</label>
                                    <input type="text" className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue" placeholder="Doe" />
                                </div>
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">Email Address</label>
                                <input type="email" className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">Message</label>
                                <textarea rows={4} className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-unido-blue focus:outline-none focus:ring-1 focus:ring-unido-blue" placeholder="How can we help you?" />
                            </div>
                            <button type="button" className="flex w-full items-center justify-center gap-2 rounded-lg bg-unido-blue py-3 font-bold text-white transition-colors hover:bg-blue-600">
                                Send Message <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
