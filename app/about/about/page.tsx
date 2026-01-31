"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPage() {
  const sections = [
    {
      id: 'mission',
      title: 'Our Mission',
      description: 'Discover our purpose, vision, and core values that drive everything we do.',
      icon: '🎯',
      color: 'from-blue-500 to-blue-600',
      features: ['Vision Statement', 'Core Values', 'Company Purpose']
    },
    {
      id: 'team',
      title: 'Our Team',
      description: 'Meet the dedicated professionals behind our success and expertise.',
      icon: '👥',
      color: 'from-orange-500 to-orange-600',
      features: ['Leadership Team', 'Expert Advisors', 'Department Heads']
    },
    {
      id: 'history',
      title: 'Our History',
      description: 'Explore our journey from humble beginnings to industry leadership.',
      icon: '📜',
      color: 'from-purple-500 to-purple-600',
      features: ['Timeline', 'Milestones', 'Growth Story']
    },
    {
      id: 'awards',
      title: 'Awards',
      description: 'See our recognitions, certifications, and industry accolades.',
      icon: '🏆',
      color: 'from-green-500 to-green-600',
      features: ['Industry Awards', 'Certifications', 'Recognition']
    }
  ];

  const stats = [
    { value: '25+', label: 'Years Experience', icon: '📅' },
    { value: '15K+', label: 'Happy Members', icon: '👥' },
    { value: '98%', label: 'Satisfaction', icon: '⭐' },
    { value: 'A+', label: 'Rating', icon: '📈' }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-linear-to-r from-blue-900 via-blue-800 to-blue-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-6"
            >
              <span className="text-white font-semibold">About Us</span>
            </motion.div>
            
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Your Trusted <span className="text-orange-400">Retirement</span> Partner
            </motion.h1>
            
            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              For over two decades, we've been dedicated to securing futures and creating 
              lasting financial security for thousands of individuals and families across the region.
            </motion.p>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-1/4 left-10 w-24 h-24 bg-orange-500/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"
        />
      </section>

      {/* Stats Section */}
      <section className="py-8 md:py-12 -mt-8 md:-mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100 text-center group"
              >
                {/* Icon */}
                <div className="text-3xl md:text-4xl mb-2 md:mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                
                {/* Value */}
                <div className="text-2xl md:text-3xl font-bold text-blue-950 mb-1">
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="text-blue-700 font-semibold text-sm md:text-base">
                  {stat.label}
                </div>
                
                {/* Decorative Line */}
                <div className="mt-3 md:mt-4 h-1 w-12 md:w-16 mx-auto bg-linear-to-r from-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-950 mb-4">
              Explore Our <span className="text-orange-500">Story</span>
            </h2>
            <p className="text-lg md:text-xl text-blue-700/80 max-w-2xl mx-auto">
              Learn more about who we are, what we stand for, and how we can help secure your future.
            </p>
          </motion.div>

          {/* Sections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {sections.map((section, idx) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Link href={`/about/${section.id}`}>
                  <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 h-full overflow-hidden relative">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-linear-to-br ${section.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                    
                    {/* Icon */}
                    <div className={`relative p-3 md:p-4 rounded-xl bg-linear-to-br ${section.color} w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-white text-xl md:text-2xl">
                        {section.icon}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h3 className="relative text-xl md:text-2xl font-bold text-blue-950 mb-2 md:mb-3 group-hover:text-blue-800 transition-colors duration-300">
                      {section.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="relative text-blue-700/80 text-sm md:text-base mb-4 md:mb-6">
                      {section.description}
                    </p>
                    
                    {/* Features */}
                    <div className="relative space-y-1.5 md:space-y-2 mb-6 md:mb-8">
                      {section.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          className="flex items-center gap-2 md:gap-3"
                        >
                          <div className="p-0.5 rounded-full bg-green-100">
                            <svg className="w-3 h-3 md:w-4 md:h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-blue-700 text-sm md:text-base">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* CTA */}
                    <div className="relative flex items-center justify-between pt-4 md:pt-6 border-t border-blue-100">
                      <span className="text-blue-600 font-semibold text-sm md:text-base group-hover:text-blue-800 transition-colors duration-300">
                        Explore Section
                      </span>
                      <div className="p-1.5 md:p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-800 transition-all duration-300">
                        <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </div>
                    </div>

                    {/* Corner Accent */}
                    <div className={`absolute top-0 right-0 w-16 h-16 bg-linear-to-bl ${section.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-tr-2xl`} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-linear-to-r from-blue-900 to-blue-950" />
            
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '60px 60px'
              }} />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 md:p-12 text-center text-white">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">
                Ready to Start Your Retirement Journey?
              </h3>
              <p className="text-blue-200 mb-6 md:mb-8 max-w-2xl mx-auto text-base md:text-lg">
                Join our community of satisfied members and secure your financial future today.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                <Link href="/member-form">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 md:px-8 md:py-4 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300 text-sm md:text-base"
                  >
                    Become a Member
                  </motion.button>
                </Link>
                
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 md:px-8 md:py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 text-sm md:text-base"
                  >
                    Contact Us
                  </motion.button>
                </Link>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 w-40 h-40 border border-white/10 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -left-20 w-40 h-40 border border-white/10 rounded-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Bottom Gradient */}
      <div className="h-32 bg-linear-to-t from-blue-50 to-transparent" />
    </div>
  );
}