"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Target,
  ShieldCheck,
  Briefcase,
  HeartHandshake,
  Quote,
  CheckCircle,
  ArrowLeft,
  TrendingUp,
  Users,
  Award
} from 'lucide-react';

const MissionPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-300 via-white to-blue-300">
      {/* Back Navigation */}
      <div className="sticky top-20 z-40 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/about/about" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold">
            <ArrowLeft className="w-4 h-4" />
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-500 to-blue-600 mb-6">
              <Target className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">Our Mission</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">
              To <span className="text-orange-500">Ethically optimize</span> scheme resources, providing <span className="text-orange-500">timely</span> retirement benefits to members and their dependants
            </h1>
            
            <p className="text-xl text-blue-700/80 mb-8 leading-relaxed">
              We are committed to providing comprehensive retirement benefit schemes that ensure 
              financial security and peace of mind for our members.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-linear-to-r from-blue-50 to-blue-100 rounded-3xl p-8 md:p-12">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-xl bg-linear-to-r from-orange-500 to-orange-600">
                  <Quote className="w-8 h-8 text-white" />
                </div>
                <div>
                  <blockquote className="text-2xl italic text-blue-900 leading-relaxed mb-4">
                    "A future where members experience wellness and financial security in retirement."
                  </blockquote>
                  <div className="text-blue-800 font-semibold">
                    — Our Vision Statement
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              Our <span className="text-orange-500">Core</span> Values
            </h2>
            <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          {[
                          
                {
                  title: "Integrity",
                  description: "We uphold honesty and strong moral principles in everything we do",
                  icon: ShieldCheck,
                  color: "from-blue-500 to-blue-600"
                },
                {
                  title: "Reliability",
                  description: "We consistently deliver dependable and trustworthy services",
                  icon: CheckCircle,
                  color: "from-green-500 to-green-600"
                },
                {
                  title: "Professionalism",
                  description: "We act with competence, respect, and accountability at all times",
                  icon: Briefcase,
                  color: "from-orange-500 to-orange-600"
                },
                {
                  title: "Teamwork",
                  description: "We collaborate and support one another to achieve shared goals",
                  icon: Users,
                  color: "from-purple-500 to-purple-600"
                },
                {
                  title: "Empathy",
                  description: "We listen, understand, and genuinely care about our members’ needs",
                  icon: HeartHandshake,
                  color: "from-pink-500 to-pink-600"
                }


            ].map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100"
              >
                <div className={`p-4 rounded-xl bg-linear-to-br ${value.color} w-16 h-16 flex items-center justify-center mb-4`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-blue-950 mb-2">{value.title}</h3>
                <p className="text-blue-700/80">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              Our <span className="text-orange-500">Impact</span>
            </h2>
            <p className="text-xl text-blue-700/80 max-w-2xl mx-auto">
              Making a difference in the lives of our members
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Financial Security",
                description: "Helping members achieve retirement goals",
                icon: TrendingUp,
                features: ["Retirement Planning", "Investment Growth", "Wealth Preservation"]
              },
              {
                title: "Community Building",
                description: "Creating a supportive retirement community",
                icon: Users,
                features: ["Member Support", "Peer Networking"]
              },
              {
                title: "Leadership",
                description: "Setting standards in retirement benefits",
                icon: Award,
                features: ["Best Practices", "Innovation", "Regulatory Compliance"]
              }
            ].map((impact, idx) => (
              <motion.div
                key={impact.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"
              >
                <impact.icon className="w-12 h-12 text-orange-500 mb-4" />
                <h3 className="text-xl font-bold text-blue-950 mb-2">{impact.title}</h3>
                <p className="text-blue-700/80 mb-4">{impact.description}</p>
                
                <div className="space-y-2">
                  {impact.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-blue-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default MissionPage;