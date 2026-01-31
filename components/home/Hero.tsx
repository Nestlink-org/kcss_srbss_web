"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import {
  Play,
  Pause,
  ChevronRight,
  ArrowRight,
  Volume2,
  VolumeX,
  Maximize2,
} from 'lucide-react';

const Hero = () => {
  // State for video controls
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Only video background
  const backgroundItems = [
    {
      type: 'video',
      src: '/vid.mp4',
      title: 'Secure Your Future',
      subtitle: 'Retirement Planning',
      description:
        'Start your journey towards financial freedom with our trusted retirement benefits scheme. We provide expert guidance and innovative solutions for your retirement needs.',
      colorOverlay: 'bg-linear-to-r from-blue-900 via-transparent to-transparent',
      buttonText: 'Start Planning Now',
      buttonLink: '/planning',
    }
  ];

  // Video controls
  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      heroRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative h-screen overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
        >
          <motion.video
            ref={videoRef}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/vid.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </motion.video>
          
          {/* Color Overlay */}
          <div className="absolute inset-0 bg-linear-to-r from-blue-900 via-transparent to-transparent" />
          
          {/* Subtle Gradient Overlays */}
          <div className="absolute inset-0 bg-linear-to-t from-blue-950/40 via-transparent to-blue-950/40" />
          <div className="absolute inset-0 bg-linear-to-r from-blue-900/70 via-transparent to-transparent" />
        </motion.div>
      </div>

      {/* Content Overlay */}
      <motion.div 
        className="relative z-20 h-full mt-5"
        style={{ y, opacity }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight mt-40"
            >
              {backgroundItems[0].title}
              <br />
              <span className="bg-linear-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                {backgroundItems[0].subtitle}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-blue-100 mb-8 max-w-3xl leading-relaxed"
            >
              {backgroundItems[0].description}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link href={backgroundItems[0].buttonLink}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold shadow-2xl shadow-orange-500/30 transition-all duration-300"
                >
                  {backgroundItems[0].buttonText}
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </motion.button>
              </Link>

              <Link href="/consultation">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 hover:border-white/40 text-white font-semibold transition-all duration-300"
                >
                  Free Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Video Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 right-8 z-30 flex items-center gap-3 bg-blue-900/60 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-700/50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlayPause}
          className="p-2 hover:bg-white/10 rounded-full transition-colors duration-300 group"
          title={isVideoPlaying ? 'Pause' : 'Play'}
        >
          {isVideoPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMute}
          className="p-2 hover:bg-white/10 rounded-full transition-colors duration-300 group"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-white" />
          ) : (
            <Volume2 className="w-5 h-5 text-white" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleFullscreen}
          className="p-2 hover:bg-white/10 rounded-full transition-colors duration-300 group"
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        >
          <Maximize2 className="w-5 h-5 text-white" />
        </motion.button>
      </motion.div>

      {/* Animated Background Elements */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        className="absolute bottom-20 right-20 w-24 h-24 bg-blue-500/20 rounded-full blur-xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
        className="absolute top-40 right-1/4 w-20 h-20 bg-orange-500/15 rounded-full blur-xl pointer-events-none"
      />

      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-blue-950/80 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;