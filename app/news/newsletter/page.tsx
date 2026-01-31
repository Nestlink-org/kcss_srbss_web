"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface NewsletterIssue {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  featured: boolean;
  readTime: string;
}

const NewsNewsletterPage = () => {
  const [email, setEmail] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);

  const newsletterIssues: NewsletterIssue[] = [
    {
      id: 1,
      title: 'Market Update: Q4 2024 Investment Outlook',
      description: 'Analyzing market trends, inflation concerns, and investment opportunities for the coming quarter.',
      date: '2024-10-15',
      category: 'market-update',
      featured: true,
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Retirement Planning: The 2024 Tax Changes You Need to Know',
      description: 'New tax laws affecting retirement contributions, withdrawals, and estate planning.',
      date: '2024-10-08',
      category: 'tax-planning',
      featured: true,
      readTime: '4 min read'
    },
    {
      id: 3,
      title: 'Portfolio Diversification Strategies for Volatile Markets',
      description: 'How to protect and grow your retirement savings during market uncertainty.',
      date: '2024-10-01',
      category: 'investment',
      featured: false,
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Healthcare Costs in Retirement: Planning Guide',
      description: 'Understanding and preparing for medical expenses in your retirement years.',
      date: '2024-09-24',
      category: 'healthcare',
      featured: false,
      readTime: '7 min read'
    },
    {
      id: 5,
      title: 'Social Security Optimization Strategies',
      description: 'When to claim benefits and how to maximize your Social Security income.',
      date: '2024-09-17',
      category: 'social-security',
      featured: true,
      readTime: '5 min read'
    },
    {
      id: 6,
      title: 'Estate Planning Essentials for Retirement',
      description: 'Protecting your assets and ensuring your legacy is preserved.',
      date: '2024-09-10',
      category: 'estate-planning',
      featured: false,
      readTime: '8 min read'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Issues', count: newsletterIssues.length },
    { id: 'market-update', name: 'Market Updates', count: newsletterIssues.filter(n => n.category === 'market-update').length },
    { id: 'tax-planning', name: 'Tax Planning', count: newsletterIssues.filter(n => n.category === 'tax-planning').length },
    { id: 'investment', name: 'Investment', count: newsletterIssues.filter(n => n.category === 'investment').length },
    { id: 'healthcare', name: 'Healthcare', count: newsletterIssues.filter(n => n.category === 'healthcare').length },
    { id: 'social-security', name: 'Social Security', count: newsletterIssues.filter(n => n.category === 'social-security').length },
    { id: 'estate-planning', name: 'Estate Planning', count: newsletterIssues.filter(n => n.category === 'estate-planning').length }
  ];

  const filteredIssues = selectedCategory === 'all' 
    ? newsletterIssues 
    : newsletterIssues.filter(issue => issue.category === selectedCategory);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setSubscriptionLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubscribed(true);
    setSubscriptionLoading(false);
    setEmail('');
  };

  return (
    <div className="min-h-screen dbg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Header */}
      <div className="dbg-linear-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full dbg-linear-to-r from-orange-500 to-orange-600 mb-6">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-white font-semibold">Retirement Newsletter</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Stay Informed About Your <span className="text-orange-400">Retirement</span>
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Get expert insights, market updates, and retirement planning tips delivered directly to your inbox.
              </p>

              {/* Subscription Form */}
              {!isSubscribed ? (
                <motion.form
                  onSubmit={handleSubscribe}
                  className="max-w-md mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 px-6 py-4 rounded-xl border-0 bg-white/10 backdrop-blur-sm text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/20"
                      required
                    />
                    <button
                      type="submit"
                      disabled={subscriptionLoading}
                      className={`px-8 py-4 rounded-xl font-medium transition-all duration-300 ${
                        subscriptionLoading
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'dbg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
                      } text-white`}
                    >
                      {subscriptionLoading ? 'Subscribing...' : 'Subscribe Free'}
                    </button>
                  </div>
                  <p className="text-blue-200 text-sm mt-3">
                    Join 10,000+ members receiving weekly retirement insights
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-md mx-auto p-6 bg-green-500/20 backdrop-blur-sm rounded-2xl border border-green-500/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">Successfully Subscribed!</h3>
                      <p className="text-blue-100 text-sm">
                        Check your email to confirm your subscription
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Newsletter Benefits */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-blue-950 mb-8 text-center">
            What You'll Receive
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
              <div className="w-12 h-12 mb-4 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-blue-950 mb-2">Expert Analysis</h3>
              <p className="text-blue-700">
                Weekly insights from retirement planning experts and financial advisors
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
              <div className="w-12 h-12 mb-4 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="font-bold text-blue-950 mb-2">Market Updates</h3>
              <p className="text-blue-700">
                Regular updates on market trends and investment opportunities
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
              <div className="w-12 h-12 mb-4 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-blue-950 mb-2">Timely Tips</h3>
              <p className="text-blue-700">
                Practical advice for retirement planning, savings, and investment strategies
              </p>
            </div>
          </div>
        </div>

        {/* Past Issues */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-blue-950 mb-2">Past Newsletters</h2>
              <p className="text-blue-700">
                Browse our collection of past issues
              </p>
            </div>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'dbg-linear-to-r from-blue-600 to-blue-700 text-white'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  {category.name}
                  <span className="ml-1 text-xs opacity-75">({category.count})</span>
                </button>
              ))}
            </div>
          </div>

          {filteredIssues.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredIssues.map((issue) => (
                <motion.div
                  key={issue.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl shadow-md border border-blue-100 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-3">
                          {issue.category.replace('-', ' ')}
                        </span>
                        {issue.featured && (
                          <span className="ml-2 inline-block px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      <span className="text-blue-600 text-sm">{issue.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-blue-950 mb-3">
                      {issue.title}
                    </h3>
                    
                    <p className="text-blue-700 mb-6">
                      {issue.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-blue-600 text-sm">
                        Published on {formatDate(issue.date)}
                      </div>
                      <button className="px-4 py-2 bg-blue-50 text-blue-700 font-medium rounded-lg hover:bg-blue-100 transition-colors">
                        Read Issue
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border border-blue-100">
              <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-950 mb-3">No Issues Found</h3>
              <p className="text-blue-600 max-w-md mx-auto mb-8">
                There are no newsletter issues in this category. Try selecting a different category.
              </p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="px-6 py-3 dbg-linear-to-r from-blue-600 to-blue-700 text-white font-medium rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
              >
                View All Issues
              </button>
            </div>
          )}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-950 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            {[
              {
                q: 'How often will I receive the newsletter?',
                a: 'We send our newsletter every Wednesday morning with the latest retirement insights and market updates.'
              },
              {
                q: 'Is the newsletter free?',
                a: 'Yes, our retirement newsletter is completely free for all members and subscribers.'
              },
              {
                q: 'Can I unsubscribe at any time?',
                a: 'Absolutely. Every email includes an unsubscribe link, and you can unsubscribe at any time with one click.'
              },
              {
                q: 'Will my email be shared with third parties?',
                a: 'No. We value your privacy and will never share your email address with third parties.'
              },
              {
                q: 'Can I access past newsletter issues?',
                a: 'Yes, all past issues are available on this page for you to browse and read at any time.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl border border-blue-100 p-6">
                <h3 className="font-bold text-blue-950 mb-2">{faq.q}</h3>
                <p className="text-blue-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 dbg-linear-to-r from-blue-900 via-blue-800 to-blue-900 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 dbg-linear-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            
            <p className="text-blue-100 text-lg mb-8">
              Join thousands of members who are already receiving expert retirement insights every week.
            </p>
            
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-6 py-4 rounded-xl border-0 bg-white/10 backdrop-blur-sm text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/20"
                    required
                  />
                  <button
                    type="submit"
                    disabled={subscriptionLoading}
                    className={`px-8 py-4 rounded-xl font-medium transition-all duration-300 ${
                      subscriptionLoading
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'dbg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
                    } text-white`}
                  >
                    {subscriptionLoading ? 'Subscribing...' : 'Subscribe Now'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="max-w-md mx-auto p-6 bg-green-500/20 backdrop-blur-sm rounded-2xl border border-green-500/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">You're Subscribed!</h3>
                    <p className="text-blue-100 text-sm">
                      Thank you for joining our newsletter community
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap gap-6 justify-center">
            <Link href="/privacy" className="text-blue-600 hover:text-blue-800 font-medium">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-blue-600 hover:text-blue-800 font-medium">
              Terms of Service
            </Link>
            <Link href="/contact" className="text-blue-600 hover:text-blue-800 font-medium">
              Contact Us
            </Link>
            <Link href="/unsubscribe" className="text-blue-600 hover:text-blue-800 font-medium">
              Unsubscribe
            </Link>
          </div>
          <p className="text-blue-500 text-sm mt-4">
            © 2024 Retirement Scheme. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsNewsletterPage;