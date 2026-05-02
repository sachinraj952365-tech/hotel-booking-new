"use client";

import { motion } from "framer-motion";
import { Leaf, Mountain, Utensils, Compass, Key } from "lucide-react";

const experiences = [
  {
    title: "Wellness",
    description: "Rejuvenate your senses with our bespoke spa treatments, ancient Ayurvedic therapies, and guided meditation sessions in the yoga pavilion.",
    icon: Leaf,
  },
  {
    title: "Nature",
    description: "Immerse yourself in the tranquility of our private pine forests. Enjoy guided nature walks and bird watching with our in-house naturalist.",
    icon: Mountain,
  },
  {
    title: "Dining",
    description: "A farm-to-table culinary journey. Savor organic ingredients grown in our own greenhouse, crafted into exquisite mountain delicacies.",
    icon: Utensils,
  },
  {
    title: "Adventure",
    description: "Explore the rugged beauty of Mussoorie with curated treks, mountain biking, and thrilling outdoor excursions.",
    icon: Compass,
  },
  {
    title: "Private Escapes",
    description: "Intimate setups for special moments. From a secluded candlelit dinner in the forest to a private jacuzzi under the stars.",
    icon: Key,
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-color-wood-500 font-sans tracking-widest uppercase text-sm mb-4 block"
          >
            Curated For You
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-foreground"
          >
            The English Country Experience
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group border border-color-sand p-10 hover:bg-color-forest-900 transition-colors duration-500 cursor-pointer flex flex-col items-start"
            >
              <div className="w-14 h-14 bg-color-sand flex items-center justify-center rounded-full mb-8 group-hover:bg-color-wood-500 transition-colors duration-500">
                <exp.icon className="w-6 h-6 text-color-forest-900 group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-2xl mb-4 group-hover:text-white transition-colors duration-500 text-foreground">
                {exp.title}
              </h3>
              <p className="font-light leading-relaxed text-foreground/70 group-hover:text-color-sand/80 transition-colors duration-500">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
