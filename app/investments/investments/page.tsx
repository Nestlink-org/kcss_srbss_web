"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const InvestmentsPage = () => {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [selectedFund, setSelectedFund] = useState(0);

  // Investment Funds
  const investmentFunds = [
    {
      id: 1,
      name: "Retirement Growth Fund",
      category: "Equity Focused",
      riskLevel: "Medium-High",
      returns: "15.8%",
      minInvestment: "Ksh 5,000",
      description: "Growth-oriented fund focusing on blue-chip stocks with consistent dividends",
      performance: [5, 8, 12, 9, 15, 18, 16],
      allocation: { equity: 70, bonds: 20, cash: 10 },
      color: "from-blue-500 to-blue-600",
      icon: "📈"
    },
    {
      id: 2,
      name: "Secure Income Fund",
      category: "Fixed Income",
      riskLevel: "Low",
      returns: "9.2%",
      minInvestment: "Ksh 10,000",
      description: "Conservative fund focusing on government bonds and fixed income securities",
      performance: [4, 6, 8, 7, 9, 10, 9],
      allocation: { equity: 20, bonds: 70, cash: 10 },
      color: "from-green-500 to-green-600",
      icon: "🛡️"
    },
    {
      id: 3,
      name: "Balanced Advantage Fund",
      category: "Hybrid",
      riskLevel: "Medium",
      returns: "12.4%",
      minInvestment: "Ksh 7,500",
      description: "Balanced fund with dynamic asset allocation between equity and debt",
      performance: [6, 7, 10, 9, 12, 14, 12],
      allocation: { equity: 50, bonds: 40, cash: 10 },
      color: "from-purple-500 to-purple-600",
      icon: "⚖️"
    },
    {
      id: 4,
      name: "Technology Innovation Fund",
      category: "Sector Specific",
      riskLevel: "High",
      returns: "21.3%",
      minInvestment: "Ksh 15,000",
      description: "Focuses on technology, innovation, and growth companies",
      performance: [8, 12, 18, 15, 20, 25, 21],
      allocation: { equity: 85, bonds: 10, cash: 5 },
      color: "from-orange-500 to-orange-600",
      icon: "💻"
    },
    {
      id: 5,
      name: "Sustainable Future Fund",
      category: "ESG Focused",
      riskLevel: "Medium",
      returns: "11.7%",
      minInvestment: "Ksh 5,000",
      description: "Invests in companies with strong environmental, social, and governance practices",
      performance: [5, 7, 9, 10, 11, 13, 12],
      allocation: { equity: 60, bonds: 30, cash: 10 },
      color: "from-teal-500 to-teal-600",
      icon: "🌱"
    },
    {
      id: 6,
      name: "Money Market Fund",
      category: "Liquidity",
      riskLevel: "Very Low",
      returns: "7.5%",
      minInvestment: "Ksh 1,000",
      description: "High liquidity fund with easy withdrawals and stable returns",
      performance: [3, 5, 6, 7, 7, 8, 8],
      allocation: { equity: 5, bonds: 25, cash: 70 },
      color: "from-gray-500 to-gray-600",
      icon: "💰"
    }
  ];

  // Investment Strategies
  const strategies = [
    {
      title: "Diversified Portfolio",
      description: "Spreading investments across different asset classes to minimize risk",
      icon: "🎯",
      benefits: ["Risk Reduction", "Stable Returns", "Market Protection"]
    },
    {
      title: "Active Management",
      description: "Professional fund managers actively monitoring and adjusting portfolios",
      icon: "👨‍💼",
      benefits: ["Expert Decisions", "Market Timing", "Opportunity Capture"]
    },
    {
      title: "Risk-Adjusted Returns",
      description: "Focus on optimal returns relative to the level of risk taken",
      icon: "⚖️",
      benefits: ["Optimal Returns", "Risk Control", "Consistent Performance"]
    },
    {
      title: "Long-term Focus",
      description: "Emphasis on long-term growth rather than short-term fluctuations",
      icon: "📊",
      benefits: ["Compound Growth", "Lower Volatility", "Wealth Building"]
    }
  ];

  // Performance Metrics
  const performanceMetrics = [
    { metric: "Average Annual Return", value: "12.8%", change: "+2.3%" },
    { metric: "Risk-Adjusted Return", value: "9.4%", change: "+1.1%" },
    { metric: "Portfolio Volatility", value: "8.2%", change: "-0.5%" },
    { metric: "Sharpe Ratio", value: "1.56", change: "+0.12" }
  ];

  // Investment Process
  const investmentProcess = [
    { step: "1", title: "Assessment", description: "Evaluate financial goals and risk tolerance" },
    { step: "2", title: "Strategy", description: "Develop personalized investment strategy" },
    { step: "3", title: "Implementation", description: "Execute investments across selected funds" },
    { step: "4", title: "Monitoring", description: "Regular portfolio reviews and adjustments" },
    { step: "5", title: "Reporting", description: "Detailed performance reports and updates" }
  ];

  // Calculate average performance
  const calculateAverageReturn = () => {
    const total = investmentFunds.reduce((sum, fund) => {
      const returnNum = parseFloat(fund.returns);
      return sum + (isNaN(returnNum) ? 0 : returnNum);
    }, 0);
    return (total / investmentFunds.length).toFixed(1);
  };

  // Get selected fund
  const selectedFundData = investmentFunds[selectedFund];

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
              <span className="text-white font-semibold">Investments</span>
            </motion.div>
            
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Grow Your <span className="text-orange-400">Wealth</span> Smartly
            </motion.h1>
            
            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Expertly managed investment funds designed to maximize returns while managing risk 
              for your retirement portfolio.
            </motion.p>

            {/* Average Return */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="inline-block px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <div className="text-2xl md:text-3xl font-bold text-white">{calculateAverageReturn()}%</div>
              <div className="text-blue-200 text-sm">Average Annual Return</div>
            </motion.div>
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

      {/* Navigation Tabs */}
      <div className="sticky top-20 z-40 bg-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 py-4">
            {[
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'strategies', label: 'Strategies' },
              { id: 'performance', label: 'Performance' },
              { id: 'process', label: 'Process' }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Portfolio Tab */}
        {activeTab === 'portfolio' && (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            {/* Funds Grid */}
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-blue-950 mb-4">
                  Our <span className="text-orange-500">Investment</span> Funds
                </h2>
                <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
                  Choose from a range of professionally managed funds tailored to different risk appetites and goals.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {investmentFunds.map((fund, idx) => (
                  <motion.div
                    key={fund.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    onClick={() => setSelectedFund(idx)}
                    className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 cursor-pointer ${
                      selectedFund === idx ? 'border-orange-500' : 'border-blue-100'
                    }`}
                  >
                    {/* Fund Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-linear-to-br ${fund.color}`}>
                        <span className="text-2xl">{fund.icon}</span>
                      </div>
                      <div className={`px-3 py-1 rounded-full ${
                        fund.riskLevel === 'Very Low' ? 'bg-green-100 text-green-700' :
                        fund.riskLevel === 'Low' ? 'bg-blue-100 text-blue-700' :
                        fund.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        fund.riskLevel === 'Medium-High' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      } text-sm font-semibold`}>
                        {fund.riskLevel}
                      </div>
                    </div>

                    {/* Fund Details */}
                    <h3 className="text-xl font-bold text-blue-950 mb-2">{fund.name}</h3>
                    <div className="text-blue-600 font-semibold mb-3">{fund.category}</div>
                    
                    <p className="text-blue-700/80 text-sm mb-6">{fund.description}</p>

                    {/* Returns & Min Investment */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-blue-600 text-sm">Annual Returns</div>
                        <div className="text-2xl font-bold text-green-600">{fund.returns}</div>
                      </div>
                      <div>
                        <div className="text-blue-600 text-sm">Minimum Investment</div>
                        <div className="text-lg font-bold text-blue-950">{fund.minInvestment}</div>
                      </div>
                    </div>

                    {/* Asset Allocation */}
                    <div className="mb-4">
                      <div className="text-blue-600 text-sm mb-2">Asset Allocation</div>
                      <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                        <div className="flex h-full">
                          <div 
                            className="bg-blue-500" 
                            style={{ width: `${fund.allocation.equity}%` }}
                          />
                          <div 
                            className="bg-green-500" 
                            style={{ width: `${fund.allocation.bonds}%` }}
                          />
                          <div 
                            className="bg-gray-400" 
                            style={{ width: `${fund.allocation.cash}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex justify-between text-xs text-blue-600 mt-1">
                        <span>Equity: {fund.allocation.equity}%</span>
                        <span>Bonds: {fund.allocation.bonds}%</span>
                        <span>Cash: {fund.allocation.cash}%</span>
                      </div>
                    </div>

                    {/* Select Button */}
                    <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                      selectedFund === idx
                        ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white'
                        : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                    }`}>
                      {selectedFund === idx ? 'Selected' : 'Select Fund'}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Selected Fund Details */}
            {selectedFundData && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-linear-to-r from-blue-50 to-blue-100 rounded-3xl p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Fund Details */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-4 rounded-xl bg-linear-to-br ${selectedFundData.color}`}>
                        <span className="text-3xl">{selectedFundData.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-blue-950">{selectedFundData.name}</h3>
                        <div className="text-blue-600 font-semibold">{selectedFundData.category}</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl">
                          <div className="text-blue-600 text-sm">Risk Level</div>
                          <div className="text-lg font-bold text-blue-950">{selectedFundData.riskLevel}</div>
                        </div>
                        <div className="bg-white p-4 rounded-xl">
                          <div className="text-blue-600 text-sm">Minimum Investment</div>
                          <div className="text-lg font-bold text-blue-950">{selectedFundData.minInvestment}</div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl">
                        <div className="text-blue-600 text-sm mb-2">Performance Trend</div>
                        <div className="flex items-end h-16 gap-1">
                          {selectedFundData.performance.map((value, idx) => (
                            <div
                              key={idx}
                              className="flex-1 bg-linear-to-t from-blue-500 to-blue-600 rounded-t"
                              style={{ height: `${value * 3}px` }}
                            />
                          ))}
                        </div>
                        <div className="flex justify-between text-xs text-blue-600 mt-2">
                          <span>Jan</span>
                          <span>Mar</span>
                          <span>May</span>
                          <span>Jul</span>
                          <span>Sep</span>
                          <span>Nov</span>
                          <span>Dec</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Investment Calculator */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <h4 className="text-xl font-bold text-blue-950 mb-4">Investment Calculator</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-blue-600 text-sm mb-2">Investment Amount (Ksh)</label>
                        <input
                          type="range"
                          min="5000"
                          max="1000000"
                          step="5000"
                          defaultValue="100000"
                          className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-blue-600 text-sm mt-1">
                          <span>5,000</span>
                          <span>500,000</span>
                          <span>1,000,000</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-blue-600 text-sm mb-2">Investment Period (Years)</label>
                        <div className="flex gap-2">
                          {[5, 10, 15, 20].map((years) => (
                            <button
                              key={years}
                              className="flex-1 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold"
                            >
                              {years} Years
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-100">
                        <div className="flex justify-between mb-2">
                          <span className="text-blue-600">Projected Value</span>
                          <span className="text-2xl font-bold text-green-600">Ksh 2,156,432</span>
                        </div>
                        <div className="text-blue-500 text-sm">
                          Based on {selectedFundData.returns} annual returns
                        </div>
                      </div>

                      <button className="w-full py-3 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold hover:shadow-lg transition-all duration-300">
                        Invest Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Strategies Tab */}
        {activeTab === 'strategies' && (
          <motion.div
            key="strategies"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-blue-950 mb-4">
                Investment <span className="text-orange-500">Strategies</span>
              </h2>
              <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
                Our proven investment strategies are designed to maximize returns while managing risk effectively.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {strategies.map((strategy, idx) => (
                <motion.div
                  key={strategy.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-3xl">{strategy.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-blue-950">{strategy.title}</h3>
                      <p className="text-blue-700/80 mt-1">{strategy.description}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-blue-100">
                    <div className="text-blue-600 font-semibold mb-2">Key Benefits</div>
                    <div className="flex flex-wrap gap-2">
                      {strategy.benefits.map((benefit, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <motion.div
            key="performance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-blue-950 mb-4">
                Performance <span className="text-orange-500">Metrics</span>
              </h2>
              <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
                Track our performance with comprehensive metrics and detailed analysis.
              </p>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {performanceMetrics.map((metric, idx) => (
                <motion.div
                  key={metric.metric}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-blue-950 mb-1">{metric.value}</div>
                  <div className="text-blue-700 font-semibold mb-2">{metric.metric}</div>
                  <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm ${
                    metric.change.startsWith('+') 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {metric.change}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Performance Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
              <h3 className="text-xl font-bold text-blue-950 mb-6">5-Year Performance Comparison</h3>
              
              <div className="h-64 flex items-end gap-2 mb-4">
                {[20, 35, 45, 60, 75, 90, 85, 95, 110, 125, 140, 150].map((value, idx) => (
                  <div key={idx} className="flex-1">
                    <div
                      className="bg-linear-to-t from-blue-500 to-blue-600 rounded-t"
                      style={{ height: `${value * 2}px` }}
                    />
                    <div className="text-center text-blue-600 text-xs mt-1">{2019 + idx}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded" />
                  <span className="text-blue-700">Our Funds</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-300 rounded" />
                  <span className="text-blue-700">Market Average</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Process Tab */}
        {activeTab === 'process' && (
          <motion.div
            key="process"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-blue-950 mb-4">
                Investment <span className="text-orange-500">Process</span>
              </h2>
              <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
                Our systematic approach ensures your investments are managed professionally and efficiently.
              </p>
            </div>

            {/* Process Steps */}
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-0 right-0 top-12 h-1 bg-linear-to-r from-blue-500 via-blue-400 to-blue-500 hidden md:block" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {investmentProcess.map((step, idx) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 text-center">
                      {/* Step Number */}
                      <div className="w-12 h-12 rounded-full bg-linear-to-r from-blue-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-xl font-bold">{step.step}</span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-blue-950 mb-2">{step.title}</h3>
                      <p className="text-blue-700/80 text-sm">{step.description}</p>
                    </div>

                    {/* Arrow for mobile */}
                    {idx < investmentProcess.length - 1 && (
                      <div className="md:hidden flex justify-center my-4">
                        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-linear-to-r from-blue-900 to-blue-950 rounded-3xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Investing?</h3>
              <p className="text-blue-200 mb-6 max-w-xl mx-auto">
                Begin your investment journey with our expert guidance and proven strategies.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/member-form">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Open Investment Account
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
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default InvestmentsPage;