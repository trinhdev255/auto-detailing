"use client";

import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex md:grid md:grid-cols-3 items-center justify-between md:gap-4 h-16">
          {/* Logo and Name */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={1.5} 
                stroke="white" 
                className="w-6 h-6"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" 
                />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white">
                Auto Detailing
              </h1>
              <p className="text-xs text-white/70">{t.nav.tagline}</p>
            </div>
          </div>

          {/* Navigation Links - Centered on desktop */}
          <div className="hidden md:flex items-center gap-8 justify-center">
            <a 
              href="#services" 
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {t.nav.services}
            </a>
            <a 
              href="#gallery" 
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {t.nav.gallery}
            </a>
            <a 
              href="#about" 
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {t.nav.about}
            </a>
            {/* <a 
              href="#contact" 
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {t.nav.contact}
            </a> */}
          </div>

          {/* CTA Button */}
          <div className="flex items-center justify-end">
            <a
              href="#book"
              className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 sm:px-5 py-2 transition-colors whitespace-nowrap"
            >
              {t.nav.bookNow}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}