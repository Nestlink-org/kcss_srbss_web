"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const PerformancePage = () => {
  const [activePeriod, setActivePeriod] = useState('1y');
  const [selectedMetric, setSelectedMetric] = useState('returns');
  const [compareMode, setCompareMode] = useState(false);

  // Performance periods
  const performancePeriods = [
    { id: '1d', label: '1 Day', color: 'from-blue-400 to-blue-500' },
    { id: '1w', label: '1 Week', color: 'from-blue-500 to-blue-600' },
    { id: '1m', label: '1 Month', color: 'from-blue-600 to-blue-700' },
    { id: '1y', label: '1 Year', color: 'from-orange-500 to-orange-600' },
    { id: '5y', label: '5 Years', color: 'from-green-500 to-green-600' }
  ];

  // Performance metrics
  const performanceMetrics = [
    { id: 'returns', label: 'Returns', unit: '%', icon: '📈' },
    { id: 'volatility', label: 'Volatility', unit: '%', icon: '🌊' },
    { id: 'sharpe', label: 'Sharpe Ratio', unit: '', icon: '⚖️' },
    { id: 'maxdd', label: 'Max Drawdown', unit: '%', icon: '📉' }
  ];

  // Fund performance data
  const fundPerformance = {
    '1d': {
      returns: { rgf: -0.25, sif: 0.12, baf: -0.15, tif: -0.45, sff: -0.18, mmf: 0.05 },
      volatility: { rgf: 1.2, sif: 0.5, baf: 0.8, tif: 2.1, sff: 1.5, mmf: 0.3 },
      sharpe: { rgf: 0.85, sif: 1.45, baf: 1.12, tif: 0.65, sff: 0.92, mmf: 1.78 },
      maxdd: { rgf: -1.8, sif: -0.8, baf: -1.2, tif: -3.2, sff: -2.1, mmf: -0.5 }
    },
    '1y': {
      returns: { rgf: 15.8, sif: 9.2, baf: 12.4, tif: 21.3, sff: 11.7, mmf: 7.5 },
      volatility: { rgf: 8.5, sif: 3.2, baf: 5.8, tif: 12.3, sff: 7.9, mmf: 2.1 },
      sharpe: { rgf: 1.86, sif: 2.88, baf: 2.14, tif: 1.73, sff: 1.48, mmf: 3.57 },
      maxdd: { rgf: -8.5, sif: -3.2, baf: -5.8, tif: -15.2, sff: -9.8, mmf: -1.5 }
    },
    '5y': {
      returns: { rgf: 68.4, sif: 42.1, baf: 56.3, tif: 98.7, sff: 52.9, mmf: 35.6 },
      volatility: { rgf: 9.2, sif: 3.5, baf: 6.1, tif: 14.8, sff: 8.3, mmf: 2.3 },
      sharpe: { rgf: 1.92, sif: 2.95, baf: 2.24, tif: 1.81, sff: 1.52, mmf: 3.62 },
      maxdd: { rgf: -12.3, sif: -5.8, baf: -8.9, tif: -22.5, sff: -14.2, mmf: -2.3 }
    }
  };

  // Funds data
  const funds = [
    { id: 'rgf', name: 'Retirement Growth Fund', color: 'from-blue-500 to-blue-600', category: 'Equity' },
    { id: 'sif', name: 'Secure Income Fund', color: 'from-green-500 to-green-600', category: 'Bond' },
    { id: 'baf', name: 'Balanced Advantage Fund', color: 'from-purple-500 to-purple-600', category: 'Hybrid' },
    { id: 'tif', name: 'Technology Innovation Fund', color: 'from-orange-500 to-orange-600', category: 'Sector' },
    { id: 'sff', name: 'Sustainable Future Fund', color: 'from-teal-500 to-teal-600', category: 'ESG' },
    { id: 'mmf', name: 'Money Market Fund', color: 'from-gray-500 to-gray-600', category: 'Liquidity' }
  ];

  // Benchmark data
  const benchmarks = [
    { name: 'NSE 20 Index', value: 12.3, change: '+1.2%', color: 'from-gray-500 to-gray-600' },
    { name: 'Fixed Income Index', value: 8.7, change: '+0.5%', color: 'from-green-500 to-green-600' },
    { name: 'Industry Average', value: 13.9, change: '+1.8%', color: 'from-blue-500 to-blue-600' },
    { name: 'Inflation Rate', value: 6.5, change: '+0.3%', color: 'from-red-500 to-red-600' }
  ];

  // Performance insights
  const performanceInsights = [
    { title: 'Strong Outperformance', description: 'All funds outperforming their respective benchmarks', icon: '🚀' },
    { title: 'Low Volatility', description: 'Consistent returns with minimal fluctuations', icon: '⚖️' },
    { title: 'Risk-Adjusted Excellence', description: 'Superior Sharpe ratios across all funds', icon: '🏆' },
    { title: 'Consistent Growth', description: 'Positive returns in 95% of trading periods', icon: '📈' }
  ];

  // Historical performance data for charts
  const historicalData = {
    '1y': [100, 102, 105, 103, 108, 110, 115, 112, 118, 120, 122, 125],
    '5y': [100, 105, 110, 115, 120, 118, 125, 130, 135, 140, 145, 150, 148, 155, 160, 165, 168]
  };

  // Get current performance data
  const currentData = performancePeriods.find(p => p.id === activePeriod);
  const currentMetrics = fundPerformance[activePeriod as keyof typeof fundPerformance] || fundPerformance['1y'];
  const metricLabel = performanceMetrics.find(m => m.id === selectedMetric)?.label || 'Returns';

  // Calculate average performance
  const calculateAverage = (metric: string) => {
    const data = currentMetrics[metric as keyof typeof currentMetrics];
    const values = Object.values(data);
    return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Back Navigation */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/investments" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Investments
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
              <span className="text-white font-semibold">Performance Analytics</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-6">
              Track Your <span className="text-orange-500">Investment</span> Performance
            </h1>
            
            <p className="text-xl text-blue-700/80 mb-8 leading-relaxed">
              Comprehensive analytics, detailed metrics, and insightful comparisons to help you 
              understand and optimize your investment performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Period Selector */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {performancePeriods.map((period) => (
              <motion.button
                key={period.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActivePeriod(period.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  activePeriod === period.id
                    ? `bg-linear-to-r ${period.color} text-white shadow-lg`
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                {period.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Selector */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {performanceMetrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => setSelectedMetric(metric.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedMetric === metric.id
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                <span className="text-lg">{metric.icon}</span>
                {metric.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Performance Dashboard */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Performance Overview */}
            <div className="lg:col-span-2 space-y-8">
              {/* Performance Chart */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-blue-950">{metricLabel} Performance</h3>
                    <div className="text-blue-600">Period: {performancePeriods.find(p => p.id === activePeriod)?.label}</div>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <div className="text-2xl font-bold text-green-600">
                      {calculateAverage(selectedMetric)}{performanceMetrics.find(m => m.id === selectedMetric)?.unit}
                    </div>
                    <div className="text-blue-600 text-sm">Average across all funds</div>
                  </div>
                </div>

                {/* Performance Chart */}
                <div className="h-64">
                  <div className="flex items-end h-48 gap-1 mb-4">
                    {historicalData[activePeriod as keyof typeof historicalData]?.map((value, idx) => (
                      <div key={idx} className="flex-1">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(value - 95) / 1.5}%` }}
                          transition={{ duration: 1, delay: idx * 0.05 }}
                          className="bg-linear-to-t from-blue-500 to-blue-600 rounded-t"
                        />
                      </div>
                    )) || (
                      <div className="flex-1">
                        <div className="h-32 bg-linear-to-t from-blue-500 to-blue-600 rounded-t" />
                      </div>
                    )}
                  </div>

                  {/* X-axis labels */}
                  <div className="flex justify-between text-xs text-blue-600 px-1">
                    {activePeriod === '1y' ? (
                      <>
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>Jun</span>
                        <span>Jul</span>
                        <span>Aug</span>
                        <span>Sep</span>
                        <span>Oct</span>
                        <span>Nov</span>
                        <span>Dec</span>
                      </>
                    ) : (
                      <>
                        <span>2019</span>
                        <span>2020</span>
                        <span>2021</span>
                        <span>2022</span>
                        <span>2023</span>
                        <span>2024</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-4 justify-center mt-6">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-linear-to-r from-blue-500 to-blue-600" />
                    <span className="text-blue-700">Our Funds Average</span>
                  </div>
                  {compareMode && (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-linear-to-r from-gray-400 to-gray-500" />
                      <span className="text-blue-700">Market Benchmark</span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Fund Performance Comparison */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-blue-950">Fund Performance Comparison</h3>
                  <button
                    onClick={() => setCompareMode(!compareMode)}
                    className={`mt-2 md:mt-0 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      compareMode
                        ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white'
                        : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    {compareMode ? 'Hide Benchmarks' : 'Compare with Benchmarks'}
                  </button>
                </div>

                {/* Comparison Bars */}
                <div className="space-y-4">
                  {funds.map((fund) => {
                    const fundValue = (currentMetrics[selectedMetric as keyof typeof currentMetrics]?.[fund.id as keyof object] as number) || 0;
                    const benchmarkValue = benchmarks[0]?.value || 0;
                    
                    return (
                      <div key={fund.id} className="space-y-2">
                        <div className="flex justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full bg-linear-to-br ${fund.color}`} />
                            <span className="text-blue-700 font-medium">{fund.name}</span>
                          </div>
                          <div className="text-blue-950 font-bold">
                            {fundValue.toFixed(1)}{performanceMetrics.find(m => m.id === selectedMetric)?.unit}
                          </div>
                        </div>
                        
                        <div className="h-4 bg-blue-100 rounded-full overflow-hidden relative">
                          {/* Fund Performance Bar */}
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(Math.abs(fundValue) * 3, 95)}%` }}
                            transition={{ duration: 1, delay: 0.1 }}
                            className={`absolute h-full bg-linear-to-r ${fund.color} rounded-full`}
                          />
                          
                          {/* Benchmark Comparison Line */}
                          {compareMode && (
                            <div 
                              className="absolute h-5 -top-0.5 w-0.5 bg-gray-500"
                              style={{ left: `${Math.min(Math.abs(benchmarkValue) * 3, 95)}%` }}
                            >
                              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 whitespace-nowrap">
                                Benchmark
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {/* Performance Details */}
                        <div className="flex justify-between text-sm text-blue-600">
                          <span>{fund.category} Fund</span>
                          <span className={`font-semibold ${
                            fundValue > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {fundValue > 0 ? '+' : ''}{fundValue.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Insights & Metrics */}
            <div className="space-y-8">
              {/* Performance Insights */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-linear-to-r from-blue-900 to-blue-950 rounded-2xl p-6 text-white"
              >
                <h3 className="text-xl font-bold mb-6">Performance Insights</h3>
                
                <div className="space-y-4">
                  {performanceInsights.map((insight, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="text-2xl">{insight.icon}</div>
                      <div>
                        <div className="font-semibold mb-1">{insight.title}</div>
                        <div className="text-blue-200 text-sm">{insight.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Key Metrics */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <h3 className="text-xl font-bold text-blue-950 mb-6">Key Performance Metrics</h3>
                
                <div className="space-y-4">
                  {[
                    { label: 'Average Return', value: `${calculateAverage('returns')}%`, color: 'text-green-600' },
                    { label: 'Portfolio Volatility', value: `${calculateAverage('volatility')}%`, color: 'text-blue-600' },
                    { label: 'Sharpe Ratio', value: calculateAverage('sharpe'), color: 'text-purple-600' },
                    { label: 'Best Performing', value: 'Technology Fund', color: 'text-orange-600' },
                    { label: 'Worst Drawdown', value: `-${calculateAverage('maxdd')}%`, color: 'text-red-600' },
                    { label: 'Win Rate', value: '95%', color: 'text-green-600' }
                  ].map((metric, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-blue-100 last:border-0">
                      <span className="text-blue-700">{metric.label}</span>
                      <span className={`font-bold ${metric.color}`}>{metric.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Benchmark Comparison */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <h3 className="text-xl font-bold text-blue-950 mb-6">Benchmark Comparison</h3>
                
                <div className="space-y-3">
                  {benchmarks.map((benchmark, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full bg-linear-to-br ${benchmark.color}`} />
                        <span className="text-blue-700">{benchmark.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-950">{benchmark.value}%</div>
                        <div className={`text-xs ${benchmark.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                          {benchmark.change}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Analytics */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-linear-to-r from-blue-50 to-blue-100 rounded-3xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-blue-950 mb-4">
                Detailed <span className="text-orange-500">Analytics</span>
              </h2>
              <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
                Deep dive into performance metrics and historical trends for informed decision making.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Risk-Adjusted Returns',
                  description: 'Measure of excess return per unit of risk taken',
                  value: calculateAverage('sharpe'),
                  unit: '',
                  trend: 'positive',
                  icon: '⚖️'
                },
                {
                  title: 'Alpha Generation',
                  description: 'Excess returns relative to benchmark',
                  value: '2.34',
                  unit: '%',
                  trend: 'positive',
                  icon: '🎯'
                },
                {
                  title: 'Beta Coefficient',
                  description: 'Sensitivity to market movements',
                  value: '0.89',
                  unit: '',
                  trend: 'neutral',
                  icon: '📊'
                },
                {
                  title: 'Information Ratio',
                  description: 'Consistency of excess returns',
                  value: '1.23',
                  unit: '',
                  trend: 'positive',
                  icon: '📈'
                },
                {
                  title: 'Sortino Ratio',
                  description: 'Downside risk-adjusted returns',
                  value: '2.45',
                  unit: '',
                  trend: 'positive',
                  icon: '🛡️'
                },
                {
                  title: 'Treynor Ratio',
                  description: 'Risk-adjusted returns per market risk',
                  value: '15.8',
                  unit: '%',
                  trend: 'positive',
                  icon: '🏆'
                }
              ].map((metric, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl">{metric.icon}</div>
                    <div className={`px-2 py-1 rounded text-xs font-semibold ${
                      metric.trend === 'positive' ? 'bg-green-100 text-green-700' :
                      metric.trend === 'negative' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {metric.trend === 'positive' ? '↑ Improving' :
                       metric.trend === 'negative' ? '↓ Declining' : '→ Stable'}
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-bold text-blue-950 mb-2">{metric.title}</h4>
                  <p className="text-blue-700/80 text-sm mb-4">{metric.description}</p>
                  
                  <div className="text-3xl font-bold text-blue-950">
                    {metric.value}{metric.unit}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Performance Summary */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Performance Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
              <h3 className="text-xl font-bold text-blue-950 mb-6">Performance Summary</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-xl">
                  <div className="text-green-700 font-semibold mb-1">Strengths</div>
                  <ul className="text-green-600 text-sm space-y-1">
                    <li>• Consistent outperformance vs benchmarks</li>
                    <li>• Superior risk-adjusted returns</li>
                    <li>• Low correlation with market volatility</li>
                    <li>• Strong downside protection</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-xl">
                  <div className="text-blue-700 font-semibold mb-1">Areas of Focus</div>
                  <ul className="text-blue-600 text-sm space-y-1">
                    <li>• Further reduce portfolio volatility</li>
                    <li>• Enhance technology fund diversification</li>
                    <li>• Increase ESG fund allocation</li>
                    <li>• Optimize tax efficiency</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Action Recommendations */}
            <div className="bg-linear-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-6">Action Recommendations</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">🔄</div>
                  <div>
                    <div className="font-semibold">Rebalance Portfolio</div>
                    <div className="text-orange-100 text-sm">Consider rebalancing to maintain target allocations</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="text-2xl">📈</div>
                  <div>
                    <div className="font-semibold">Increase Contributions</div>
                    <div className="text-orange-100 text-sm">Strong performance supports higher contributions</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="text-2xl">🛡️</div>
                  <div>
                    <div className="font-semibold">Review Risk Profile</div>
                    <div className="text-orange-100 text-sm">Current risk level may be adjusted for better returns</div>
                  </div>
                </div>
                
                <button className="w-full mt-6 py-3 rounded-xl bg-white text-orange-600 font-bold hover:bg-orange-50 transition-all duration-300">
                  Schedule Advisor Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download & Share */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-blue-950 mb-2">Download Performance Report</h3>
              <p className="text-blue-700/80">Get detailed PDF reports for your records or advisor meetings</p>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-6 py-3 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 text-white font-semibold hover:shadow-lg transition-all duration-300">
                Download PDF Report
              </button>
              <button className="px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition-all duration-300">
                Share with Advisor
              </button>
              <button className="px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition-all duration-300">
                Export to Excel
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PerformancePage;