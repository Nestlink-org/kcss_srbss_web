"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const PortfolioPage = () => {
  const [activeView, setActiveView] = useState('overview');
  const [timeRange, setTimeRange] = useState('1y');
  const [portfolioValue, setPortfolioValue] = useState(1568423);
  
  // Portfolio Holdings
  const portfolioHoldings = [
    {
      id: 1,
      name: "Retirement Growth Fund",
      symbol: "RGF",
      allocation: 35,
      value: 549000,
      shares: 4500,
      price: 122.00,
      change: "+2.45%",
      type: "Equity Fund",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      name: "Secure Income Fund",
      symbol: "SIF",
      allocation: 25,
      value: 392105,
      shares: 3200,
      price: 122.53,
      change: "+0.85%",
      type: "Bond Fund",
      color: "from-green-500 to-green-600"
    },
    {
      id: 3,
      name: "Balanced Advantage Fund",
      symbol: "BAF",
      allocation: 20,
      value: 313684,
      shares: 2500,
      price: 125.47,
      change: "+1.23%",
      type: "Hybrid Fund",
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 4,
      name: "Technology Innovation Fund",
      symbol: "TIF",
      allocation: 10,
      value: 156842,
      shares: 1200,
      price: 130.70,
      change: "+3.67%",
      type: "Sector Fund",
      color: "from-orange-500 to-orange-600"
    },
    {
      id: 5,
      name: "Sustainable Future Fund",
      symbol: "SFF",
      allocation: 7,
      value: 109789,
      shares: 900,
      price: 121.99,
      change: "+1.89%",
      type: "ESG Fund",
      color: "from-teal-500 to-teal-600"
    },
    {
      id: 6,
      name: "Money Market Fund",
      symbol: "MMF",
      allocation: 3,
      value: 47052,
      shares: 3800,
      price: 12.38,
      change: "+0.32%",
      type: "Liquidity Fund",
      color: "from-gray-500 to-gray-600"
    }
  ];

  // Performance Data
  const performanceData = {
    '1d': { value: -0.25, data: [100, 99.8, 99.9, 99.7, 99.5, 99.75] },
    '1w': { value: 1.23, data: [100, 100.5, 101.2, 100.8, 101.0, 101.5, 101.23] },
    '1m': { value: 2.45, data: [100, 101, 102, 101.5, 102.5, 102.45] },
    '1y': { value: 15.68, data: [85, 88, 92, 95, 100, 105, 110, 115, 115.68] },
    '5y': { value: 68.42, data: [60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 168.42] }
  };

  // Recent Transactions
  const recentTransactions = [
    { date: "2024-12-15", type: "Contribution", amount: 25000, status: "Completed" },
    { date: "2024-12-10", type: "Dividend", amount: 8450, status: "Completed" },
    { date: "2024-12-05", type: "Reinvestment", amount: 8450, status: "Completed" },
    { date: "2024-12-01", type: "Contribution", amount: 25000, status: "Completed" },
    { date: "2024-11-25", type: "Withdrawal", amount: -15000, status: "Completed" }
  ];

  // Portfolio Statistics
  const portfolioStats = [
    { label: "Total Contributions", value: "Ksh 1,250,000", change: "+250,000 this year" },
    { label: "Total Returns", value: "Ksh 318,423", change: "+15.68% annualized" },
    { label: "Monthly Contributions", value: "Ksh 25,000", change: "Auto-debit active" },
    { label: "Next Statement", value: "Dec 31, 2024", change: "12 days remaining" }
  ];

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Calculate totals
  const totalContributions = portfolioStats[0].value;
  const totalReturns = portfolioStats[1].value;
  const currentPerformance = performanceData[timeRange as keyof typeof performanceData];

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Back Navigation */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/investments" 
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold group"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Investments
            </Link>

            <div className="flex items-center gap-4">
              <span className="text-blue-600 font-semibold">Portfolio #PTF001568</span>
              <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                Active
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Header */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Portfolio Value */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 bg-linear-to-r from-blue-900 to-blue-950 rounded-2xl p-6 text-white"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                  <div className="text-blue-200 mb-1">Total Portfolio Value</div>
                  <div className="text-3xl md:text-4xl font-bold">{formatCurrency(portfolioValue)}</div>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="text-green-400 text-2xl font-bold">+{currentPerformance.value}%</div>
                  <div className="text-blue-200 text-sm">Past {timeRange === '1y' ? 'year' : timeRange === '1m' ? 'month' : timeRange}</div>
                </div>
              </div>

              {/* Performance Chart */}
              <div className="h-32">
                <div className="flex items-end h-24 gap-1">
                  {currentPerformance.data.map((value, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ height: 0 }}
                      animate={{ height: `${(value - 85) / 1.5}%` }}
                      transition={{ duration: 1, delay: idx * 0.05 }}
                      className="flex-1 bg-linear-to-t from-orange-500 to-orange-600 rounded-t"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Today's Change", value: "-0.25%", color: "text-red-500" },
                { label: "YTD Return", value: "15.68%", color: "text-green-500" },
                { label: "Risk Level", value: "Moderate", color: "text-blue-500" },
                { label: "Last Updated", value: "Today", color: "text-blue-500" }
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow border border-blue-100"
                >
                  <div className="text-blue-600 text-sm mb-1">{stat.label}</div>
                  <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Time Range Selector */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: '1d', label: '1D' },
              { id: '1w', label: '1W' },
              { id: '1m', label: '1M' },
              { id: '1y', label: '1Y' },
              { id: '5y', label: '5Y' }
            ].map((range) => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  timeRange === range.id
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="sticky top-32 z-30 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 py-4">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'holdings', label: 'Holdings' },
              { id: 'performance', label: 'Performance' },
              { id: 'transactions', label: 'Transactions' },
              { id: 'tools', label: 'Tools' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  activeView === tab.id
                    ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeView === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Portfolio Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {portfolioStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
                >
                  <div className="text-blue-600 text-sm mb-2">{stat.label}</div>
                  <div className="text-2xl font-bold text-blue-950 mb-1">{stat.value}</div>
                  <div className="text-blue-500 text-sm">{stat.change}</div>
                </motion.div>
              ))}
            </div>

            {/* Asset Allocation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Allocation Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
                <h3 className="text-xl font-bold text-blue-950 mb-6">Asset Allocation</h3>
                
                <div className="flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    {/* Pie Chart Sectors */}
                    {portfolioHoldings.map((holding, idx) => {
                      const totalDegrees = 360;
                      const startDeg = portfolioHoldings.slice(0, idx).reduce((acc, h) => acc + (h.allocation / 100 * totalDegrees), 0);
                      const sectorDeg = holding.allocation / 100 * totalDegrees;
                      
                      return (
                        <div
                          key={holding.id}
                          className="absolute top-0 left-0 w-full h-full"
                          style={{
                            clipPath: `conic-gradient(from ${startDeg}deg, var(--color) 0 ${sectorDeg}deg, transparent ${sectorDeg}deg 360deg)`
                          }}
                        >
                          <div className={`w-full h-full bg-linear-to-br ${holding.color}`} />
                        </div>
                      );
                    })}
                    
                    {/* Center Text */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white w-32 h-32 rounded-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-950">100%</div>
                        <div className="text-blue-600 text-sm">Allocated</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {portfolioHoldings.map((holding) => (
                    <div key={holding.id} className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full bg-linear-to-br ${holding.color}`} />
                      <div className="text-sm text-blue-700">
                        {holding.name} ({holding.allocation}%)
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Profile */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
                <h3 className="text-xl font-bold text-blue-950 mb-6">Risk Profile</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-blue-700">Current Risk Level</span>
                      <span className="font-bold text-blue-950">Moderate</span>
                    </div>
                    <div className="h-3 bg-blue-100 rounded-full overflow-hidden">
                      <div className="h-full bg-linear-to-r from-green-500 via-yellow-500 to-red-500 w-3/4" />
                    </div>
                    <div className="flex justify-between text-xs text-blue-600 mt-1">
                      <span>Conservative</span>
                      <span>Moderate</span>
                      <span>Aggressive</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="text-blue-700 text-sm mb-1">Recommended for:</div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                          Retirement Planning
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                          Medium-term Goals
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                          Balanced Growth
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="text-blue-700 text-sm mb-1">Time Horizon:</div>
                      <div className="text-lg font-bold text-blue-950">10-15 Years</div>
                    </div>
                  </div>

                  <button className="w-full py-3 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 text-white font-semibold hover:shadow-lg transition-all duration-300">
                    Adjust Risk Profile
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Holdings Tab */}
        {activeView === 'holdings' && (
          <motion.div
            key="holdings"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 p-6 border-b border-blue-100 bg-blue-50">
                <div className="col-span-4 font-semibold text-blue-700">Fund</div>
                <div className="col-span-2 font-semibold text-blue-700">Allocation</div>
                <div className="col-span-2 font-semibold text-blue-700">Value</div>
                <div className="col-span-2 font-semibold text-blue-700">Shares</div>
                <div className="col-span-2 font-semibold text-blue-700">Today's Change</div>
              </div>

              {/* Holdings List */}
              {portfolioHoldings.map((holding, idx) => (
                <motion.div
                  key={holding.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="grid grid-cols-12 gap-4 p-6 border-b border-blue-100 hover:bg-blue-50/50 transition-colors duration-300"
                >
                  {/* Fund Name */}
                  <div className="col-span-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-linear-to-br ${holding.color}`}>
                        <span className="text-white font-bold">{holding.symbol.charAt(0)}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-blue-950">{holding.name}</div>
                        <div className="text-blue-600 text-sm">{holding.type}</div>
                      </div>
                    </div>
                  </div>

                  {/* Allocation */}
                  <div className="col-span-2">
                    <div className="text-lg font-bold text-blue-950">{holding.allocation}%</div>
                    <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-linear-to-r ${holding.color} rounded-full`}
                        style={{ width: `${holding.allocation}%` }}
                      />
                    </div>
                  </div>

                  {/* Value */}
                  <div className="col-span-2">
                    <div className="font-bold text-blue-950">{formatCurrency(holding.value)}</div>
                    <div className="text-blue-600 text-sm">{holding.shares.toLocaleString()} shares</div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2">
                    <div className="font-bold text-blue-950">Ksh {holding.price.toFixed(2)}</div>
                    <div className="text-blue-600 text-sm">Per share</div>
                  </div>

                  {/* Change */}
                  <div className={`col-span-2 font-bold ${
                    holding.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {holding.change}
                  </div>
                </motion.div>
              ))}

              {/* Total Row */}
              <div className="grid grid-cols-12 gap-4 p-6 bg-blue-50">
                <div className="col-span-4 font-bold text-blue-950">Total Portfolio</div>
                <div className="col-span-2 font-bold text-blue-950">100%</div>
                <div className="col-span-2 font-bold text-blue-950">{formatCurrency(portfolioValue)}</div>
                <div className="col-span-4 font-bold text-green-600">+{currentPerformance.value}% overall</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold hover:shadow-lg transition-all duration-300">
                Add Funds
              </button>
              <button className="px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition-all duration-300">
                Rebalance Portfolio
              </button>
              <button className="px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition-all duration-300">
                Download Statement
              </button>
            </div>
          </motion.div>
        )}

        {/* Performance Tab */}
        {activeView === 'performance' && (
          <motion.div
            key="performance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Performance Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
                <h3 className="text-xl font-bold text-blue-950 mb-6">Portfolio Growth</h3>
                
                <div className="h-64">
                  <div className="flex items-end h-48 gap-2 mb-4">
                    {performanceData['5y'].data.map((value, idx) => (
                      <div key={idx} className="flex-1">
                        <div
                          className="bg-linear-to-t from-blue-500 to-blue-600 rounded-t"
                          style={{ height: `${(value - 60) / 2}px` }}
                        />
                        <div className="text-center text-blue-600 text-xs mt-1">
                          {2019 + Math.floor(idx / 3)}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-center text-blue-700">
                    5-Year Growth: <span className="font-bold text-green-600">+{performanceData['5y'].value}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
                <h3 className="text-xl font-bold text-blue-950 mb-6">Returns Comparison</h3>
                
                <div className="space-y-4">
                  {[
                    { label: "Your Portfolio", value: "15.68%", color: "from-blue-500 to-blue-600" },
                    { label: "Market Benchmark", value: "12.34%", color: "from-gray-400 to-gray-500" },
                    { label: "Peer Average", value: "13.89%", color: "from-purple-400 to-purple-500" }
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-blue-700">{item.label}</span>
                        <span className={`font-bold ${
                          idx === 0 ? 'text-green-600' : 'text-blue-950'
                        }`}>
                          {item.value}
                        </span>
                      </div>
                      <div className="h-3 bg-blue-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-linear-to-r ${item.color} rounded-full`}
                          style={{ width: `${parseFloat(item.value) * 6}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                  <div className="text-blue-700 text-sm mb-1">Performance Note</div>
                  <div className="text-blue-800">
                    Your portfolio is outperforming the market benchmark by <span className="font-bold text-green-600">3.34%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Metrics */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
              <h3 className="text-xl font-bold text-blue-950 mb-6">Detailed Performance Metrics</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { metric: "Alpha", value: "2.34", description: "Excess return vs benchmark" },
                  { metric: "Beta", value: "0.89", description: "Market volatility sensitivity" },
                  { metric: "Sharpe Ratio", value: "1.56", description: "Risk-adjusted returns" },
                  { metric: "Max Drawdown", value: "-8.23%", description: "Worst peak-to-trough" }
                ].map((metric, idx) => (
                  <div key={idx} className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-950 mb-1">{metric.value}</div>
                    <div className="text-blue-700 font-semibold mb-1">{metric.metric}</div>
                    <div className="text-blue-600 text-sm">{metric.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Transactions Tab */}
        {activeView === 'transactions' && (
          <motion.div
            key="transactions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 p-6 border-b border-blue-100 bg-blue-50">
                <div className="col-span-3 font-semibold text-blue-700">Date</div>
                <div className="col-span-3 font-semibold text-blue-700">Transaction Type</div>
                <div className="col-span-3 font-semibold text-blue-700">Amount (Ksh)</div>
                <div className="col-span-3 font-semibold text-blue-700">Status</div>
              </div>

              {/* Transactions List */}
              {recentTransactions.map((transaction, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="grid grid-cols-12 gap-4 p-6 border-b border-blue-100 hover:bg-blue-50/50 transition-colors duration-300"
                >
                  <div className="col-span-3 text-blue-950">{transaction.date}</div>
                  <div className="col-span-3">
                    <div className="font-medium text-blue-950">{transaction.type}</div>
                  </div>
                  <div className={`col-span-3 font-bold ${
                    transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString()}
                  </div>
                  <div className="col-span-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      {transaction.status}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Transaction Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-linear-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                <div className="text-sm opacity-90 mb-1">This Month</div>
                <div className="text-2xl font-bold">+Ksh 50,000</div>
                <div className="text-sm opacity-90 mt-1">Total Contributions</div>
              </div>
              
              <div className="bg-linear-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
                <div className="text-sm opacity-90 mb-1">This Year</div>
                <div className="text-2xl font-bold">+Ksh 250,000</div>
                <div className="text-sm opacity-90 mt-1">Total Contributions</div>
              </div>
              
              <div className="bg-linear-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
                <div className="text-sm opacity-90 mb-1">Next Contribution</div>
                <div className="text-2xl font-bold">Jan 1, 2025</div>
                <div className="text-sm opacity-90 mt-1">Scheduled</div>
              </div>
            </div>

            {/* Transaction Actions */}
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold hover:shadow-lg transition-all duration-300">
                Make Contribution
              </button>
              <button className="px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition-all duration-300">
                Request Withdrawal
              </button>
              <button className="px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition-all duration-300">
                View All Transactions
              </button>
            </div>
          </motion.div>
        )}

        {/* Tools Tab */}
        {activeView === 'tools' && (
          <motion.div
            key="tools"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Retirement Calculator",
                  description: "Project your retirement savings based on current contributions",
                  icon: "🧮",
                  action: "Calculate"
                },
                {
                  title: "Portfolio Simulator",
                  description: "Test different investment strategies and see potential outcomes",
                  icon: "🎮",
                  action: "Simulate"
                },
                {
                  title: "Risk Assessment",
                  description: "Take our quiz to determine your optimal risk profile",
                  icon: "⚖️",
                  action: "Assess"
                },
                {
                  title: "Contribution Planner",
                  description: "Plan your future contributions for optimal growth",
                  icon: "📅",
                  action: "Plan"
                },
                {
                  title: "Tax Calculator",
                  description: "Calculate tax implications of your investments",
                  icon: "🧾",
                  action: "Calculate"
                },
                {
                  title: "Goal Tracker",
                  description: "Track progress towards your financial goals",
                  icon: "🎯",
                  action: "Track"
                }
              ].map((tool, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{tool.icon}</div>
                  <h3 className="text-lg font-bold text-blue-950 mb-2">{tool.title}</h3>
                  <p className="text-blue-700/80 text-sm mb-4">{tool.description}</p>
                  <button className="w-full py-3 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 text-white font-semibold hover:shadow-lg transition-all duration-300">
                    {tool.action}
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-linear-to-r from-blue-900 to-blue-950 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Quick Actions</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button className="p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300">
                  <div className="text-lg font-semibold mb-1">Download Statement</div>
                  <div className="text-blue-200 text-sm">PDF Report</div>
                </button>
                
                <button className="p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300">
                  <div className="text-lg font-semibold mb-1">Update Profile</div>
                  <div className="text-blue-200 text-sm">Personal Details</div>
                </button>
                
                <button className="p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300">
                  <div className="text-lg font-semibold mb-1">Contact Advisor</div>
                  <div className="text-blue-200 text-sm">Get Help</div>
                </button>
                
                <button className="p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300">
                  <div className="text-lg font-semibold mb-1">Set Alerts</div>
                  <div className="text-blue-200 text-sm">Notifications</div>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PortfolioPage;