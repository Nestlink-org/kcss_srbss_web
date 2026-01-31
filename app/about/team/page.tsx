"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

// Define TypeScript interface
interface Trustee {
  id: number;
  name: string;
  position: string;
  image: string;
}

const TeamPage = () => {
  // Only name, position, and image - nothing else
  const trustees: Trustee[] = [
    {
      id: 1,
      name: "Eliud Jela",
      position: "Chairman",
      image: "/Jela.png",
    },
    {
      id: 2,
      name: "John Otange",
      position: "Trust Secretary",
      image: "/Otange.png",
    },
    {
      id: 3,
      name: "Timothy Mutula",
      position: "Trustee",
      image: "/Mutula.jpg",
    },
    {
      id: 4,
      name: "Erica Lumumbah",
      position: "Trustee",
      image: "/Lumumbah.jpg",
    },
    {
      id: 5,
      name: "Alice Kamau",
      position: "Trustee",
      image: "/Kamau.jpg",
    },
    {
      id: 6,
      name: "Hellen Makau",
      position: "Trustee",
      image: "/Makau.jpg",
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-300 via-white to-blue-50">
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
              <span className="text-white font-semibold">Our Trustees</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-6">
              Meet Our <span className="text-orange-500">Board of Trustees</span>
            </h1>
            
            <p className="text-xl text-blue-700/80 mb-8 leading-relaxed">
              Independent professionals dedicated to safeguarding your retirement funds 
              with integrity, expertise, and unwavering commitment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trustees Grid - ULTRA MINIMAL */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {trustees.map((trustee: Trustee, idx: number) => (
              <motion.div
                key={trustee.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center"
              >
                {/* Profile Image - Clean and Simple */}
                <div className="relative mx-auto w-56 h-56 mb-6">
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <Image
                      src={trustee.image}
                      alt={trustee.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  
                  {/* Subtle gradient border effect */}
                  <div className="absolute -inset-1 rounded-full bg-linear-to-r from-blue-500 to-orange-500 opacity-20 blur-sm -z-10"></div>
                </div>

                {/* Name and Position Only - Clean Typography */}
                <div>
                  <h3 className="text-2xl font-bold text-blue-950 mb-2">{trustee.name}</h3>
                  <div className="text-orange-600 font-semibold text-lg">{trustee.position}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-linear-to-r from-blue-600 to-blue-800 rounded-3xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Our Commitment to You</h3>
            <p className="mb-6 max-w-xl mx-auto text-lg">
              As your trustees, we are legally and ethically bound to act in your best interests.
            </p>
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

export default TeamPage;