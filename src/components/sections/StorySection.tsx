"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section id="story" className="py-32 bg-color-forest-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full mix-blend-overlay"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full mix-blend-overlay"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-color-gold font-sans tracking-[0.3em] uppercase text-sm mb-8 block"
        >
          Our Story
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl mb-12 leading-tight"
        >
          A Whisper of the English Countryside, Hidden in the Himalayas
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="space-y-8 text-white/80 font-light leading-loose md:text-lg"
        >
          <p>
            Born from a longing for the tranquil elegance of an English summer and the majestic serenity of the Indian Himalayas, The English Country House is a testament to timeless luxury and exclusive solitude. Here, the mist rolls over the pine forests much like the heath, and every window frames a painting of untamed nature.
          </p>
          <p>
            We believe that true luxury lies in the unseen—the personalized hospitality that anticipates your needs, the absolute privacy that allows you to disconnect, and the immersive connection with nature that rejuvenates the soul. 
          </p>
          <p>
            Step into a world where antique charm meets modern refinement. Where evenings are spent by crackling fireplaces with a glass of fine wine, and mornings begin with the symphony of mountain birds. This is not just a retreat; it is your private sanctuary.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-16"
        >
          <p className="font-serif text-2xl italic text-color-gold">
            "An escape that feels remarkably far from the world, yet exactly where you belong."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
