"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  imageUrl: string;
  isFeatured: boolean;
  tags: string[];
}

const NewsLatestPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState<NewsArticle[]>([
    {
      id: 1,
      title: 'Retirement Scheme Records 15% Growth in Q3 2024',
      excerpt: 'Our retirement benefits scheme has achieved significant growth with a 15% increase in member contributions and investment returns.',
      content: 'Full article content here...',
      author: 'Jane Smith',
      date: '2024-10-15',
      category: 'scheme-updates',
      readTime: '5 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: true,
      tags: ['Growth', 'Investment', 'Membership']
    },
    {
      id: 2,
      title: 'New ESG Investment Fund Launched',
      excerpt: 'Introducing our new Sustainable Future Fund focused on environmental, social, and governance investments.',
      content: 'Full article content here...',
      author: 'John Doe',
      date: '2024-10-10',
      category: 'investment',
      readTime: '4 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: true,
      tags: ['ESG', 'Sustainability', 'New Fund']
    },
    {
      id: 3,
      title: 'Tax Benefits for Retirement Contributions Increased',
      excerpt: 'Government announces enhanced tax incentives for retirement savings, providing up to 30% additional benefits.',
      content: 'Full article content here...',
      author: 'Robert Johnson',
      date: '2024-10-05',
      category: 'policy',
      readTime: '6 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: false,
      tags: ['Tax', 'Government', 'Benefits']
    },
    {
      id: 4,
      title: 'Market Analysis: Q4 2024 Investment Outlook',
      excerpt: 'Expert analysis of market trends and investment opportunities for the coming quarter.',
      content: 'Full article content here...',
      author: 'Sarah Williams',
      date: '2024-09-28',
      category: 'market',
      readTime: '8 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: false,
      tags: ['Market', 'Analysis', 'Outlook']
    },
    {
      id: 5,
      title: 'Member Success Story: Early Retirement Achieved',
      excerpt: 'Learn how John M. achieved financial independence and early retirement through disciplined savings.',
      content: 'Full article content here...',
      author: 'Michael Chen',
      date: '2024-09-20',
      category: 'member-stories',
      readTime: '7 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: true,
      tags: ['Success', 'Retirement', 'Planning']
    },
    {
      id: 6,
      title: 'Digital Platform Upgrade: New Features Added',
      excerpt: 'Our online portal gets a major upgrade with enhanced features for better member experience.',
      content: 'Full article content here...',
      author: 'Tech Team',
      date: '2024-09-15',
      category: 'tech',
      readTime: '3 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: false,
      tags: ['Technology', 'Platform', 'Update']
    },
    {
      id: 7,
      title: 'Retirement Planning Workshop Series Announced',
      excerpt: 'Join our free workshops on retirement planning, investment strategies, and wealth management.',
      content: 'Full article content here...',
      author: 'Education Team',
      date: '2024-09-10',
      category: 'events',
      readTime: '4 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: false,
      tags: ['Workshop', 'Education', 'Planning']
    },
    {
      id: 8,
      title: 'Inflation Protection Strategies for Retirees',
      excerpt: 'How to protect your retirement savings from inflation and maintain purchasing power.',
      content: 'Full article content here...',
      author: 'Financial Experts',
      date: '2024-09-05',
      category: 'financial-advice',
      readTime: '6 min read',
      imageUrl: '/api/placeholder/400/250',
      isFeatured: true,
      tags: ['Inflation', 'Protection', 'Strategy']
    }
  ]);

  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>(articles);

  const categories = [
    { id: 'all', name: 'All News', count: articles.length },
    { id: 'scheme-updates', name: 'Scheme Updates', count: articles.filter(a => a.category === 'scheme-updates').length },
    { id: 'investment', name: 'Investment', count: articles.filter(a => a.category === 'investment').length },
    { id: 'policy', name: 'Policy', count: articles.filter(a => a.category === 'policy').length },
    { id: 'market', name: 'Market Analysis', count: articles.filter(a => a.category === 'market').length },
    { id: 'member-stories', name: 'Member Stories', count: articles.filter(a => a.category === 'member-stories').length },
    { id: 'financial-advice', name: 'Financial Advice', count: articles.filter(a => a.category === 'financial-advice').length },
    { id: 'events', name: 'Events', count: articles.filter(a => a.category === 'events').length },
    { id: 'tech', name: 'Technology', count: articles.filter(a => a.category === 'tech').length }
  ];

  const featuredArticles = articles.filter(article => article.isFeatured);
  const regularArticles = articles.filter(article => !article.isFeatured);

  useEffect(() => {
    let filtered = articles;

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredArticles(filtered);
  }, [selectedCategory, searchQuery, articles]);

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-6">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <span className="text-white font-semibold">Latest News & Updates</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Stay Informed About Your <span className="text-orange-400">Retirement</span>
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Get the latest updates on our retirement scheme, investment insights, market trends, 
                and financial planning tips to secure your future.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search news, articles, or topics..."
                    className="w-full px-6 py-4 rounded-2xl border-0 bg-white/90 backdrop-blur-sm text-blue-900 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white"
                  />
                  <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="py-6 bg-white border-b border-blue-100 sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-md'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                {category.name}
                <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                  selectedCategory === category.id
                    ? 'bg-white/30'
                    : 'bg-blue-200 text-blue-700'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Featured Articles */}
        {selectedCategory === 'all' && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-blue-950">Featured Stories</h2>
              <div className="hidden md:flex items-center gap-2 text-blue-600">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                <span>Latest & Most Important</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border border-blue-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-64 md:h-72 bg-linear-to-r from-blue-400 to-blue-600">
                    {/* Placeholder for image - in real app, use next/image */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-center p-8">
                        <div className="text-4xl mb-4">📰</div>
                        <p className="text-lg opacity-90">{article.title}</p>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-orange-500 text-white text-sm font-medium rounded-full">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 md:p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                        {article.category.replace('-', ' ')}
                      </span>
                      <span className="text-blue-500 text-sm">{article.readTime}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-blue-950 mb-3">
                      <Link href={`/news/${article.id}`} className="hover:text-blue-600 transition-colors">
                        {article.title}
                      </Link>
                    </h3>
                    
                    <p className="text-blue-700 mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-linear-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-medium">
                          {article.author.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-blue-900">{article.author}</p>
                          <p className="text-sm text-blue-500">{formatDate(article.date)}</p>
                        </div>
                      </div>
                      
                      <Link
                        href={`/news/${article.id}`}
                        className="px-5 py-2 bg-linear-to-r from-blue-50 to-blue-100 text-blue-700 font-medium rounded-full hover:from-blue-100 hover:to-blue-200 transition-all duration-300 flex items-center gap-2"
                      >
                        Read More
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* All Articles */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-blue-950">
              {selectedCategory === 'all' ? 'Latest Articles' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-blue-600">
              Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
            </p>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-xl shadow-md border border-blue-50 hover:shadow-lg hover:border-blue-200 transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-48 bg-linear-to-r from-blue-300 to-blue-500">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-center p-6">
                        <div className="text-3xl mb-2">📊</div>
                        <p className="text-sm opacity-90 line-clamp-2">{article.title}</p>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-medium rounded">
                        {article.category.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-blue-500 text-xs font-medium">{formatDate(article.date)}</span>
                      <span className="text-blue-400 text-xs">•</span>
                      <span className="text-blue-500 text-xs">{article.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-blue-950 mb-3 line-clamp-2">
                      <Link href={`/news/${article.id}`} className="hover:text-blue-600 transition-colors">
                        {article.title}
                      </Link>
                    </h3>
                    
                    <p className="text-blue-700 text-sm mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-linear-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium">
                          {article.author.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm text-blue-700">{article.author}</span>
                      </div>
                      
                      <Link
                        href={`/news/${article.id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                      >
                        Read
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-950 mb-3">No Articles Found</h3>
              <p className="text-blue-600 max-w-md mx-auto mb-8">
                We couldn't find any articles matching your search. Try different keywords or browse all categories.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-6 py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white font-medium rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
              >
                View All Articles
              </button>
            </div>
          )}
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-20 bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 rounded-2xl p-8 md:p-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-linear-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-4">
              Stay Updated with Our Newsletter
            </h2>
            
            <p className="text-blue-100 mb-8 text-lg">
              Get the latest retirement insights, investment tips, and scheme updates delivered directly to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl border-0 bg-white/10 backdrop-blur-sm text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button className="px-8 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white font-medium rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 whitespace-nowrap">
                Subscribe
              </button>
            </div>
            
            <p className="text-blue-200 text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-blue-950 mb-8 text-center">Explore More</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/resources/guides"
              className="p-6 bg-linear-to-br from-blue-50 to-white rounded-xl border border-blue-100 hover:border-blue-300 transition-all duration-300 group"
            >
              <div className="w-12 h-12 mb-4 bg-linear-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-2">Investment Guides</h3>
              <p className="text-blue-700">
                Comprehensive guides on retirement planning and investment strategies.
              </p>
            </Link>
            
            <Link
              href="/calculator"
              className="p-6 bg-linear-to-br from-blue-50 to-white rounded-xl border border-blue-100 hover:border-blue-300 transition-all duration-300 group"
            >
              <div className="w-12 h-12 mb-4 bg-linear-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-2">Retirement Calculator</h3>
              <p className="text-blue-700">
                Calculate your retirement needs and plan your savings strategy.
              </p>
            </Link>
            
            <Link
              href="/contact"
              className="p-6 bg-linear-to-br from-blue-50 to-white rounded-xl border border-blue-100 hover:border-blue-300 transition-all duration-300 group"
            >
              <div className="w-12 h-12 mb-4 bg-linear-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-2">Talk to an Advisor</h3>
              <p className="text-blue-700">
                Get personalized advice from our retirement planning experts.
              </p>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-linear-to-r from-blue-50 to-blue-100 py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-950 mb-4">
            Have Questions About Our News?
          </h2>
          <p className="text-blue-700 text-lg mb-8 max-w-2xl mx-auto">
            Our team is here to help you understand the latest developments and how they affect your retirement plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-linear-to-r from-blue-600 to-blue-700 text-white font-medium rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
            >
              Contact Support
            </Link>
            <Link
              href="/faq"
              className="px-8 py-4 bg-white text-blue-700 font-medium rounded-full border border-blue-300 hover:bg-blue-50 transition-all duration-300"
            >
              Visit FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsLatestPage;