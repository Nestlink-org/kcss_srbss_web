"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from "next/image";
import {
  Phone, 
  Mail, 
  Clock,
  Search,
  ChevronDown, 
  Menu, 
  X,
  User,
  MapPin,
  ExternalLink
} from 'lucide-react';

// Import real social icons
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaWhatsapp } from 'react-icons/fa';

const Header = () => {
  // State Management
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Social Media Links with real icons and brand colors
  const socialLinks = [
    { icon: FaFacebookF, href: '#', label: 'Facebook', color: 'text-white', bg: 'bg-[#1877F2]', hover: 'hover:bg-[#1877F2]/90' },
    { icon: FaTwitter, href: '#', label: 'X (Twitter)', color: 'text-white', bg: 'bg-black', hover: 'hover:bg-black/90' },
    { icon: FaInstagram, href: '#', label: 'Instagram', color: 'text-white', bg: 'bg-linear-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45]', hover: 'hover:opacity-90' },
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn', color: 'text-white', bg: 'bg-[#0A66C2]', hover: 'hover:bg-[#0A66C2]/90' },
    { icon: FaYoutube, href: '#', label: 'YouTube', color: 'text-white', bg: 'bg-[#FF0000]', hover: 'hover:bg-[#FF0000]/90' },
    { icon: FaWhatsapp, href: '#', label: 'WhatsApp', color: 'text-white', bg: 'bg-[#25D366]', hover: 'hover:bg-[#25D366]/90' },
  ];

  // Contact Information
  const contactInfo = [
    { icon: Phone, text: '+254 723 673 251', href: 'tel:+254723673251', color: 'text-blue-400' },
    { icon: Mail, text: 'pensionoffice@kcaa.or.ke', href: 'mailto:pensionoffice@kcaa.or.ke', color: 'text-orange-400' },
    { icon: Clock, text: 'Mon-Fri: 9AM-6PM', href: '#', title: 'Working Hours', color: 'text-green-400' },
  ];

  // Navigation Links
  const navLinks = [
    { name: 'Home', href: '/' },
    { 
      name: 'About', 
      href: '/about/about',
      dropdown: [
        { name: 'Our Mission', href: '/about/mission', icon: '🎯' },
        { name: 'Team', href: '/about/team', icon: '👥' },
        { name: 'History', href: '/about/history', icon: '📜' },
      ]
    },
    { 
      name: 'Investments', 
      href: '/investments/investments',
      dropdown: [
        { name: 'Portfolio', href: '/investments/portfolio', icon: '📊' },
        { name: 'Strategies', href: '/investments/strategies', icon: '🎯' },
        { name: 'Performance', href: '/investments/performance', icon: '📈' },
      ]
    },
    { name: 'Member Form', href: '/memberform' },
    { 
      name: 'News & Updates', 
      href: '/news/latest',
      dropdown: [
        { name: 'Latest News', href: '/news/latest', icon: '📰' },
        { name: 'Events', href: '/news/events', icon: '📅' },
        { name: 'Newsletter', href: '/news/newsletter', icon: '📧' },
      ]
    },
  ];

  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcuts for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle Search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    setIsSearchOpen(false);
  };

  return (
    <>
      {/* Main Header Container */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all ${
          isScrolled 
            ? 'bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 shadow-lg shadow-blue-900/30 backdrop-blur-md' 
            : 'bg-linear-to-r from-white via-blue-50 to-white border-b border-blue-100'
        }`}
      >
        <div className="flex">
          {/* LOGO SECTION */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`relative flex items-center ${
              isScrolled 
                ? 'w-44 bg-linear-to-r from-blue-950 to-blue-900' 
                : 'w-44 bg-white'
            } transition-all`}
          >
            <Link href="/" className="relative w-full h-full flex items-center justify-center p-6 group">
              {/* Logo Container */}
              <div className="relative w-full max-w-70 group-hover:scale-105 transition-transform">
                <div className="relative w-full h-16 transition-all">
                  <Image
                    src="/srbslogo.png"
                    alt="Retirement Benefits Logo"
                    fill
                    className="object-contain p-1"
                    priority
                  />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* MAIN CONTENT AREA */}
          <div className="flex-1">
            {/* TOP BAR - INCREASED HEIGHT & CENTERED CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`relative h-12 hidden lg:flex items-center ${
                isScrolled 
                  ? 'bg-linear-to-r from-blue-800/90 to-blue-700/90' 
                  : 'bg-linear-to-r from-blue-600 to-blue-700'
              }`}
            >
              <div className="relative container mx-auto px-6">
                <div className="flex items-center justify-between">
                  {/* LEFT SECTION - EMPTY FOR BALANCE */}
                  <div className="w-32"></div>

                  {/* CENTER SECTION - CONTACT INFO & SOCIAL LINKS */}
                  <div className="flex items-center justify-center gap-6">
                    {/* Contact Info */}
                    <div className="flex items-center gap-6">
                      {contactInfo.map((item, index) => (
                        <motion.a
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          href={item.href}
                          title={item.title || item.text}
                          className="group flex items-center gap-2 text-sm font-medium hover:scale-105 transition-all"
                        >
                          <div className={`p-2 rounded-full bg-white/10 group-hover:bg-white/20 border border-white/20 ${item.color}`}>
                            <item.icon className="w-3.5 h-3.5" />
                          </div>
                          <span className={`text-white ${item.color} group-hover:text-white transition-colors truncate max-w-35`}>
                            {item.text}
                          </span>
                        </motion.a>
                      ))}
                    </div>

                    {/* Separator */}
                    <div className="w-px h-5 bg-white/30" />

                    {/* SOCIAL ICONS */}
                    <div className="flex items-center gap-3">
                      {socialLinks.map((social, index) => (
                        <motion.a
                          key={index}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className={`relative w-7 h-7 rounded-full ${social.bg} ${social.hover} flex items-center justify-center ${social.color} hover:scale-110 transition-all group border border-white/20`}
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <social.icon className="w-3 h-3" />
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT SECTION - SEARCH & LUKENYA */}
                  <div className="flex items-center gap-2 w-32 justify-end">
                    {/* SEARCH BUTTON */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsSearchOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-linear-to-r from-orange-500/20 to-orange-600/20 hover:from-orange-500/30 hover:to-orange-600/30 backdrop-blur-sm border border-orange-400/30 hover:border-orange-400 transition-all group shadow"
                    >
                      <Search className="w-3.5 h-3.5 text-orange-300 group-hover:text-orange-200 transition-colors" />
                      <span className="text-xs text-white font-medium group-hover:text-orange-200">
                        Search
                      </span>
                    </motion.button>

                    {/* LUKENYA BUTTON */}
                    <div className="relative group">
                      <Link href="/lukenya">
                        <motion.button
                          whileHover={{ scale: 1.05, y: -1 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-linear-to-r from-green-600 to-emerald-700 text-white font-semibold shadow hover:shadow-md transition-all cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="text-xs font-medium">Lukenya</span>
                          <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] px-1 rounded-full animate-pulse">
                            New
                          </span>
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* MAIN NAVIGATION - UPDATED LAYOUT */}
            <nav className="relative">
              <div className="container mx-auto px-4 lg:px-6">
                <div className="flex items-center justify-between h-16">
                  {/* DESKTOP NAVIGATION LINKS - HIDDEN ON MOBILE */}
                  <div className="hidden lg:flex items-center gap-1 mx-auto" ref={dropdownRef}>
                    {navLinks.map((link) => (
                      <div key={link.name} className="relative">
                        {link.dropdown ? (
                          <div
                            onMouseEnter={() => setActiveDropdown(link.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                            className="relative"
                          >
                            {/* Main nav link */}
                            <Link href={link.href}>
                              <motion.div
                                whileHover={{ scale: 1.03, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                className={`flex items-center gap-1 px-3 ${
                                  isScrolled 
                                    ? 'text-white hover:text-orange-300' 
                                    : 'text-blue-900 hover:text-blue-700'
                                } transition-all group cursor-pointer`}
                              >
                                <span className="font-semibold tracking-wide text-base">{link.name}</span>
                                <ChevronDown className={`w-4 h-4 transition-transform ${
                                  activeDropdown === link.name ? 'rotate-180' : ''
                                }`} />
                                
                                {/* Animated Underline */}
                                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 ${
                                  isScrolled 
                                    ? 'bg-linear-to-r from-orange-400 via-orange-300 to-orange-400' 
                                    : 'bg-linear-to-r from-blue-600 via-blue-500 to-blue-600'
                                } rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-center`} />
                              </motion.div>
                            </Link>

                            {/* DROPDOWN MENU WITH HEADER, DOTS, AND OVERVIEW */}
                            <AnimatePresence>
                              {activeDropdown === link.name && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-72 bg-linear-to-b from-white to-blue-50 rounded-xl shadow-xl shadow-blue-900/30 border border-blue-200 z-50 overflow-hidden"
                                >
                                  {/* DROPDOWN HEADER */}
                                  <div className="p-3 bg-linear-to-r from-blue-600 to-blue-700">
                                    <h3 className="text-white font-bold text-base flex items-center gap-2">
                                      <span className="text-xl">✨</span>
                                      {link.name}
                                    </h3>
                                  </div>
                                  
                                  {/* DROPDOWN ITEMS WITH HOVER DOTS */}
                                  <div className="p-2">
                                    {link.dropdown.map((item) => (
                                      <motion.div
                                        key={item.name}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                      >
                                        <Link
                                          href={item.href}
                                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-linear-to-r hover:from-blue-50 hover:to-blue-100 transition-all group/item relative"
                                        >
                                          {/* HOVER DOT INDICATOR */}
                                          <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 opacity-0 group-hover/item:opacity-100 transition-opacity shadow" />
                                          
                                          <span className="text-xl">{item.icon}</span>
                                          <span className="font-medium text-blue-900 group-hover/item:text-blue-700 text-sm flex-1">
                                            {item.name}
                                          </span>
                                        </Link>
                                      </motion.div>
                                    ))}
                                  </div>

                                  {/* DROPDOWN FOOTER WITH OVERVIEW LINK */}
                                  <div className="p-2 bg-linear-to-r from-blue-100 to-blue-50 border-t border-blue-200">
                                    <Link
                                      href={link.href}
                                      className="flex items-center justify-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 transition-colors group/footer"
                                    >
                                      <span>View All {link.name}</span>
                                      <ExternalLink className="w-3 h-3 group-hover/footer:translate-x-0.5 transition-transform" />
                                    </Link>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <Link href={link.href}>
                            <motion.div
                              whileHover={{ scale: 1.03, y: -1 }}
                              whileTap={{ scale: 0.95 }}
                              className={`relative px-4 py-2.5 rounded-lg ${
                                isScrolled 
                                  ? 'text-white hover:text-orange-300' 
                                  : 'text-blue-900 hover:text-blue-700'
                              } transition-colors group cursor-pointer`}
                            >
                              <span className="font-semibold tracking-wide text-base relative z-10">{link.name}</span>
                              
                              {/* Animated Underline */}
                              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 ${
                                isScrolled 
                                  ? 'bg-linear-to-r from-orange-400 via-orange-300 to-orange-400' 
                                  : 'bg-linear-to-r from-blue-600 via-blue-500 to-blue-600'
                              } rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-center`} />
                            </motion.div>
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* DESKTOP ACTION BUTTONS - HIDDEN ON MOBILE */}
                  <div className="hidden lg:flex items-center gap-2">
                    {/* Self Service Portal Button */}
                    <a href="http://173.212.217.254:5050/">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold shadow hover:shadow-md transition-all cursor-pointer"
                      >
                        <User className="w-3.5 h-3.5" />
                        <span className="text-xs">Portal</span>
                      </motion.button>
                    </a>

                    {/* Contact Us Button */}
                    <Link href="/contact">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold shadow hover:shadow-md transition-all cursor-pointer ${
                          isScrolled
                            ? 'bg-linear-to-r from-blue-500 to-blue-600 text-white'
                            : 'bg-linear-to-r from-blue-600 to-blue-700 text-white'
                        }`}
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="text-xs">Contact</span>
                      </motion.button>
                    </Link>
                  </div>

                  {/* MOBILE HAMBURGER BUTTON - ALWAYS ON FAR RIGHT */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className={`lg:hidden ml-auto p-2.5 rounded-lg ${
                      isScrolled 
                        ? 'bg-linear-to-r from-blue-800/50 to-blue-700/50 hover:from-blue-800 hover:to-blue-700 border border-blue-600/50' 
                        : 'bg-linear-to-r from-blue-100 to-blue-200 hover:from-blue-200 hover:to-blue-300 border border-blue-300'
                    } transition-all shadow`}
                  >
                    {isMobileMenuOpen ? (
                      <X className={`w-4 h-4 ${isScrolled ? 'text-white' : 'text-blue-800'}`} />
                    ) : (
                      <Menu className={`w-4 h-4 ${isScrolled ? 'text-white' : 'text-blue-800'}`} />
                    )}
                  </motion.button>
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-linear-to-b from-white to-blue-50 border-t border-blue-300 shadow-lg shadow-blue-900/20 overflow-hidden z-50"
            >
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <div key={link.name} className="border-b border-blue-200/50 last:border-0">
                      {link.dropdown ? (
                        <details className="group">
                          <summary className="flex items-center justify-between py-3 px-2 text-blue-900 hover:text-blue-700 cursor-pointer list-none bg-linear-to-r from-blue-50 to-white rounded-lg group-open:from-blue-100 group-open:to-blue-50">
                            <Link href={link.href} className="flex-1">
                              <span className="font-semibold text-base flex items-center gap-2">
                                <span className="text-blue-600 text-lg">▶</span>
                                {link.name}
                              </span>
                            </Link>
                            <ChevronDown className="w-4 h-4 text-blue-600 group-open:rotate-180 transition-transform" />
                          </summary>
                          <div className="ml-6 mt-2 space-y-1.5 pb-2">
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center gap-2 py-2 px-2 rounded-lg text-blue-800 hover:text-blue-600 hover:bg-blue-100 transition-colors text-sm group/item relative"
                              >
                                {/* HOVER DOT FOR MOBILE */}
                                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                                <span className="text-lg">{item.icon}</span>
                                <span className="font-medium">{item.name}</span>
                              </Link>
                            ))}
                            
                            {/* MOBILE OVERVIEW LINK */}
                            <Link
                              href={link.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center justify-center gap-1.5 mt-2 pt-2 border-t border-blue-200 text-xs font-bold text-blue-700 hover:text-blue-900 transition-colors group/overview"
                            >
                              <span>View All {link.name}</span>
                              <ExternalLink className="w-3 h-3 group-hover/overview:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        </details>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 py-3 px-2 text-blue-900 hover:text-blue-700 font-semibold text-base bg-linear-to-r from-blue-50 to-white hover:from-blue-100 hover:to-blue-50 rounded-lg transition-all"
                        >
                          <span className="text-blue-600 text-lg">▶</span>
                          {link.name}
                        </Link>
                      )}
                    </div>
                  ))}

                  {/* MOBILE ACTION BUTTONS */}
                  <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-blue-300">
                    {/* Lukenya Mobile Button */}
                    <Link href="/lukenya" onClick={() => setIsMobileMenuOpen(false)}>
                      <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-linear-to-r from-green-600 to-emerald-700 text-white font-semibold shadow hover:shadow-md transition-all">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">Lukenya Estates</span>
                        <span className="bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-pulse ml-2">
                          New
                        </span>
                      </button>
                    </Link>
                    
                    <a href="http://173.212.217.254:5050/" onClick={() => setIsMobileMenuOpen(false)}>
                      <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold shadow hover:shadow-md transition-all">
                        <User className="w-4 h-4" />
                        <span className="text-sm">Service Portal</span>
                      </button>
                    </a>
                    <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                      <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold shadow hover:shadow-md transition-all">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">Contact Us</span>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* SEARCH MODAL */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-60 flex items-start justify-center pt-28"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: -50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: -50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-xl px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <form onSubmit={handleSearch} className="relative">
                <div className="relative bg-linear-to-br from-white to-blue-50 rounded-xl border border-blue-300 shadow-xl shadow-blue-900/40 overflow-hidden">
                  <div className="flex items-center gap-3 p-4 bg-linear-to-r from-blue-700 to-blue-800">
                    <Search className="w-5 h-5 text-white" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className="flex-1 bg-transparent text-white placeholder:text-white/70 text-base font-medium focus:outline-none"
                      autoFocus
                    />
                    <motion.button
                      type="button"
                      onClick={() => setIsSearchOpen(false)}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
                      whileHover={{ rotate: 90 }}
                    >
                      <X className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;