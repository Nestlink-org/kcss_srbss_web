"use client";

import {
  MapPin,
  Home,
  Shield,
  Trees,
  Droplets,
  Zap,
  Wifi,
  Car,
  Star,
  CheckCircle,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ChevronRight,
  Camera,
  Grid,
  Maximize,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

export default function Lukenya() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const plotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPlots = () => {
    plotsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Plot photos from your device - replace with your actual image paths
  const plotPhotos = [
    "/Lukenya/pic5.jpg",
    "/Lukenya/pic6.jpg",
    "/Lukenya/pic7.jpg",
    "/Lukenya/pic8.jpg",
    "/Lukenya/pic9.jpg",
    "/Lukenya/pic1.png",
    "/Lukenya/pic3.png",
    "/Lukenya/pic4.png",
    "/Lukenya/pic10.jpg",
    "/Lukenya/pic2.png",
  ];

  const features = [
    { icon: Shield, title: "24/7 Security", desc: "Gated community with CCTV" },
    {
      icon: Trees,
      title: "Green Spaces",
      desc: "Parks and recreational areas",
    },
    {
      icon: Droplets,
      title: "Land soil",
      desc: "Good soil for development",
    },
    { icon: Zap, title: "Electricity", desc: "Stable power supply" },
    { icon: Wifi, title: "Fiber Internet", desc: "High-speed connectivity" },
    { icon: Car, title: "Road Network", desc: "All-weather tarmac roads" },
    { icon: Home, title: "Serviced Plots", desc: "Ready for construction" },
    { icon: Clock, title: "Easy Access", desc: "30 mins from Nairobi CBD" },
  ];

  const plotDetails = [
    {
      label: "Plot Size",
      value: "50×100ft",
      color: "from-blue-500 to-orange-500",
    },
    {
      label: "Price",
      value: "KSh 1.35M",
      color: "from-orange-500 to-amber-500",
    },
    {
      label: "Available",
      value: "47 Plots",
      color: "from-emerald-500 to-green-500",
    },
    {
      label: "Payment Plan",
      value: "Flexible",
      color: "from-blue-600 to-indigo-600",
    },
  ];

  const testimonials = [
    {
      name: "Dr. James K.",
      role: "Investor",
      text: "The best investment I've made. The development is impressive!",
    },
    {
      name: "Sarah M.",
      role: "Daystar Staff",
      text: "Perfect location near campus. I can walk to work!",
    },
    {
      name: "Prof. Omondi",
      role: "Retired",
      text: "Peaceful environment with all amenities nearby.",
    },
  ];

  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 via-white to-orange-50/20">
      {/* Hero Section with Orange Accents */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-900/80 via-orange-600/60 to-blue-800/80 z-10"></div>
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920')] bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(30, 58, 138, 0.7), rgba(249, 115, 22, 0.5), rgba(30, 58, 138, 0.7)), url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920')",
          }}
        ></div>

        <div className="relative z-20 container mx-auto px-4 py-24">
          <div
            className={`max-w-3xl transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-8 bg-orange-400 rounded-full animate-pulse"></div>
              <span className="text-orange-200 font-semibold tracking-wider">
                PREMIUM GATED COMMUNITY
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Lukenya Flypark
              <span className="block text-orange-200">Estates</span>
            </h1>

            <p className="text-xl text-blue-100 mb-8 max-w-2xl">
              Premium 50×100 serviced plots located just minutes from Daystar
              University. Your perfect investment in Nairobi's fastest growing
              residential area.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="group relative overflow-hidden bg-linear-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/30"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book Site Visit
                  <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-orange-600 to-orange-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>

              <button
                onClick={scrollToPlots}
                className="group relative overflow-hidden border-2 border-orange-400 text-orange-100 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-500/20 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Plots
                  <MapPin className="group-hover:scale-110 transition-transform duration-300" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Plot Details Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
                Standard 50×100 Plots
              </h2>
            </div>
            <p className="text-blue-700 text-lg max-w-3xl mx-auto">
              All plots are uniform 50×100 feet for consistent development and
              maximum value
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {plotDetails.map((detail, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden bg-white rounded-xl border-2 border-blue-100 hover:border-orange-300 transition-all duration-500 hover:scale-[1.05] ${isVisible ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Animated border with orange */}
                <div className="absolute -inset-0.5 rounded-xl bg-linear-to-r from-blue-400 via-orange-500 to-blue-300 opacity-0 group-hover:opacity-70 blur-sm transition-opacity duration-500"></div>

                <div className="relative p-6 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br ${detail.color} mb-4 mx-auto`}
                  >
                    <div className="text-white font-bold text-lg">
                      {detail.value.includes("KSh") ? "₵" : "📐"}
                    </div>
                  </div>

                  <div className="text-sm text-blue-600 mb-2 font-medium">
                    {detail.label}
                  </div>
                  <div className="text-2xl font-bold text-blue-900">
                    {detail.value}
                  </div>

                  <div className="mt-4 h-px w-20 bg-linear-to-r from-transparent via-orange-300 to-transparent mx-auto relative overflow-hidden">
                    <div className="absolute h-full w-1/3 bg-linear-to-r from-orange-400/0 via-orange-400 to-orange-400/0 animate-slide"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plot Photos Gallery */}
      <section
        ref={plotsRef}
        className="py-20 bg-linear-to-b from-blue-50/50 to-orange-50/30"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
                Plot Photos
              </h2>
            </div>
            <p className="text-blue-700 text-lg max-w-3xl mx-auto">
              Browse through actual photos of our available plots in Lukenya
              Flypark Estates
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {plotPhotos.map((photo, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-xl aspect-square cursor-pointer ${isVisible ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedImage(index)}
              >
                {/* Placeholder for your actual images */}
                <img src={photo} className="h-full w-full bg-cover" />
                <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-medium backdrop-blur-sm">
                  {index + 1}/{plotPhotos.length}
                </div>
              </div>
            ))}
          </div>

          {/* Photo Info */}
          <div className="bg-linear-to-r from-blue-50 to-orange-50 rounded-xl p-6 border border-orange-200 max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Camera className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  About These Photos
                </h3>
                <p className="text-blue-700">
                  These are actual photos taken from Lukenya Flypark Estates.
                  Each plot is 50×100 feet with clear boundaries and ready for
                  development. The photos showcase the terrain, surroundings,
                  and accessibility of our premium plots.
                </p>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-2 text-orange-600">
                    <Grid className="w-4 h-4" />
                    <span className="text-sm font-medium">Grid Layout</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Actual Photos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Modal */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full max-h-[90vh]">
              {/* Navigation */}
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full z-10 transition-colors duration-200"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage((prev) =>
                    prev! > 0 ? prev! - 1 : plotPhotos.length - 1,
                  );
                }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full z-10 transition-colors duration-200"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage((prev) =>
                    prev! < plotPhotos.length - 1 ? prev! + 1 : 0,
                  );
                }}
              >
                <ChevronRightIcon className="w-6 h-6" />
              </button>

              {/* Close button */}
              <button
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-colors duration-200"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
              >
                ✕
              </button>

              {/* Image display */}
              <div className="bg-linear-to-br from-blue-500/20 to-orange-500/20 rounded-xl overflow-hidden">
                <img
                  src={plotPhotos[selectedImage]}
                  className="h-auto w-full"
                />
              </div>

              {/* Image info */}
              <div className="mt-4 text-center">
                <div className="text-white text-lg font-semibold">
                  Plot #{selectedImage + 1} - 50×100 Feet
                </div>
                <div className="text-orange-300">
                  Photo {selectedImage + 1} of {plotPhotos.length}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Features Grid with Orange Accents */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
                Premium Features
              </h2>
            </div>
            <p className="text-blue-700 text-lg max-w-3xl mx-auto">
              Enjoy world-class amenities and infrastructure in our carefully
              planned community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group bg-white rounded-xl p-6 border border-blue-100 hover:border-orange-300 transition-all duration-300 hover:translate-y-1.25 hover:shadow-xl hover:shadow-orange-100/50 ${isVisible ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="mb-4">
                  <div className="w-14 h-14 rounded-xl bg-linear-to-br from-blue-100 to-orange-100 flex items-center justify-center group-hover:from-orange-500 group-hover:to-blue-500 transition-all duration-300">
                    <feature.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-blue-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Added this missing section */}
      <section className="py-20 bg-linear-to-b from-blue-50/50 to-orange-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
                What Our Clients Say
              </h2>
            </div>
            <p className="text-blue-700 text-lg max-w-3xl mx-auto">
              Hear from satisfied investors and residents of Lukenya Flypark
              Estates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 border border-blue-100 hover:border-orange-300 transition-all duration-300 hover:translate-y-1.25 hover:shadow-xl hover:shadow-orange-100/50 ${isVisible ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-orange-500 fill-orange-500"
                    />
                  ))}
                </div>
                <p className="text-blue-700 italic mb-6">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-500 to-orange-500 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-blue-900">
                      {testimonial.name}
                    </div>
                    <div className="text-orange-600 text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section with Orange */}
      <section ref={contactRef} className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-900 via-orange-700 to-blue-800"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920')] bg-cover bg-center opacity-10"></div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-1 h-8 bg-orange-400 rounded-full animate-pulse"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Book Your Site Visit Today!
              </h2>
            </div>

            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Limited plots available at KSh 1.35M each. Secure your 50×100 plot
              today!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+254723673251"
                className="group relative overflow-hidden bg-linear-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/30 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now: +254 723 673 251
              </a>

              <a
                href="tel:+254720996631"
                className="group relative overflow-hidden bg-linear-to-r from-orange-600 to-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-orange-700 hover:to-orange-800 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-600/30 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now: +254 720 996 631
              </a>

              <a
                href="mailto:pensionoffice@kcaa.or.ke"
                className="group relative overflow-hidden border-2 border-orange-300 text-orange-100 px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-500/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Email: pensionoffice@kcaa.or.ke
              </a>
            </div>

            {/* Stats with Orange Accents */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  value: "50×100",
                  label: "Standard Plot Size",
                  color: "text-orange-300",
                },
                {
                  value: "KSh 1.35M",
                  label: "Fixed Price",
                  color: "text-orange-200",
                },
                {
                  value: "Flexible",
                  label: "Payment Plan",
                  color: "text-orange-300",
                },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-blue-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Orange Accents */}
      <footer className="bg-linear-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="p-2 bg-linear-to-r from-orange-500 to-orange-600 rounded-lg">
                <Home className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold">
                Lukenya Flypark Estates
              </span>
            </div>
            <p className="text-blue-300 mb-8 max-w-2xl mx-auto">
              Premium 50×100 serviced plots in Lukenya, minutes from Daystar
              University. Your gateway to premium living in Nairobi.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-orange-300 mb-8">
              <a
                href="#"
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Home
              </a>
              <button
                onClick={scrollToPlots}
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Plots
              </button>
              <a
                href="#"
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Gallery
              </a>
              <a
                href="#"
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Location
              </a>
              <button
                onClick={scrollToContact}
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Contact
              </button>
            </div>
            <div className="text-blue-400 text-sm">
              © {new Date().getFullYear()} SRBS. All rights reserved. |
              <span> Crafted and designed by </span>
              <a href="https://nestlink.dev/" target="blank">
                <img
                  src="/logo2.png"
                  alt="NestLink Logo"
                  className="h-5 w-auto object-contain inline-block"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}