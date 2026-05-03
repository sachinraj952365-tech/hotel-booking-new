"use client";

import { motion } from "framer-motion";
import { 
  Wind, 
  Coffee, 
  Wifi, 
  Droplets, 
  BatteryCharging, 
  Car, 
  BookOpen, 
  Dumbbell, 
  Activity, 
  Trophy, 
  Waves, 
  Mountain 
} from "lucide-react";

export default function FacilitiesSection() {
  const facilities = [
    { name: "Air Conditioner", icon: Wind },
    { name: "Breakfast", icon: Coffee },
    { name: "Fiber Wifi", icon: Wifi },
    { name: "Pool", icon: Droplets },
    { name: "EV Charging Station", icon: BatteryCharging },
    { name: "Parking Space", icon: Car },
    { name: "Library", icon: BookOpen },
    { name: "Fitness", icon: Dumbbell },
    { name: "Yoga", icon: Activity },
    { name: "Basketball Court", icon: Trophy },
    { name: "Jacuzzi", icon: Waves },
    { name: "Wall Climbing", icon: Mountain },
  ];

  return (
    <section id="facilities" className="py-32 bg-white text-color-charcoal-900 border-t border-color-wood-500/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-color-wood-500 font-sans tracking-widest uppercase text-sm mb-4 block">
            Our Facilities
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-color-charcoal-900 mb-6">
            Our Hotel Facilities
          </h2>
          <div className="w-24 h-[1px] bg-color-wood-500 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-8 border border-color-wood-500/10 hover:border-color-wood-500 hover:bg-color-sand/50 transition-all duration-300 group"
            >
              <facility.icon className="w-8 h-8 text-color-wood-500 mb-4 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
              <h3 className="font-sans text-sm tracking-widest uppercase text-center text-color-charcoal-800">
                {facility.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
