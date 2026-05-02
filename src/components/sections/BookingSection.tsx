"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users, ChevronDown, CheckCircle, Loader2 } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { motion, AnimatePresence } from "framer-motion";

interface Suite {
  _id: string;
  name: string;
  pricePerNight: number;
}

export default function BookingSection() {
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to?: Date | undefined }>({
    from: new Date(),
    to: new Date(new Date().setDate(new Date().getDate() + 2)),
  });
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [suiteId, setSuiteId] = useState("");
  const [suites, setSuites] = useState<Suite[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "checking" | "available" | "unavailable" | "booking" | "success">("idle");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({ guestName: "", email: "", phone: "" });

  // Fetch suites on mount
  useEffect(() => {
    async function fetchSuites() {
      try {
        const res = await fetch("/api/suites");
        const json = await res.json();
        if (json.success && json.data.length > 0) {
          setSuites(json.data);
          setSuiteId(json.data[0]._id);
        }
      } catch (err) {
        console.error("Failed to load suites", err);
      }
    }
    fetchSuites();
  }, []);

  const handleCheckAvailability = async () => {
    if (!dateRange.from || !dateRange.to || !suiteId) {
      setMessage("Please select valid dates and suite.");
      setStatus("unavailable");
      return;
    }

    setLoading(true);
    setStatus("checking");
    setMessage("");

    try {
      const res = await fetch("/api/bookings/check-availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          suiteId,
          checkIn: dateRange.from,
          checkOut: dateRange.to,
        }),
      });
      const data = await res.json();

      if (data.available) {
        setStatus("available");
        setMessage("Excellent! The suite is available.");
      } else {
        setStatus("unavailable");
        setMessage(data.message || "Suite is not available for these dates.");
      }
    } catch (err) {
      setStatus("unavailable");
      setMessage("An error occurred while checking availability.");
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName || !formData.email || !formData.phone) {
      setMessage("Please fill in all details.");
      return;
    }

    setLoading(true);
    setStatus("booking");

    try {
      const res = await fetch("/api/bookings/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: formData.guestName,
          email: formData.email,
          phone: formData.phone,
          suiteId,
          checkIn: dateRange.from,
          checkOut: dateRange.to,
          guests,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
      } else {
        setStatus("available");
        setMessage(data.error || "Failed to book.");
      }
    } catch (err) {
      setStatus("available");
      setMessage("An error occurred while booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-32 bg-color-charcoal-900 text-white relative">
      <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-color-gold font-sans tracking-widest uppercase text-sm mb-4 block">
            Reservations
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white">
            Secure Your Sanctuary
          </h2>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/20 p-8 md:p-12 relative overflow-hidden">
          
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <CheckCircle className="w-20 h-20 text-color-gold mx-auto mb-6" />
              <h3 className="font-serif text-3xl mb-4">Your Retreat Awaits</h3>
              <p className="text-white/70 font-light max-w-md mx-auto mb-8">
                Thank you, {formData.guestName}. Your booking has been confirmed. We have sent the details to {formData.email}.
              </p>
              <button 
                onClick={() => { setStatus("idle"); setFormData({ guestName: "", email: "", phone: "" }); }}
                className="px-8 py-4 border border-color-gold text-color-gold text-sm tracking-widest uppercase hover:bg-color-gold hover:text-color-charcoal-900 transition-colors"
              >
                Book Another Stay
              </button>
            </motion.div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                
                {/* Dates */}
                <div className="relative">
                  <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-3">
                    Check-in &mdash; Check-out
                  </label>
                  <button
                    onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                    disabled={status === "available" || loading}
                    className="w-full border-b border-white/30 pb-3 flex items-center justify-between hover:border-color-gold transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-center">
                      <CalendarIcon size={18} className="mr-3 text-color-gold" />
                      <span className="font-serif text-lg">
                        {dateRange?.from ? (
                          dateRange.to ? (
                            <>{format(dateRange.from, "LLL dd")} - {format(dateRange.to, "LLL dd")}</>
                          ) : (
                            format(dateRange.from, "LLL dd")
                          )
                        ) : (
                          <span>Select Dates</span>
                        )}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isCalendarOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-4 bg-white text-color-charcoal-900 p-4 shadow-2xl z-50 rounded-sm"
                      >
                        <DayPicker
                          mode="range"
                          selected={dateRange}
                          onSelect={(range: any) => setDateRange(range)}
                          disabled={{ before: new Date() }}
                          className="font-sans"
                        />
                        <button
                          onClick={() => setIsCalendarOpen(false)}
                          className="mt-4 w-full py-2 bg-color-charcoal-900 text-white text-sm uppercase tracking-widest hover:bg-color-gold transition-colors"
                        >
                          Done
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Guests */}
                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-3">
                    Guests
                  </label>
                  <div className={`border-b border-white/30 pb-3 flex items-center justify-between ${status === 'available' ? 'opacity-50' : ''}`}>
                    <div className="flex items-center">
                      <Users size={18} className="mr-3 text-color-gold" />
                      <span className="font-serif text-lg">{guests} Adults</span>
                    </div>
                    <div className="flex space-x-4">
                      <button disabled={status === 'available' || guests <= 1} onClick={() => setGuests(guests - 1)} className="text-white/50 hover:text-white disabled:opacity-30">-</button>
                      <button disabled={status === 'available' || guests >= 6} onClick={() => setGuests(guests + 1)} className="text-white/50 hover:text-white disabled:opacity-30">+</button>
                    </div>
                  </div>
                </div>

                {/* Suite Selection */}
                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-3">
                    Suite
                  </label>
                  <div className="relative">
                    <select
                      value={suiteId}
                      onChange={(e) => setSuiteId(e.target.value)}
                      disabled={status === "available" || loading || suites.length === 0}
                      className="w-full appearance-none bg-transparent border-b border-white/30 pb-3 font-serif text-lg focus:outline-none hover:border-color-gold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {suites.length === 0 && <option value="" className="text-black">Loading suites...</option>}
                      {suites.map((s) => (
                        <option key={s._id} value={s._id} className="text-black">{s.name}</option>
                      ))}
                    </select>
                    <ChevronDown size={18} className="absolute right-0 top-1/2 -translate-y-1/2 text-color-gold pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Messaging */}
              {message && (
                <motion.p 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className={`text-center mb-6 font-light ${status === 'unavailable' ? 'text-red-400' : 'text-color-gold'}`}
                >
                  {message}
                </motion.p>
              )}

              {/* Guest Details Form (Shown only if available) */}
              <AnimatePresence>
                {status === "available" && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleBookNow}
                    className="border-t border-white/10 pt-8 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6"
                  >
                    <div>
                      <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Full Name</label>
                      <input 
                        required type="text" value={formData.guestName} onChange={e => setFormData({...formData, guestName: e.target.value})}
                        className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Email Address</label>
                      <input 
                        required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-xs tracking-widest uppercase text-white/50 mb-2">Phone Number</label>
                      <input 
                        required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-white/5 border border-white/20 p-3 text-white focus:border-color-gold focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div className="md:col-span-3 flex justify-between items-center mt-4">
                      <button 
                        type="button" 
                        onClick={() => setStatus("idle")}
                        className="text-white/50 hover:text-white uppercase tracking-widest text-xs transition-colors"
                      >
                        Cancel & Change Dates
                      </button>
                      <button 
                        type="submit"
                        disabled={loading}
                        className="px-8 py-4 bg-color-gold text-color-charcoal-900 font-sans text-sm tracking-widest uppercase hover:bg-white transition-all duration-300 flex items-center disabled:opacity-70"
                      >
                        {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                        Confirm Booking
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Check Availability Button (Hidden if available) */}
              {status !== "available" && (
                <div className="flex justify-center mt-8">
                  <button 
                    onClick={handleCheckAvailability}
                    disabled={loading || status === "checking"}
                    className="px-12 py-5 bg-color-gold text-color-charcoal-900 font-sans text-sm tracking-widest uppercase hover:bg-white transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:hover:scale-100 flex items-center"
                  >
                    {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                    Check Availability
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
