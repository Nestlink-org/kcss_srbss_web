"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Search, Download, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const DigitizedFormsPage = () => {
  const [selectedForm, setSelectedForm] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Form screenshots data
  const formScreenshots = [
    {
      id: 1,
      title: 'Member Registration Form',
      description: 'Online member registration portal for new applicants',
      filename: 'Jela.png',
      date: '2024-01-15',
      size: '2.4 MB',
      category: 'Registration'
    },
    {
      id: 2,
      title: 'Contribution Submission',
      description: 'Monthly contribution upload and processing interface',
      filename: 'contribution-form.png',
      date: '2024-01-10',
      size: '1.8 MB',
      category: 'Contributions'
    },
    {
      id: 3,
      title: 'Beneficiary Update Form',
      description: 'Beneficiary nomination and update screen',
      filename: 'beneficiary-form.png',
      date: '2024-01-05',
      size: '2.1 MB',
      category: 'Beneficiaries'
    },
    {
      id: 4,
      title: 'Investment Selection',
      description: 'Fund selection and investment preferences interface',
      filename: 'investment-form.png',
      date: '2024-01-03',
      size: '2.7 MB',
      category: 'Investments'
    },
    {
      id: 5,
      title: 'Withdrawal Request',
      description: 'Withdrawal application and processing system',
      filename: 'withdrawal-form.png',
      date: '2023-12-28',
      size: '2.3 MB',
      category: 'Withdrawals'
    },
    {
      id: 6,
      title: 'Statement Request',
      description: 'Online statement generation and download portal',
      filename: 'statement-form.png',
      date: '2023-12-25',
      size: '1.9 MB',
      category: 'Statements'
    }
  ];

  // Function to handle screenshot navigation
  const nextForm = () => {
    setSelectedForm((prev) => (prev + 1) % formScreenshots.length);
  };

  const prevForm = () => {
    setSelectedForm((prev) => (prev - 1 + formScreenshots.length) % formScreenshots.length);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-600 to-blue-700 mb-6">
                <span className="text-white font-semibold">Digital Transformation</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Digitized <span className="text-orange-400">Online Forms</span>
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Experience the convenience of our fully digitized pension administration system. 
                Browse through screenshots of our online forms and see how we've simplified the process.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Stats Overview */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                <div className="text-3xl font-bold text-blue-900 mb-2">6</div>
                <div className="text-blue-600 font-medium">Digital Forms</div>
                <div className="text-sm text-blue-500 mt-1">Fully digitized</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                <div className="text-3xl font-bold text-blue-900 mb-2">100%</div>
                <div className="text-blue-600 font-medium">Paperless</div>
                <div className="text-sm text-blue-500 mt-1">No physical forms</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                <div className="text-3xl font-bold text-blue-900 mb-2">24/7</div>
                <div className="text-blue-600 font-medium">Accessibility</div>
                <div className="text-sm text-blue-500 mt-1">Available anytime</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                <div className="text-3xl font-bold text-blue-900 mb-2">Instant</div>
                <div className="text-blue-600 font-medium">Processing</div>
                <div className="text-sm text-blue-500 mt-1">Real-time updates</div>
              </div>
            </div>
          </motion.div>

          {/* Main Screenshot Display */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <div className="bg-linear-to-br from-white to-blue-50 rounded-3xl shadow-xl border border-blue-200 overflow-hidden">
              {/* Screenshot Header */}
              <div className="p-6 bg-linear-to-r from-blue-800 to-blue-900">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {formScreenshots[selectedForm].title}
                    </h2>
                    <p className="text-blue-200 mt-1">
                      {formScreenshots[selectedForm].description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                      {formScreenshots[selectedForm].category}
                    </span>
                    <span className="text-blue-300 text-sm">
                      {formScreenshots[selectedForm].date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Screenshot Container */}
              <div className="p-8">
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden border-2 border-gray-800">
                  {/* Browser Mockup */}
                  <div className="bg-gray-800 p-4 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="flex-1 bg-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm">
                        https://portal.srbs.or.ke/forms/{formScreenshots[selectedForm].filename}
                      </div>
                      <Search className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>

                  {/* Main Screenshot */}
                  <div 
                    className={`relative h-125 bg-white cursor-zoom-in transition-all duration-300 ${
                      isZoomed ? 'scale-105' : ''
                    }`}
                    onClick={() => setIsZoomed(!isZoomed)}
                  >
                    <Image
                      src={`/${formScreenshots[selectedForm].filename}`}
                      alt={formScreenshots[selectedForm].title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1200px) 100vw, 1200px"
                    />
                    
                    {/* Zoom Overlay */}
                    {isZoomed && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-white text-sm bg-black/70 px-4 py-2 rounded-full">
                          Click to zoom out • Use arrow keys to navigate
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center justify-between mt-8">
                  <button
                    onClick={prevForm}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-blue-50 to-blue-100 text-blue-700 font-medium hover:from-blue-100 hover:to-blue-200 transition-all duration-300 border border-blue-200"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Previous Form
                  </button>
                  
                  <div className="text-blue-600 font-medium">
                    {selectedForm + 1} of {formScreenshots.length}
                  </div>
                  
                  <button
                    onClick={nextForm}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-blue-600 to-blue-700 text-white font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                  >
                    Next Form
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* All Forms Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">All Digitized Forms</h3>
              <p className="text-blue-600">
                Browse through all available online forms in our digital system
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {formScreenshots.map((form, index) => (
                <motion.div
                  key={form.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className={`bg-white rounded-2xl shadow-sm border-2 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group ${
                    selectedForm === index 
                      ? 'border-blue-500 ring-2 ring-blue-500 ring-opacity-30' 
                      : 'border-blue-100 hover:border-blue-300'
                  }`}
                  onClick={() => setSelectedForm(index)}
                >
                  {/* Thumbnail */}
                  <div className="relative h-48 bg-linear-to-br from-blue-50 to-gray-100">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-4/5 h-32 bg-white rounded-lg shadow-inner border border-gray-200 overflow-hidden">
                        <div className="absolute inset-0 bg-linear-to-br from-blue-100/50 to-white flex items-center justify-center">
                          <div className="text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                              <ExternalLink className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="text-sm font-medium text-blue-700">
                              Preview
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Selection Indicator */}
                    {selectedForm === index && (
                      <div className="absolute top-4 right-4 w-3 h-3 bg-blue-500 rounded-full ring-4 ring-blue-500/20"></div>
                    )}
                  </div>

                  {/* Form Info */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                        {form.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {form.size}
                      </span>
                    </div>
                    
                    <h4 className="font-bold text-blue-900 mb-2 group-hover:text-blue-700 transition-colors">
                      {form.title}
                    </h4>
                    
                    <p className="text-sm text-blue-600 mb-4">
                      {form.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Updated: {form.date}
                      </span>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        View
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Features Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-16"
          >
            <div className="bg-linear-to-r from-blue-50 to-white rounded-3xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
                Benefits of Our Digital Forms
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-blue-900 mb-2">Error Reduction</h4>
                  <p className="text-blue-600">
                    Automated validation minimizes errors and ensures accurate data submission
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-blue-900 mb-2">Faster Processing</h4>
                  <p className="text-blue-600">
                    Real-time submission and instant acknowledgment of form receipt
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-linear-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-blue-900 mb-2">Secure & Encrypted</h4>
                  <p className="text-blue-600">
                    Bank-level security with end-to-end encryption for all form submissions
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-12 text-center"
          >
            <div className="bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 rounded-3xl p-10">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Experience Digital Convenience?
              </h3>
              <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                Access our full digital portal to submit forms, track applications, and manage your pension account online.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="http://173.212.217.254:5050/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white font-medium rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Go to Service Portal
                  <ExternalLink className="inline-block ml-2 w-5 h-5" />
                </a>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20">
                  View Documentation
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Keyboard Shortcuts Help */}
      <div className="fixed bottom-6 right-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200">
          <div className="text-sm text-gray-600 mb-2 font-medium">Navigation Tips</div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <kbd className="px-2 py-1 bg-gray-100 rounded">←</kbd>
              <span>Previous</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-2 py-1 bg-gray-100 rounded">→</kbd>
              <span>Next</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-2 py-1 bg-gray-100 rounded">Click</kbd>
              <span>Zoom</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitizedFormsPage;