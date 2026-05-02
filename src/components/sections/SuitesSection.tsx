"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Users, Wifi, Coffee, Bath } from "lucide-react";

const suites = [
  {
    id: "victorian-i",
    name: "Victorian Suite I",
    description: "A sanctuary of old-world charm with sweeping views of the Doon Valley. Features an original restored fireplace and a private balcony.",
    occupancy: "2 Adults",
    amenities: ["King Bed", "Private Balcony", "Fireplace", "Valley View"],
    image: "/images/suite.png",
  },
  {
    id: "victorian-ii",
    name: "Victorian Suite II",
    description: "Elegant, spacious, and bathed in natural light. This suite offers a perfect blend of Victorian aesthetics and modern luxury.",
    occupancy: "2 Adults, 1 Child",
    amenities: ["King Bed", "Living Area", "Rain Shower", "Forest View"],
    image: "/images/suite.png",
  },
  {
    id: "elizabeth-lodge",
    name: "Elizabeth Lodge",
    description: "A standalone cottage offering ultimate privacy. Surrounded by ancient pines, it feels like a secret haven in the woods.",
    occupancy: "4 Adults",
    amenities: ["2 Bedrooms", "Private Garden", "Kitchenette", "Jacuzzi"],
    image: "/images/suite.png",
  },
  {
    id: "charlotte-tree-house",
    name: "Charlotte Tree House",
    description: "Elevate your stay—literally. Built among the treetops, this architectural marvel offers an immersive nature experience.",
    occupancy: "2 Adults",
    amenities: ["Queen Bed", "Panoramic Deck", "Glass Walls", "Stargazing Roof"],
    image: "/images/suite.png",
  },
  {
    id: "charlotte-tree-house-ii",
    name: "Charlotte Tree House II",
    description: "Our newest addition to the canopy. A larger treehouse featuring an outdoor heated plunge pool overlooking the mist-covered mountains.",
    occupancy: "2 Adults",
    amenities: ["King Bed", "Plunge Pool", "Outdoor Shower", "Canopy View"],
    image: "/images/suite.png",
  },
];

export default function SuitesSection() {
  return (
    <section id="suites" className="py-32 bg-color-sand">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-color-wood-500 font-sans tracking-widest uppercase text-sm mb-4 block"
            >
              Your Sanctuary
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-color-forest-900"
            >
              Luxury Suites & Lodges
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="mt-8 md:mt-0"
          >
            <Link href="#booking" className="border-b border-color-forest-900 text-color-forest-900 pb-1 uppercase tracking-widest text-sm hover:text-color-wood-500 hover:border-color-wood-500 transition-colors">
              View Availability
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {suites.map((suite, index) => (
            <motion.div
              key={suite.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: (index % 2) * 0.2, duration: 0.8 }}
              className={`group flex flex-col ${index === 2 ? 'md:col-span-2 md:flex-row gap-12' : ''}`}
            >
              <div className={`relative overflow-hidden w-full ${index === 2 ? 'md:w-1/2 h-[400px]' : 'h-[350px] sm:h-[450px]'}`}>
                <Image
                  src={suite.image}
                  alt={suite.name}
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                />
              </div>
              <div className={`pt-8 flex flex-col justify-between ${index === 2 ? 'md:w-1/2 md:pt-0 md:py-8' : ''}`}>
                <div>
                  <h3 className="font-serif text-3xl text-color-forest-900 mb-4">{suite.name}</h3>
                  <p className="font-light leading-relaxed text-color-forest-800/80 mb-6 line-clamp-3">
                    {suite.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center text-sm text-color-forest-900/70">
                      <Users size={16} className="mr-2 text-color-wood-500" />
                      {suite.occupancy}
                    </div>
                  </div>

                  <ul className="grid grid-cols-2 gap-y-2 mb-8">
                    {suite.amenities.map((amenity, i) => (
                      <li key={i} className="text-sm font-light text-color-forest-900/80 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-color-wood-500 before:rounded-full before:mr-2">
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link
                  href="#booking"
                  className="inline-block px-8 py-4 border border-color-forest-900 text-color-forest-900 font-sans text-xs tracking-widest uppercase hover:bg-color-forest-900 hover:text-white transition-all duration-300 w-fit"
                >
                  Book Suite
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
