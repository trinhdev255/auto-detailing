"use client";

import Image from "next/image";
import { useLanguage } from '../context/LanguageContext';

export default function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    {
      id: 1,
      title: t.services.items.exterior.title,
      description: t.services.items.exterior.description,
      priceRange: t.services.items.exterior.price,
      image: "/carphotos/Macan/534411730_3319900211501454_2236487025193098860_n.jpg",
    },
    {
      id: 2,
      title: t.services.items.interior.title,
      description: t.services.items.interior.description,
      priceRange: t.services.items.interior.price,
      image: "/carphotos/S450/503002451_3220687618089381_718266216346543531_n.jpg",
    },
    {
      id: 3,
      title: t.services.items.ceramic.title,
      description: t.services.items.ceramic.description,
      priceRange: t.services.items.ceramic.price,
      image: "/carphotos/GLS/516590680_3269843966507079_1848062865265441814_n.jpg",
    },
  ];

  return (
    <section id="services" className="min-h-screen flex items-center py-16 px-4 bg-background snap-start snap-always">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t.services.title}
          </h2>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-black/[.08] dark:border-white/[.145]"
            >
              {/* Service Image */}
              <div className="relative h-48 w-full bg-gradient-to-br from-blue-500 to-blue-700">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              {/* Service Content */}
              <div className="p-6 space-y-3">
                {/* Title */}
                <h3 className="text-xl font-bold text-foreground">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {service.description}
                </p>

                {/* Price Range */}
                <div className="pt-2">
                  <span className="inline-block bg-blue-600/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-semibold">
                    {service.priceRange}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
