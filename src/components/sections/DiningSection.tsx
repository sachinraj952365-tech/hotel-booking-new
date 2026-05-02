"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function DiningSection() {
  return (
    <section id="dining" className="py-32 bg-color-charcoal-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative h-[600px] w-full"
          >
            <Image
              src="/images/dining.png"
              alt="Elegant dining at The English Country House"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border border-white/20 m-6 pointer-events-none"></div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <span className="text-color-gold font-sans tracking-widest uppercase text-sm mb-6 block">
              The Conservatory Restaurant
            </span>
            <h2 className="font-serif text-4xl md:text-5xl mb-8">
              A Symphony of Earth and Fire
            </h2>
            <p className="font-light text-white/70 leading-relaxed mb-8">
              Rooted in the philosophy of farm-to-table, dining at The English Country House is a celebration of the Himalayan terroir. Our executive chef curates seasonal tasting menus using organic produce from our own glasshouse and wild-foraged ingredients from the surrounding forests.
            </p>

            <div className="border-y border-white/10 py-8 mb-10">
              <h3 className="font-serif text-2xl text-color-gold mb-6 text-center">Sample Tasting Menu</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                  <span className="font-serif text-lg">Wild Mushroom Consommé</span>
                  <span className="text-color-gold/80 font-sans text-sm tracking-widest">₹ 1,200</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                  <span className="font-serif text-lg">Himalayan Trout with Foraged Herbs</span>
                  <span className="text-color-gold/80 font-sans text-sm tracking-widest">₹ 2,400</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                  <span className="font-serif text-lg">Charred Pine Forest Venison</span>
                  <span className="text-color-gold/80 font-sans text-sm tracking-widest">₹ 3,800</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                  <span className="font-serif text-lg">Artisanal Local Cheeses & Honey</span>
                  <span className="text-color-gold/80 font-sans text-sm tracking-widest">₹ 1,500</span>
                </div>
              </div>
            </div>

            <Link
              href="#booking"
              className="inline-block px-8 py-4 border border-color-gold text-color-gold font-sans text-xs tracking-widest uppercase hover:bg-color-gold hover:text-color-charcoal-900 transition-all duration-300 w-fit"
            >
              Reserve a Table
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
