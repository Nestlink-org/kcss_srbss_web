"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

const HistoryPage = () => {
  // Timeline Events
  const timelineEvents = [
    {
      year: "2007",
      title: "Foundation Year",
      description: "Company was founded with a vision to revolutionize retirement planning in Kenya.",
      icon: "🏛️",
      color: "from-blue-500 to-blue-600",
      achievements: ["First office opened in Nairobi", "Initial team of 5 professionals", "Registered with RBA"]
    },
    {
      year: "2010",
      title: "First Milestone - 100+ Members",
      description: "Reached our first major milestone of 1,000 active retirement plan members.",
      icon: "🎯",
      color: "from-green-500 to-green-600",
      achievements: ["Expanded to Mombasa", "Launched first retirement product", "Received regulatory approval"]
    },
    {
      year: "2016",
      title: "Digital Transformation",
      description: "Launched first online portal for member self-service and digital management.",
      icon: "💻",
      color: "from-purple-500 to-purple-600",
      achievements: ["First mobile app", "Online contributions system", "Digital statement access"]
    },
    {
      year: "2020",
      title: "Industry Recognition",
      description: "Received first national award for excellence in pension fund management.",
      icon: "🏆",
      color: "from-orange-500 to-orange-600",
      achievements: ["Best Retirement Fund Award", "ISO 9001 Certification", "10,000 members milestone"]
    },
  
    {
      year: "2022",
      title: "Innovation Lab Launch",
      description: "Established innovation lab for fintech solutions in retirement planning.",
      icon: "🚀",
      color: "from-indigo-500 to-indigo-600",
      achievements: ["AI-powered planning tools", "Blockchain security system", "Mobile-first platform"]
    },
    {
      year: "2025",
      title: "Future Ready",
      description: "Pioneering retirement planning and advanced security systems.",
      icon: "✨",
      color: "from-pink-500 to-pink-600",
      achievements: ["AI advisory launched", "Enhanced cybersecurity", "15,000+ members served"]
    }
  ];

  // Growth Statistics
  const growthStats = [
    { label: "Members Growth", from: "100", to: "15,000+", percentage: "+14,900%" },
    { label: "Assets Managed", from: "Ksh 10M", to: "Ksh 500M+", percentage: "+4,900%" },
    { label: "Team Size", from: "5", to: "120+", percentage: "+2,300%" },
    { label: "Office Locations", from: "1", to: "8", percentage: "+700%" }
  ];


  return (
    <div className="min-h-screen bg-linear-to-b from-blue-300 via-white to-blue-300">
      {/* Back Navigation */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/about/about" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to About
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-6">
              <span className="text-white font-semibold">Our History</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-6">
              A Legacy of <span className="text-orange-500">Excellence</span>
            </h1>
            
            <p className="text-xl text-blue-700/80 mb-8 leading-relaxed">
              From humble beginnings to becoming a leader in retirement benefits management, 
              our journey spans over two decades of innovation, growth, and commitment to our members.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-linear-to-b from-blue-400 via-blue-300 to-blue-400 hidden md:block" />
            
            {/* Timeline Events */}
            {timelineEvents.map((event, idx) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-12 md:mb-16 ${
                  idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${
                  idx % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'
                }`}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-100">
                    {/* Year Badge */}
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-linear-to-r ${event.color} mb-4`}>
                      <span className="text-white font-bold">{event.year}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-blue-950 mb-2">{event.title}</h3>
                    <p className="text-blue-700/80 mb-4">{event.description}</p>
                    
                    {/* Achievements */}
                    <div className="space-y-2">
                      {event.achievements.map((achievement, aIdx) => (
                        <div key={aIdx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                          <span className="text-blue-600 text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Year Circle (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className={`w-16 h-16 rounded-full bg-linear-to-br ${event.color} flex items-center justify-center shadow-lg z-10`}>
                    <span className="text-2xl">{event.icon}</span>
                  </div>
                  <div className="absolute -top-8 text-lg font-bold text-blue-950 whitespace-nowrap">
                    {event.year}
                  </div>
                </div>
                
                {/* Year Circle (Mobile) */}
                <div className="md:hidden w-full text-center mb-4">
                  <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-linear-to-r ${event.color}`}>
                    <span className="text-2xl">{event.icon}</span>
                    <span className="text-white font-bold text-lg">{event.year}</span>
                  </div>
                </div>
                
                {/* Empty Space for Desktop */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

   
      {/* Growth Statistics */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              Remarkable <span className="text-orange-500">Growth</span>
            </h2>
            <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
              Our journey in numbers - showcasing our expansion and impact over the years.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {growthStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-blue-950">{stat.percentage}</div>
                  <div className="text-blue-700 font-semibold">{stat.label}</div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-600">2001</span>
                    <div className="text-sm font-semibold text-blue-800">{stat.from}</div>
                  </div>
                  
                  <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-linear-to-r from-blue-500 to-orange-500 rounded-full"
                    />
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-blue-600">2024</span>
                    <div className="text-sm font-semibold text-blue-800">{stat.to}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

   

      {/* Future Vision */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-linear-to-r from-orange-50 to-orange-100 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-6">
                  <span className="text-white font-semibold">Looking Ahead</span>
                </div>
                
                <h2 className="text-3xl font-bold text-blue-950 mb-4">
                  Our <span className="text-orange-500">Future</span> Vision
                </h2>
                
                <p className="text-blue-700/80 mb-6">
                  As we look to the future, we remain committed to innovation, excellence, 
                  and serving our members with cutting-edge retirement solutions. Our focus 
                  is on leveraging technology to make retirement planning more accessible, 
                  secure, and rewarding for everyone.
                </p>
                
                <div className="space-y-3">
                  {[
                    "AI-powered retirement planning",
                    "Enhanced cybersecurity measures",
                    "Expanded regional presence",
                    "Sustainable investment options"
                  ].map((goal, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <span className="text-blue-800">{goal}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-8xl mb-4">🚀</div>
                <div className="text-4xl font-bold text-blue-950 mb-2">Next Generation</div>
                <div className="text-blue-700">Retirement Planning</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

   

      {/* Back to About Navigation */}
      <section className="py-8">
        <div className="container mx-auto px-4 text-center">
          <Link 
            href="/about/about" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to About Overview
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HistoryPage;