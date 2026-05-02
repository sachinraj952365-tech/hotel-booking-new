"use client";

import { motion } from "framer-motion";
import { Waves, ThermometerSun, Dumbbell, Activity, Sprout, Car, Tent, AlignCenterVertical } from "lucide-react";

const amenities = [
  {
    title: "Infinity Edge Pool",
    description: "Temperature-controlled swimming pool that visually merges with the valley horizon.",
    icon: Waves,
  },
  {
    title: "Sauna & Steam Bath",
    description: "Traditional cedar wood sauna and steam rooms for ultimate relaxation.",
    icon: ThermometerSun,
  },
  {
    title: "Yoga Pavilion",
    description: "A serene glass-enclosed space in the forest dedicated to mindfulness and meditation.",
    icon: Tent,
  },
  {
    title: "Wellness Gym",
    description: "State-of-the-art fitness equipment with panoramic mountain views.",
    icon: Dumbbell,
  },
  {
    title: "Snooker Room",
    description: "A classic English-style billiards room with a vintage mahogany table.",
    icon: AlignCenterVertical,
  },
  {
    title: "Basketball Court",
    description: "An outdoor half-court set amidst the pine trees.",
    icon: Activity,
  },
  {
    title: "Organic Greenhouse",
    description: "Our very own glasshouse growing herbs and vegetables for farm-to-table dining.",
    icon: Sprout,
  },
  {
    title: "EV Charging Station",
    description: "Modern convenience meets sustainability with complimentary EV charging.",
    icon: Car,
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group text-center"
            >
              <div className="mx-auto w-16 h-16 rounded-full border border-color-wood-500/30 flex items-center justify-center mb-6 group-hover:bg-color-wood-500 transition-colors duration-500">
                <amenity.icon className="w-6 h-6 text-color-wood-500 group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl mb-3 text-foreground">{amenity.title}</h3>
              <p className="font-light text-sm leading-relaxed text-foreground/70">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
