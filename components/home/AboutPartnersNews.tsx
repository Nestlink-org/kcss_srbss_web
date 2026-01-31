"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Target,
  Shield,
  TrendingUp,
  Users,
  Award,
  ChevronRight,
  Calendar,
  User,
  ArrowRight,
  Star,
  BarChart3,
  Clock,
  CheckCircle,
  Newspaper,
  MessageSquare
} from 'lucide-react';

const AboutPartnersNews = () => {
  return (
    <section className="py-20 bg-linear-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        
        {/* Quick About Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-500 to-blue-600 mb-4">
              <Target className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">Who We Are</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4">
              Your Trusted <span className="text-orange-500">Retirement</span> Partner
            </h2>
            <p className="text-xl text-blue-700/80 max-w-3xl mx-auto">
              We've been securing futures and building financial legacies for almost a decade
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Stats & Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="aspect-4/3 bg-linear-to-br from-blue-600 to-blue-800">
                  {/* This would be your about image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <Users className="w-16 h-16 mx-auto mb-4 opacity-80" />
                      <h3 className="text-2xl font-bold mb-2">Trusted by Thousands</h3>
                      <p className="text-blue-100">Professional retirement planning since 2007</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating Stats Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-2xl border border-blue-100 max-w-xs"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-linear-to-r from-orange-500 to-orange-600">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-blue-950">9+</div>
                      <div className="text-blue-600 font-semibold">Years Excellence</div>
                      <div className="text-blue-500 text-sm mt-1">Award-winning service</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { value: "500+", label: "Happy Members", icon: Users },
                  { value: "98%", label: "Satisfaction", icon: Star },
                  { value: "A+", label: "Rating", icon: BarChart3 }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * idx }}
                    className="text-center p-4 rounded-xl bg-white border border-blue-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <stat.icon className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-950">{stat.value}</div>
                    <div className="text-sm text-blue-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 mb-4">
                  <Shield className="w-4 h-4" />
                  <span className="font-semibold">Secure & Trusted</span>
                </div>

                <h3 className="text-3xl font-bold text-blue-950">
                  Building Financial Security for Your Golden Years
                </h3>

                <p className="text-blue-700/80 leading-relaxed">
                  We specialize in creating comprehensive retirement benefit schemes that 
                  ensure financial stability and peace of mind. Our expert team combines 
                  years of experience with innovative solutions to help you achieve your 
                  retirement goals.
                </p>

                <div className="space-y-4">
                  {[
                    "Personalized retirement planning",
                    "Investment strategies",
                    "Regular portfolio reviews",
                    "24/7 digital access to your funds",
                    "Expert financial advisory",
                    "Secure fund management"
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * idx }}
                      className="flex items-center gap-3"
                    >
                      <div className="p-1.5 rounded-full bg-green-100">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-blue-800">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Link href="/about/about">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300"
                    >
                      Learn More About Us
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 hover:bg-blue-50 font-semibold transition-all duration-300"
                    >
                      Get Free Consultation
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Partners Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-600 to-blue-700 mb-4">
              <Users className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">Our Partners</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4">
            Service Providers and  <span className="text-orange-500">Partners</span>
            </h2>
            <p className="text-xl text-blue-700/80 max-w-3xl mx-auto">
              We collaborate with industry leaders to provide you with the best financial solutions
            </p>
          </motion.div>

          {/* Sliding Logos Container */}
          {/* Sliding Partners Container */}
            <div className="relative overflow-hidden py-8">
              {/* Gradient overlays */}
              <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-white to-transparent z-10" />
              <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-white to-transparent z-10" />

              {/* Seamless Sliding Partners */}
                <div className="relative overflow-hidden py-8">
                  {/* Gradient overlays */}
                  <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-white to-transparent z-10" />
                  <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-white to-transparent z-10" />

                  <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 25,
                      ease: "linear",
                    }}
                    className="flex gap-12 items-center w-max"
                  >
                    {[
                      { src: "/zamara.png", role: "Admin" },
                      { src: "/oldmutual.png", role: "Fund Manager" },
                      { src: "/nestlinkdark.png", role: "Development" },
                      { src: "/ica.png", role: "Approved Issuer" },
                      { src: "/stanbic.png", role: "Custodian" },
                    ]
                      .concat([
                        { src: "/zamara.png", role: "Admin" },
                        { src: "/oldmutual.png", role: "Fund Manager" },
                        { src: "/nestlinkdark.png", role: "Development" },
                        { src: "/ica.png", role: "Approved Issuer" },
                        { src: "/stanbic.png", role: "Custodian" },
                      ])
                      .map((partner, idx) => (
                        <div
                          key={idx}
                          className="shrink-0 w-48 h-36 rounded-2xl bg-white border border-blue-100 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center p-4 text-center"
                        >
                          <Image
                            src={partner.src}
                            alt=""
                            width={120}
                            height={60}
                            className="object-contain mb-2"
                          />

                          <div className="font-semibold text-blue-950 text-sm">
                     
                          </div>

                          <div className="text-xs text-blue-600 mt-0.5">
                            {partner.role}
                          </div>
                        </div>
                      ))}
                  </motion.div>
                </div>


            </div>

        </div>

        {/* Latest News Section */}
            <div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-4">
              <Newspaper className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">Latest News</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4">
              Stay Updated with <span className="text-orange-500">Latest</span> News
            </h2>
            <p className="text-xl text-blue-700/80 max-w-3xl mx-auto">
              Get insights, updates, and important announcements from the retirement benefits industry
            </p>
          </motion.div>

          {/* Empty State — No News Yet */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center text-center bg-white border border-blue-100 rounded-2xl p-12 shadow-md max-w-3xl mx-auto"
          >
            <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6">
              <Newspaper className="w-8 h-8 text-blue-600" />
            </div>

            <h3 className="text-2xl font-bold text-blue-950 mb-3">
              No News Published Yet
            </h3>

            <p className="text-blue-700/80 max-w-md">
              There are currently no news articles or updates available.
              Once published, all official announcements and insights will appear here.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AboutPartnersNews;