"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ChevronUp,
  Shield,
  Award,
  Users,
  BarChart3,
  ArrowRight
} from 'lucide-react';

const Footer = () => {
  const [year, setYear] = useState(new Date().getFullYear());

  // Partner logos data - Replace these with your actual partner logos
  const partnerLogos = [
    { name: 'Nestlink', logo: '/nestlinkdark.png', url: 'https://nestlink.dev' },
    { name: 'Old Mutual', logo: '/ics.png', url: 'https://www.nssf.or.ke' },
    { name: 'Zamara', logo: '/partners/rba.png', url: 'https://www.rba.go.ke' },
    { name: 'Stunbic', logo: '/partners/cma.png', url: 'https://www.cma.or.ke' },
    { name: 'ICEA', logo: '/partners/icea.png', url: 'https://www.icealion.com' },
  ];

  // Quick links
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Funds', href: '/funds' },
    { name: 'Investment Plans', href: '/investments/investments' },
    { name: 'Member Portal', href: 'http://173.212.217.254:5050/' },
    { name: 'Downloads', href: '/downloads' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  // Office locations
  const officeLocations = [
    {
      name: 'Head Office',
      address: 'Aviation House JKIA, Wing A',
      poBox: 'Box. 30163 - 00100',
      city: 'Nairobi',
      phone: '+254 720 996 631'
    },
  
  ];

  // Social links
  const socialLinks = [
    { icon: Facebook, href: '#', color: 'bg-blue-600 hover:bg-blue-700' },
    { icon: Twitter, href: '#', color: 'bg-sky-500 hover:bg-sky-600' },
    { icon: Instagram, href: '#', color: 'bg-pink-600 hover:bg-pink-700' },
    { icon: Linkedin, href: '#', color: 'bg-blue-800 hover:bg-blue-900' },
    { icon: Youtube, href: '#', color: 'bg-red-600 hover:bg-red-700' },
  ];

  // Working hours
  const workingHours = [
    { day: 'Monday - Friday', hours: '8:00 AM - 5:00 PM' },
    { day: 'Saturday', hours: '9:00 AM - 1:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
    { day: 'Public Holidays', hours: 'Closed' },
  ];

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-linear-to-b from-blue-950 via-blue-900 to-blue-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,146,60,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
      {/* Animated Orbs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 py-12">
          {/* Company Info & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-linear-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                Retirement <span className="text-orange-400">Benefits</span>
              </h3>
            </div>
            
            <p className="text-blue-200/80 leading-relaxed">
              Securing your future with comprehensive retirement benefits and investment solutions. 
              We are committed to providing exceptional service and innovative financial planning.
            </p>

            {/* Contact Information */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3 group cursor-pointer">
                <div className="p-2 bg-linear-to-br from-orange-500 to-orange-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-blue-200 text-sm font-medium">Email Address</p>
                  <a 
                    href="mailto:pensionoffice@kcaa.or.ke" 
                    className="text-white hover:text-orange-300 transition-colors duration-300 flex items-center gap-2"
                  >
                    pensionoffice@kcaa.or.ke
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3 group cursor-pointer">
                <div className="p-2 bg-linear-to-br from-blue-600 to-blue-700 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-blue-200 text-sm font-medium">Phone Numbers</p>
                  <div className="space-y-1">
                    <a 
                      href="tel:+254720996631" 
                      className="text-white hover:text-orange-300 transition-colors duration-300 block"
                    >
                      +254 720 996 631
                    </a>
                    <a 
                      href="tel:+254723673251" 
                      className="text-white hover:text-orange-300 transition-colors duration-300 block"
                    >
                      +254 723 673 251
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-linear-to-br from-orange-500 to-orange-600 rounded-lg">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-blue-200 text-sm font-medium">Our Offices</p>
                  <div className="text-white space-y-1">
                    <p>Box. 30163 - 00100</p>
                    <p>Aviation House JKIA</p>
                    <p>Wing A</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <div className="p-2 bg-linear-to-br from-blue-600 to-blue-700 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              Quick Links
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-blue-200 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="group-hover:translate-x-2 transition-transform duration-300">
                      {link.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Working Hours */}
            <div className="pt-6 border-t border-blue-800/50">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-400" />
                Working Hours
              </h4>
              <div className="space-y-3">
                {workingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-blue-200 text-sm">{schedule.day}</span>
                    <span className="text-white font-medium bg-linear-to-r from-orange-500/20 to-orange-600/20 px-3 py-1 rounded-full">
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Office Locations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <div className="p-2 bg-linear-to-br from-orange-500 to-orange-600 rounded-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              Our Offices
            </h3>

            <div className="space-y-6">
              {officeLocations.map((office, index) => (
                <motion.div
                  key={office.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-linear-to-br from-blue-900/50 to-blue-950/50 border border-blue-800/30 hover:border-orange-500/50 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-white group-hover:text-orange-300 transition-colors duration-300">
                        {office.name}
                      </h4>
                      <div className="space-y-2 mt-2">
                        <p className="text-blue-200 text-sm">{office.address}</p>
                        <p className="text-blue-200 text-sm">{office.poBox}</p>
                        <p className="text-blue-200 text-sm">{office.city}</p>
                        <a 
                          href={`tel:${office.phone}`}
                          className="text-orange-400 hover:text-orange-300 transition-colors duration-300 inline-flex items-center gap-1"
                        >
                          {office.phone}
                          <Phone className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                    <div className="p-2 bg-linear-to-br from-blue-700 to-blue-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Media */}
            <div className="pt-6 border-t border-blue-800/50">
              <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-xl ${social.color} text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Partner Sites */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <div className="p-2 bg-linear-to-br from-blue-600 to-blue-700 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              Partner Sites
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {partnerLogos.map((partner, index) => (
                <motion.a
                  key={partner.name}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-xl bg-linear-to-br from-blue-900/50 to-blue-950/50 border border-blue-800/30 hover:border-orange-500 transition-all duration-300 flex items-center justify-center"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  {/* Partner Logo Container */}
                  <div className="relative w-full h-12">
                    {/* This is where you'll add your partner logos */}
                    <div className="w-full h-full flex items-center justify-center">
                      {/* For demo - Replace with actual logos */}
                      <div className="text-center">
                        <div className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
                          {partner.name}
                        </div>
                        <div className="text-xs text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Click to visit
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-linear-to-br from-orange-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>
                  
                  {/* Hover Icon */}
                  <ExternalLink className="absolute top-2 right-2 w-4 h-4 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.a>
              ))}
            </div>

            {/* Statistics */}
            <div className="pt-6 border-t border-blue-800/50">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-orange-400" />
                Our Impact
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 rounded-xl bg-linear-to-br from-blue-800/30 to-blue-900/30 border border-blue-700/30">
                  <div className="text-2xl font-bold text-white">500+</div>
                  <div className="text-sm text-blue-300">Members</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-linear-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30">
                  <div className="text-2xl font-bold text-white">$500M+</div>
                  <div className="text-sm text-blue-300">Assets</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-blue-800/50 pt-8 pb-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-blue-300">
                © {year} Retirement Benefits Scheme. All Rights Reserved.
              </p>
              <p className="text-blue-300">
                Created and Designed by{' '}
                <a 
                  href="https://nestlink.dev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-orange-300 transition-colors duration-300 font-semibold group"
                >
                  {/* Replace with your Nestlink logo */}
                
                  <span>Nest<span className='text-blue-500'>Link</span></span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </p>
            </div>

            {/* Additional Links */}
            <div className="flex items-center gap-6">
              <Link href="/terms" className="text-blue-300 hover:text-orange-400 transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-blue-300 hover:text-orange-400 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="/sitemap" className="text-blue-300 hover:text-orange-400 transition-colors duration-300">
                Sitemap
              </Link>
            </div>

            {/* Scroll to Top Button */}
            <motion.button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-linear-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronUp className="w-6 h-6 text-white" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-orange-500 to-transparent"></div>
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-blue-500 to-transparent"></div>
    </footer>
  );
};

export default Footer;