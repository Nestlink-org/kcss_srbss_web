"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Users,
  ShieldCheck,
  Database,
  TrendingUp,
  ArrowUpRight,
  Percent,
  Award,
  Clock,
  DollarSign
} from 'lucide-react';

const AnimatedStats = () => {
  const [members, setMembers] = useState(0);
  const [trustees, setTrustees] = useState(0);
  const [database, setDatabase] = useState(0);
  const [fundValue, setFundValue] = useState(0);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Target values
  const targetMembers = 684;
  const targetTrustees = 6;
  const targetDatabase = 1247;
  const targetFundValue = 5248000000;

  useEffect(() => {
    if (!isInView) return;

    // Animation duration in milliseconds
    const duration = 3000;
    const interval = 16; // ~60fps

    // Calculate increment per frame
    const membersIncrement = targetMembers / (duration / interval);
    const trusteesIncrement = targetTrustees / (duration / interval);
    const databaseIncrement = targetDatabase / (duration / interval);
    const fundValueIncrement = targetFundValue / (duration / interval);

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed < duration) {
        setMembers(prev => Math.min(targetMembers, Math.floor(prev + membersIncrement)));
        setTrustees(prev => Math.min(targetTrustees, Math.floor(prev + trusteesIncrement)));
        setDatabase(prev => Math.min(targetDatabase, Math.floor(prev + databaseIncrement)));
        setFundValue(prev => Math.min(targetFundValue, Math.floor(prev + fundValueIncrement)));
        animationFrameId = requestAnimationFrame(animate);
      } else {
        // Ensure final values are exact
        setMembers(targetMembers);
        setTrustees(targetTrustees);
        setDatabase(targetDatabase);
        setFundValue(targetFundValue);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isInView, targetMembers, targetTrustees, targetDatabase, targetFundValue]);

  // Format number with commas
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  // Format currency in KSH
  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000) {
      return `Ksh ${(amount / 1000000000).toFixed(1)}B`;
    } else if (amount >= 1000000) {
      return `Ksh ${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `Ksh ${(amount / 1000).toFixed(1)}K`;
    }
    return `Ksh ${formatNumber(amount)}`;
  };

  // Stats cards data
  const stats = [
    {
      id: 1,
      icon: Users,
      title: "Active Members",
      value: members,
      formattedValue: formatNumber(members),
      change: "+12.5%",
      trend: "up",
      description: "Growing community of retirement planners",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      details: "Last 30 days",
      delay: 0.5
    },
    {
      id: 2,
      icon: ShieldCheck,
      title: "Professional Trustees",
      value: trustees,
      formattedValue: formatNumber(trustees),
      change: "+8.3%",
      trend: "up",
      description: "Certified and experienced trustees",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      details: "Industry certified",
      delay: 0.5
    },
    {
      id: 3,
      icon: Database,
      title: "Database Records",
      value: database,
      formattedValue: formatNumber(database),
      change: "+15.2%",
      trend: "up",
      description: "Secure digital records managed",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      details: "Encrypted & backed up",
      delay: 0.6
    },
    {
      id: 4,
      icon: TrendingUp,
      title: "Total Fund Value",
      value: fundValue,
      formattedValue: formatCurrency(fundValue),
      change: "+18.7%",
      trend: "up",
      description: "Total assets under management",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      details: "Year-to-date growth",
      delay: 0.9
    }
  ];

  // Additional mini stats
  const miniStats = [
    {
      label: "Avg. Return Rate",
      value: "12.8%",
      icon: Percent,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      label: "Years of Operation",
      value: "9+",
      icon: Award,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      label: "Processing Time",
      value: "24h",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    },
    {
      label: "Success Rate",
      value: "99.7%",
      icon: DollarSign,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    }
  ];

  return (
    <section className="py-20 bg-linear-to-br from-blue-50 via-white to-blue-50" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-600 to-blue-700 mb-4">
            <TrendingUp className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">Growing Strong</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4">
            By The <span className="text-orange-500">Numbers</span>
          </h2>
          <p className="text-xl text-blue-700/80 max-w-3xl mx-auto">
            Real-time statistics showcasing our growth, impact, and commitment to excellence
          </p>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: stat.delay }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className={`${stat.bgColor} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white relative overflow-hidden group`}
            >
              {/* Background Pattern */}
              <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-linear-to-br from-white/20 to-transparent"></div>
              
              {/* Icon */}
              <div className="flex items-start justify-between mb-6">
                <div className={`p-3 rounded-xl ${stat.iconBg} ${stat.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} text-sm font-semibold`}>
                  {stat.change}
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Main Value */}
              <div className="mb-2">
                <div className="text-3xl md:text-4xl font-bold text-blue-950">
                  {stat.id === 4 ? stat.formattedValue : stat.formattedValue}
                </div>
                <div className="text-sm text-blue-600 font-medium mt-1">
                  {stat.title}
                </div>
              </div>

              {/* Description */}
              <p className="text-blue-700/70 text-sm mb-4">
                {stat.description}
              </p>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-blue-600 mb-1">
                  <span>Growth</span>
                  <span>{stat.change}</span>
                </div>
                <div className="h-2 bg-blue-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: stat.trend === 'up' ? '85%' : '60%' }}
                    transition={{ duration: 1.5, delay: 0.5 + stat.delay }}
                    className={`h-full rounded-full bg-linear-to-r ${stat.color}`}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="mt-4 pt-4 border-t border-blue-200/50">
                <div className="text-xs text-blue-600 font-medium">
                  {stat.details}
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-linear-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        {/* Mini Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {miniStats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
                className="flex items-center gap-4 p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors duration-300 group"
              >
                <div className={`p-2 rounded-lg ${stat.bgColor} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-blue-950">{stat.value}</div>
                  <div className="text-sm text-blue-600">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-4 mb-6">
            <div className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium">
              📈 Real-time Updates
            </div>
            <div className="px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-medium">
              🔒 Secure & Verified
            </div>
            <div className="px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium">
              💰 Transparent Reporting
            </div>
            <div className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-medium">
              🚀 Growing Daily
            </div>
          </div>
          
          <p className="text-blue-700/70 max-w-2xl mx-auto">
            Our numbers are updated in real-time, reflecting our continuous growth and commitment to 
            providing exceptional retirement benefit services to all our members.
          </p>
        </motion.div>

        {/* Animated Background Elements */}
        <div className="absolute left-0 right-0 -z-10">
          <div className="absolute top-1/4 left-10 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-orange-200/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default AnimatedStats;