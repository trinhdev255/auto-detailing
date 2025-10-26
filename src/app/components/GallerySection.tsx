"use client";

import { useState } from "react";
import Image from "next/image";

const galleryItems = [
  {
    id: 1,
    name: "Luxury Sedan Detail",
    image: "/next.svg", // Replace with actual gallery image
  },
  {
    id: 2,
    name: "SUV Ceramic Coating",
    image: "/next.svg", // Replace with actual gallery image
  },
  {
    id: 3,
    name: "Sports Car Polish",
    image: "/next.svg", // Replace with actual gallery image
  },
  {
    id: 4,
    name: "Interior Deep Clean",
    image: "/next.svg", // Replace with actual gallery image
  },
  {
    id: 5,
    name: "Paint Correction",
    image: "/next.svg", // Replace with actual gallery image
  },
  {
    id: 6,
    name: "Premium Wax Finish",
    image: "/next.svg", // Replace with actual gallery image
  },
];

export default function GallerySection() {
  const [fullscreenImage, setFullscreenImage] = useState<number | null>(null);

  const openFullscreen = (id: number) => {
    setFullscreenImage(id);
  };

  const closeFullscreen = () => {
    setFullscreenImage(null);
  };

  const currentImage = galleryItems.find(item => item.id === fullscreenImage);

  return (
    <>
      <section id="gallery" className="min-h-screen flex items-center py-16 px-4 bg-background snap-start snap-always">
        <div className="max-w-7xl mx-auto w-full">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Work
            </h2>
            <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto">
              Take a look at some of our recent detailing projects
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openFullscreen(item.id)}
                className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
              >
                {/* Image */}
                <div className="relative w-full h-full bg-gradient-to-br from-blue-500 to-blue-700">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Overlay with Name */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg">
                      {item.name}
                    </h3>
                    <p className="text-white/80 text-sm mt-1">Click to view fullscreen</p>
                  </div>
                </div>

                {/* Always visible name on mobile */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                  <h3 className="text-white font-semibold text-base md:text-lg">
                    {item.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Modal */}
      {fullscreenImage && currentImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={closeFullscreen}
        >
          {/* Close Button */}
          <button
            onClick={closeFullscreen}
            className="absolute top-4 right-4 z-[110] text-white hover:text-gray-300 transition-colors"
            aria-label="Close fullscreen"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image Name */}
          <div className="absolute top-4 left-4 z-[110]">
            <h3 className="text-white text-xl md:text-2xl font-bold">
              {currentImage.name}
            </h3>
          </div>

          {/* Fullscreen Image */}
          <div className="relative w-full h-full max-w-7xl max-h-[90vh]">
            <Image
              src={currentImage.image}
              alt={currentImage.name}
              fill
              className="object-contain"
              quality={100}
            />
          </div>
        </div>
      )}
    </>
  );
}
