"use client";

import { motion } from "framer-motion";
import { Waves, ThermometerSun, Dumbbell, Activity, Sprout, Car, Tent, AlignCenterVertical } from "lucide-react";
import Image from "next/image";

const amenities = [
  {
    title: "Infinity Edge Pool",
    description: "Temperature-controlled swimming pool that visually merges with the valley horizon.",
    icon: Waves,
    image: "/images/amenity_v2_1.jpg"
  },
  {
    title: "Sauna & Steam Bath",
    description: "Traditional cedar wood sauna and steam rooms for ultimate relaxation.",
    icon: ThermometerSun,
    image: "/images/amenity_v2_2.jpg"
  },
  {
    title: "Yoga Pavilion",
    description: "A serene glass-enclosed space in the forest dedicated to mindfulness and meditation.",
    icon: Tent,
    image: "/images/amenity_v2_3.jpg"
  },
  {
    title: "Wellness Gym",
    description: "State-of-the-art fitness equipment with panoramic mountain views.",
    icon: Dumbbell,
    image: "/images/amenity_v2_4.jpg"
  },
  {
    title: "Snooker Room",
    description: "A classic English-style billiards room with a vintage mahogany table.",
    icon: AlignCenterVertical,
    image: "/images/amenity_v2_5.jpg"
  },
  {
    title: "Basketball Court",
    description: "An outdoor half-court set amidst the pine trees.",
    icon: Activity,
    image: "/images/amenity_v2_6.jpg"
  },
  {
    title: "Organic Greenhouse",
    description: "Our very own glasshouse growing herbs and vegetables for farm-to-table dining.",
    icon: Sprout,
    image: "/images/amenity_v2_7.jpg"
  },
  {
    title: "EV Charging Station",
    description: "Modern convenience meets sustainability with complimentary EV charging.",
    icon: Car,
    image: "/images/amenity_v2_8.jpg"
  },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-32 bg-background border-t border-color-sand/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-color-wood-500 font-sans tracking-widest uppercase text-sm mb-4 block"
          >
            Property Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-foreground"
          >
            World-Class Amenities
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group text-center bg-white border border-color-wood-500/10 overflow-hidden hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <div className="relative w-full h-56 overflow-hidden">
                <Image 
                  src={amenity.image} 
                  alt={amenity.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
                <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full backdrop-blur-sm shadow-lg transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                  <amenity.icon className="w-5 h-5 text-color-forest-900" strokeWidth={1.5} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl mb-3 text-color-charcoal-900">{amenity.title}</h3>
                <p className="font-light text-sm leading-relaxed text-color-charcoal-800/80">
                  {amenity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
