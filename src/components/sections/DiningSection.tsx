"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import toast from "react-hot-toast";
import { Loader2, X, Calendar as CalendarIcon } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import "react-day-picker/dist/style.css";

export default function DiningSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: 2,
    reservationDate: new Date(),
    reservationTime: "19:00",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.reservationDate) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Reservation confirmed! We will contact you shortly.");
        setIsModalOpen(false);
        setFormData({ ...formData, message: "", name: "", email: "", phone: "", reservationTime: "19:00" }); // Reset
      } else {
        toast.error(data.error || "Failed to make a reservation.");
      }
    } catch (err) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="dining" className="py-32 bg-white text-color-charcoal-900 relative">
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
              src="/images/dining_new.png"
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
            <p className="font-light text-color-charcoal-800/80 leading-relaxed mb-8">
              Rooted in the philosophy of farm-to-table, dining at The English Country House is a celebration of the Himalayan terroir. Our executive chef curates seasonal tasting menus using organic produce from our own glasshouse and wild-foraged ingredients from the surrounding forests.
            </p>

            <div className="border-y border-color-charcoal-900/10 py-8 mb-10">
              <h3 className="font-serif text-2xl text-color-gold mb-6 text-center">Sample Tasting Menu</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-baseline border-b border-color-charcoal-900/10 pb-2">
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

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-block px-8 py-4 border border-color-gold text-color-gold font-sans text-xs tracking-widest uppercase hover:bg-color-gold hover:text-color-charcoal-900 transition-all duration-300 w-fit"
            >
              Reserve a Table
            </button>
          </motion.div>
        </div>
      </div>

      {/* Reservation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-color-charcoal-900 border border-color-gold/30 p-8 max-w-lg w-full relative my-8"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              
              <h3 className="font-serif text-3xl text-color-gold mb-2 text-center">Book a Table</h3>
              <p className="text-white/60 text-center font-light text-sm mb-8">Join us for an exquisite culinary journey.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Name *</label>
                  <input 
                    required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Email *</label>
                    <input 
                      required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Phone *</label>
                    <input 
                      required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Date *</label>
                    <button
                      type="button"
                      onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                      className="w-full bg-white/5 border border-white/20 p-3 text-white text-left flex items-center hover:border-color-gold transition-colors"
                    >
                      <CalendarIcon size={16} className="mr-2 text-color-gold" />
                      {formData.reservationDate ? format(formData.reservationDate, "LLL dd, yyyy") : "Select Date"}
                    </button>
                    {isCalendarOpen && (
                      <div className="absolute top-full left-0 mt-2 bg-white text-color-charcoal-900 p-2 shadow-2xl z-50 rounded-sm">
                        <DayPicker
                          mode="single"
                          selected={formData.reservationDate}
                          onSelect={(date) => {
                            if (date) setFormData({...formData, reservationDate: date});
                            setIsCalendarOpen(false);
                          }}
                          disabled={{ before: new Date() }}
                          className="font-sans scale-90 origin-top-left"
                        />
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Time *</label>
                    <input 
                      required type="time" value={formData.reservationTime} onChange={e => setFormData({...formData, reservationTime: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Guests *</label>
                    <div className="flex items-center w-full bg-white/5 border border-white/20 p-3 text-white focus-within:border-color-gold transition-colors">
                      <button type="button" onClick={() => setFormData({...formData, guests: Math.max(1, formData.guests - 1)})} className="px-2 hover:text-color-gold">-</button>
                      <span className="flex-1 text-center font-serif text-lg">{formData.guests}</span>
                      <button type="button" onClick={() => setFormData({...formData, guests: Math.min(12, formData.guests + 1)})} className="px-2 hover:text-color-gold">+</button>
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Special Requests</label>
                    <textarea 
                      rows={2} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors resize-none"
                    ></textarea>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-color-gold text-color-charcoal-900 font-sans text-sm tracking-widest uppercase hover:bg-white transition-all duration-300 flex items-center justify-center disabled:opacity-70 mt-4"
                >
                  {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                  Confirm Reservation
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
