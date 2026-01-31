"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

const AwardsPage = () => {
  // Awards Data
  const awards = [
    {
      year: "2024",
      title: "Best Retirement Benefits Provider",
      organization: "African Financial Awards",
      category: "Excellence in Service",
      description: "Recognized for exceptional service delivery, innovation in retirement planning, and outstanding member satisfaction.",
      icon: "🏆",
      color: "from-orange-500 to-orange-600",
      features: ["Industry Innovation", "Member Satisfaction", "Service Excellence"],
      certificate: "AF-2024-001"
    },
    {
      year: "2023",
      title: "Excellence in Fund Management",
      organization: "Kenya Investment Awards",
      category: "Investment Performance",
      description: "Awarded for outstanding fund performance, risk management, and consistent returns for members.",
      icon: "📈",
      color: "from-blue-500 to-blue-600",
      features: ["Fund Performance", "Risk Management", "Consistent Returns"],
      certificate: "KI-2023-045"
    },
    {
      year: "2022",
      title: "Top Employer in Financial Services",
      organization: "Great Place to Work",
      category: "Workplace Excellence",
      description: "Recognized as a leading employer in the financial sector for employee satisfaction and development.",
      icon: "👥",
      color: "from-green-500 to-green-600",
      features: ["Employee Satisfaction", "Career Development", "Work Environment"],
      certificate: "GPTW-2022-789"
    },
    {
      year: "2021",
      title: "Digital Innovation Award",
      organization: "FinTech Africa",
      category: "Technology Innovation",
      description: "Awarded for innovative digital retirement solutions and cutting-edge technology implementation.",
      icon: "💻",
      color: "from-purple-500 to-purple-600",
      features: ["Digital Solutions", "Technology Innovation", "User Experience"],
      certificate: "FTA-2021-112"
    },
    {
      year: "2020",
      title: "Customer Service Excellence",
      organization: "Service Excellence Awards",
      category: "Client Satisfaction",
      description: "Recognized for exceptional customer service, support, and member relationship management.",
      icon: "⭐",
      color: "from-yellow-500 to-yellow-600",
      features: ["Customer Support", "Relationship Management", "Service Quality"],
      certificate: "SEA-2020-556"
    },
    {
      year: "2019",
      title: "Most Trusted Pension Fund",
      organization: "Financial Trust Index",
      category: "Trust & Reliability",
      description: "Voted most trusted retirement benefits provider by members and industry stakeholders.",
      icon: "🛡️",
      color: "from-red-500 to-red-600",
      features: ["Trust Score", "Reliability", "Industry Recognition"],
      certificate: "FTI-2019-334"
    }
  ];

  // Certifications
  const certifications = [
    { name: "ISO 9001:2015", issuer: "Quality Management", year: "2023" },
    { name: "ISO 27001:2022", issuer: "Information Security", year: "2022" },
    { name: "RBA Certified", issuer: "Retirement Benefits Authority", year: "2024" },
    { name: "CMA Licensed", issuer: "Capital Markets Authority", year: "2023" }
  ];

  // Recognition Stats
  const recognitionStats = [
    { value: "15+", label: "National Awards", icon: "🏅" },
    { value: "98%", label: "Member Satisfaction", icon: "😊" },
    { value: "A+", label: "Financial Rating", icon: "📊" },
    { value: "100%", label: "Regulatory Compliance", icon: "✅" }
  ];

  // Industry Partnerships
  const partnerships = [
    { name: "African Financial Awards", role: "Awarding Body", since: "2018" },
    { name: "Kenya Investment Forum", role: "Strategic Partner", since: "2019" },
    { name: "FinTech Association", role: "Innovation Partner", since: "2020" },
    { name: "Retirement Benefits Authority", role: "Regulatory Partner", since: "2001" }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Back Navigation */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/about" 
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
              <span className="text-white font-semibold">Awards & Recognition</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-6">
              Celebrating <span className="text-orange-500">Excellence</span>
            </h1>
            
            <p className="text-xl text-blue-700/80 mb-8 leading-relaxed">
              Our commitment to excellence has been recognized through numerous awards, 
              certifications, and industry accolades over the years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Recognition Stats */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recognitionStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-4 shadow-lg border border-blue-100 text-center"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-blue-950">{stat.value}</div>
                <div className="text-blue-700 font-semibold text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              Our <span className="text-orange-500">Awards</span>
            </h2>
            <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
              Recognitions that validate our commitment to excellence and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, idx) => (
              <motion.div
                key={award.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 h-full">
                  {/* Award Header */}
                  <div className={`relative p-6 bg-linear-to-r ${award.color}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-3xl font-bold text-white">{award.year}</div>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: idx * 0.5 }}
                        className="text-3xl"
                      >
                        {award.icon}
                      </motion.div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{award.title}</h3>
                    <div className="text-white/90 font-semibold">{award.organization}</div>
                    
                    {/* Category Badge */}
                    <div className="absolute bottom-0 right-6 transform translate-y-1/2">
                      <div className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold">
                        {award.category}
                      </div>
                    </div>
                  </div>

                  {/* Award Details */}
                  <div className="p-6">
                    <p className="text-blue-700/80 mb-6">{award.description}</p>
                    
                    {/* Features */}
                    <div className="space-y-2 mb-6">
                      {award.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-orange-500" />
                          <span className="text-blue-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Certificate Info */}
                    <div className="pt-4 border-t border-blue-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-blue-600 text-sm font-semibold">Certificate</div>
                          <div className="text-blue-800 font-mono text-sm">{award.certificate}</div>
                        </div>
                        <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors duration-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-12 bg-linear-to-r from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              Professional <span className="text-orange-500">Certifications</span>
            </h2>
            <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
              Industry certifications that demonstrate our commitment to quality, security, and compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-linear-to-r from-blue-500 to-blue-600">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-950">{cert.name}</div>
                    <div className="text-blue-600 text-sm">{cert.issuer}</div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-blue-100">
                  <div className="flex items-center justify-between">
                    <div className="text-blue-700 text-sm">Valid Since</div>
                    <div className="text-blue-950 font-semibold">{cert.year}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Partnerships */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              Industry <span className="text-orange-500">Partnerships</span>
            </h2>
            <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
              Strategic partnerships with leading industry organizations and regulatory bodies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partnerships.map((partner, idx) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-blue-950 mb-1">{partner.name}</h3>
                    <div className="text-orange-600 font-semibold">{partner.role}</div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                    Since {partner.since}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-blue-600 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Strategic Alliance Partner
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trophy Wall */}
      <section className="py-12 bg-linear-to-r from-blue-900 to-blue-950">
        <div className="container mx-auto px-4">
          <div className="text-center text-white mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Trophy Wall</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              A visual representation of our achievements and industry recognition.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🏆", label: "National Awards", count: "15+" },
              { icon: "📜", label: "Certifications", count: "8+" },
              { icon: "🤝", label: "Partnerships", count: "12+" },
              { icon: "⭐", label: "Excellence Awards", count: "25+" }
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">{item.count}</div>
                <div className="text-blue-200">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-linear-to-r from-orange-50 to-orange-100 rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-4">
                <span className="text-white font-semibold">Industry Recognition</span>
              </div>
              
              <h2 className="text-3xl font-bold text-blue-950 mb-4">
                What Industry Leaders Say
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-linear-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold">FI</span>
                  </div>
                  <div>
                    <div className="font-bold text-blue-950">Financial Industry Awards Committee</div>
                    <div className="text-blue-600 text-sm">Awarding Body</div>
                  </div>
                </div>
                
                <blockquote className="text-blue-700/80 italic text-lg mb-4">
                  "Their commitment to innovation and member satisfaction sets them apart in the retirement benefits industry. 
                  The consistent recognition through awards reflects their dedication to excellence."
                </blockquote>
                
                <div className="flex items-center gap-2 text-blue-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Official Statement - 2024 Awards Ceremony
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-linear-to-r from-blue-900 to-blue-950 rounded-3xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Trusted by Thousands</h3>
            <p className="text-blue-200 mb-6 max-w-xl mx-auto">
              Join our community of satisfied members who benefit from our award-winning retirement solutions.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/member-form">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Join Award-Winning Service
                </motion.button>
              </Link>
              
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300"
                >
                  Schedule Consultation
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Back to About Navigation */}
      <section className="py-8">
        <div className="container mx-auto px-4 text-center">
          <Link 
            href="/about" 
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

export default AwardsPage;