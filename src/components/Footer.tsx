import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-color-forest-900 text-color-sand py-20 px-6 md:px-12 border-t border-color-forest-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-serif text-3xl mb-6 text-white">The English Country House</h2>
          <p className="text-color-sand/70 max-w-md font-light leading-relaxed">
            A premium nature retreat in the hills of Mussoorie. 
            Experience timeless luxury, personalized hospitality, and the tranquility of the English countryside.
          </p>
          <div className="flex space-x-6 mt-8 font-sans text-sm tracking-widest uppercase">
            <a href="#" className="hover:text-color-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-color-gold transition-colors">Facebook</a>
            <a href="#" className="hover:text-color-gold transition-colors">Twitter</a>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-xl mb-6 text-white">Quick Links</h3>
          <ul className="space-y-4 text-color-sand/70 font-light">
            <li><Link href="#experience" className="hover:text-color-gold transition-colors">Our Experience</Link></li>
            <li><Link href="#suites" className="hover:text-color-gold transition-colors">Luxury Suites</Link></li>
            <li><Link href="#dining" className="hover:text-color-gold transition-colors">Dining</Link></li>
            <li><Link href="#amenities" className="hover:text-color-gold transition-colors">Amenities</Link></li>
            <li><Link href="#gallery" className="hover:text-color-gold transition-colors">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-xl mb-6 text-white">Contact</h3>
          <ul className="space-y-4 text-color-sand/70 font-light">
            <li className="flex items-start space-x-3">
              <MapPin size={20} className="shrink-0 mt-1" />
              <span>Camel's Back Road,<br />Mussoorie, Uttarakhand 248179</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={20} className="shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={20} className="shrink-0" />
              <span>reservations@englishcountryhouse.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-color-forest-800 flex flex-col md:flex-row justify-between items-center text-sm text-color-sand/50">
        <p>&copy; {new Date().getFullYear()} The English Country House. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="#" className="hover:text-color-gold transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-color-gold transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
