'use client';

import { useState } from 'react';
import { UploadCloud, FileText, Check, ArrowRight, ArrowLeft, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
    { id: 1, name: 'Document Info', icon: Info },
    { id: 2, name: 'Upload File', icon: UploadCloud },
    { id: 3, name: 'Review', icon: Check },
];

export default function UploadPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        title: '',
        type: 'Report',
        description: '',
        file: null as File | null,
    });

    const handleNext = () => {
        if (currentStep < 3) setCurrentStep(prev => prev + 1);
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    const handleSubmit = () => {
        // Submit logic here
        alert('Document submitted for review!');
    };

    return (
        <div className="max-w-3xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Upload Findings</h1>
                <p className="text-gray-500">Share your research, reports, or data with the ACT community.</p>
            </div>

            {/* Progress Steps */}
            <div className="mb-10">
                <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10" />
                    {steps.map((step) => (
                        <div key={step.id} className="flex flex-col items-center gap-2 bg-white px-2">
                            <div
                                className={`h-10 w-10 rounded-full flex items-center justify-center border-2 transition-colors ${currentStep >= step.id
                                    ? 'border-unido-blue bg-unido-blue text-white'
                                    : 'border-gray-200 text-gray-400'
                                    }`}
                            >
                                <step.icon className="h-5 w-5" />
                            </div>
                            <span className={`text-xs font-medium ${currentStep >= step.id ? 'text-unido-blue' : 'text-gray-400'}`}>
                                {step.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-6 min-h-[400px]">
                {currentStep === 1 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Document Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-unido-blue focus:ring-1 focus:ring-unido-blue"
                                placeholder="e.g., Annual Coffee Production Report 2024"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                            <select
                                value={formData.type}
                                onChange={e => setFormData({ ...formData, type: e.target.value })}
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-unido-blue focus:ring-1 focus:ring-unido-blue"
                            >
                                <option>Report</option>
                                <option>Data Set</option>
                                <option>Policy Brief</option>
                                <option>Case Study</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                rows={4}
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-unido-blue focus:ring-1 focus:ring-unido-blue"
                                placeholder="Briefly describe the contents and key findings..."
                            />
                        </div>
                    </motion.div>
                )}

                {currentStep === 2 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col items-center justify-center h-full py-10">
                        <div className="w-full max-w-md border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:border-unido-blue hover:bg-blue-50 transition-colors cursor-pointer">
                            <div className="h-16 w-16 bg-blue-100 text-unido-blue rounded-full flex items-center justify-center mx-auto mb-4">
                                <UploadCloud className="h-8 w-8" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">Click to upload or drag and drop</h3>
                            <p className="text-sm text-gray-500 mb-4">PDF, DOCX, or XLSX (Max 10MB)</p>
                            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                Select File
                            </button>
                        </div>
                    </motion.div>
                )}

                {currentStep === 3 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Review Summary</h3>
                        <div className="bg-gray-50 rounded-lg p-6 space-y-4 border border-gray-100">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Title</span>
                                <span className="text-sm font-medium text-gray-900">{formData.title || 'Untitled'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Type</span>
                                <span className="text-sm font-medium text-gray-900">{formData.type}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">File Status</span>
                                <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                                    <Check className="h-4 w-4" /> Ready to upload
                                </span>
                            </div>
                        </div>
                        <div className="mt-6 p-4 bg-blue-50 text-blue-800 text-sm rounded-lg border border-blue-100 flex gap-3">
                            <Info className="h-5 w-5 shrink-0" />
                            <p>Your submission will be reviewed by the ACT Staff before being published to the Knowledge Base. This process usually takes 24-48 hours.</p>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Actions */}
            <div className="flex justify-between">
                <button
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ArrowLeft className="h-4 w-4" /> Back
                </button>

                {currentStep < 3 ? (
                    <button
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-unido-blue text-white font-medium hover:bg-blue-700 shadow-sm"
                    >
                        Next Step <ArrowRight className="h-4 w-4" />
                    </button>
                ) : (
                    <button
                        onClick={handleSubmit}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 shadow-sm"
                    >
                        Submit Findings <Check className="h-4 w-4" />
                    </button>
                )}
            </div>
        </div>
    );
}
