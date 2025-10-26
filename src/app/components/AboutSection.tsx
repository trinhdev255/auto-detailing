"use client";

import Image from "next/image";
import { useLanguage } from '../context/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="min-h-screen flex items-center py-16 px-4 bg-gradient-to-br from-white to-blue-50 dark:from-[#1a1a1a] dark:to-[#0a0a0a] snap-start snap-always">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t.about.title}
          </h2>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto">
            {t.about.subtitle}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* CEO Image */}
          <div className="relative">
            <div className="relative aspect-[3/4] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/vawnCEO.png"
                alt="CEO of Auto Detailing"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
            </div>
            
            {/* Name Badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-[#1a1a1a]/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <h3 className="text-xl font-bold text-foreground">{t.about.ceoName}</h3>
              <p className="text-sm text-foreground/70">{t.about.ceoTitle}</p>
            </div>
          </div>

          {/* Introduction Text */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                {t.about.heading}
              </h3>
              
              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                {t.about.paragraph1}
              </p>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                {t.about.paragraph2}
              </p>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                {t.about.paragraph3}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center p-4 bg-white/50 dark:bg-white/5 rounded-xl border border-black/[.08] dark:border-white/[.145]">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">15+</div>
                <div className="text-sm text-foreground/70 mt-1">{t.about.stats.years}</div>
              </div>
              <div className="text-center p-4 bg-white/50 dark:bg-white/5 rounded-xl border border-black/[.08] dark:border-white/[.145]">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">5K+</div>
                <div className="text-sm text-foreground/70 mt-1">{t.about.stats.cars}</div>
              </div>
              <div className="text-center p-4 bg-white/50 dark:bg-white/5 rounded-xl border border-black/[.08] dark:border-white/[.145]">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">100%</div>
                <div className="text-sm text-foreground/70 mt-1">{t.about.stats.satisfied}</div>
              </div>
            </div>

            {/* Signature */}
            <div className="pt-6 border-t border-black/[.08] dark:border-white/[.145]">
              <p className="text-xl font-signature text-foreground/60 italic">{t.about.ceoName}</p>
              <p className="text-sm text-foreground/50">{t.about.ceoTitle}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
