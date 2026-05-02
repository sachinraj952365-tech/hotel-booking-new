"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
  { src: "/images/hero.png", alt: "Mountain view", aspect: "aspect-[4/3]" },
  { src: "/images/suite.png", alt: "Victorian Suite", aspect: "aspect-[3/4]" },
  { src: "/images/dining.png", alt: "Dining Experience", aspect: "aspect-square" },
  { src: "/images/suite.png", alt: "Elizabeth Lodge", aspect: "aspect-video" },
  { src: "/images/hero.png", alt: "Nature Walk", aspect: "aspect-[3/4]" },
  { src: "/images/dining.png", alt: "Farm to Table", aspect: "aspect-[4/3]" },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-color-wood-500 font-sans tracking-widest uppercase text-sm mb-4 block"
          >
            Visual Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-foreground"
          >
            A Glimpse of the Retreat
          </motion.h2>
        </div>

        {/* Masonry-style Grid Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: (index % 3) * 0.1, duration: 0.8 }}
              className={`relative w-full overflow-hidden group break-inside-avoid ${img.aspect}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-serif text-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
