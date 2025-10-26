"use client";

import Image from "next/image";
import { useLanguage } from '../context/LanguageContext';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden -mt-16 snap-start snap-always">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Unbenannt-2420.jpg"
          alt="Luxury car detailing"
          fill
          priority
          className="object-cover"
          quality={100}
        />
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6">
          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight">
            {t.hero.title1}
            <span className="block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              {t.hero.title2}
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl md:text-3xl text-white/90 font-light max-w-3xl mx-auto">
            {t.hero.subtitle}
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <a
              href="#book"
              className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-8 py-4 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {t.hero.bookAppointment}
            </a>
            <a
              href="#services"
              className="rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold text-lg px-8 py-4 transition-all border-2 border-white/30 hover:border-white/50"
            >
              {t.hero.viewServices}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg
          className="w-6 h-6 text-white/70"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}
