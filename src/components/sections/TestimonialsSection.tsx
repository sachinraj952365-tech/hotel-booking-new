"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "An absolute sanctuary. The Victorian Suite feels like stepping back in time, yet the luxury is entirely modern. The morning mist rolling over the pines is a sight I will never forget.",
    author: "Eleanor V.",
    location: "London, UK",
  },
  {
    quote: "The farm-to-table dining experience was exceptional. Every dish told a story of the region. The staff anticipated every need without ever being intrusive. Truly world-class hospitality.",
    author: "Aarav M.",
    location: "Mumbai, India",
  },
  {
    quote: "Staying in the Charlotte Tree House was magical. Waking up in the canopy with panoramic views of the Himalayas is an experience words cannot adequately describe.",
    author: "Sophia L.",
    location: "New York, USA",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-32 bg-color-sand relative overflow-hidden border-t border-color-wood-500/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-color-wood-500 font-sans tracking-widest uppercase text-sm mb-4 block"
          >
            Guest Notes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-color-forest-900"
          >
            Words from Our Guests
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="relative p-8 md:p-12 border border-color-forest-900/10 bg-white/50 backdrop-blur-sm"
            >
              <div className="absolute top-8 left-8 text-6xl text-color-wood-500/20 font-serif leading-none">
                "
              </div>
              <p className="font-light leading-relaxed text-color-forest-900/80 mb-10 relative z-10 text-lg italic">
                {testimonial.quote}
              </p>
              <div className="mt-auto">
                <span className="block font-serif text-color-forest-900 text-xl">{testimonial.author}</span>
                <span className="block font-sans text-xs tracking-widest uppercase text-color-wood-500 mt-2">
                  {testimonial.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
