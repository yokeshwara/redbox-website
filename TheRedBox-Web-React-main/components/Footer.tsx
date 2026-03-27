import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-300 rounded-t-3xl mt-16 md:mt-24">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col">
            <Link href="/" className="inline-block mb-6">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/red-box-logo-cz7etR7lC130MrzfRW4DJabu3TDU1e.jpeg"
                alt="THE RED BOX"
                className="h-16 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-gray-300">
              The Red Box brings you the best of Indo-Chinese cuisine—fast, fresh, and full of flavor. Enjoy dine-in, takeaway, or delivery at our locations across India. Experience signature dishes, great service, and a vibrant atmosphere every time you visit!
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                <Facebook size={18} />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                <Instagram size={18} />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                <Linkedin size={18} />
              </button>
            </div>
          </div>


          {/* Our Location & Get In Touch */}
          <div className="flex flex-col">
            <h4 className="text-white font-bold mb-6 text-lg">Our Location</h4>
            <p className="text-gray-300 text-sm mb-8">
              Red Box, 1st Floor, 4517 Washington Ave, Chennai, Tamil Nadu 600001
            </p>
            
            <h4 className="text-white font-bold mb-4 text-lg">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-red-600" />
                <a href="mailto:contact@theredbox.in" className="text-gray-300 hover:text-red-400 transition text-sm">
                  contact@theredbox.in
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-red-600" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-red-400 transition text-sm">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition"
                  title="Chat on WhatsApp"
                >
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/whatsapp-icon-eQqLXr9mbIFG3GqmjiPYBfyCBwYmdv.png"
                    alt="WhatsApp"
                    className="h-6 w-auto"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Food Delivery Partners */}
          <div className="flex flex-col">
            <h4 className="text-white font-bold mb-6 text-lg">Food Delivery Partners</h4>
            <p className="text-gray-300 text-sm mb-6">
              Order your favorite Indo-Chinese dishes from the comfort of your home.
            </p>
            <div className="space-y-4">
              <a
                href="https://www.zomato.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-80 transition"
                title="Order on Zomato"
              >
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zomato-rUTYbdY0H98fUjbhUiM4m3vFsLICeZ.webp" alt="Zomato" className="h-5 w-auto" />
              </a>

              <a
                href="https://www.swiggy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-80 transition"
                title="Order on Swiggy"
              >
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/swiggy-D0lgP35664EslPiiP7ZSiMRpgY7X9i.webp" alt="Swiggy" className="h-5 w-auto" />
              </a>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-80 transition"
                title="Order on WhatsApp"
              >
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/whatsapp-icon-ED4KcBbAwmJ60kLbOt5pDCVn4Ouzly.png" alt="WhatsApp" className="h-5 w-auto" />
              </a>
            </div>
          </div>

          {/* Subscribe Newsletter */}
          <div className="flex flex-col">
            <h4 className="text-white font-bold mb-6 text-lg">Subscribe Newsletter</h4>
            <p className="text-gray-300 text-sm mb-6">
              Subscribe our newsletter to get more updates.!
            </p>
            <form className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="E-mail Address *"
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition"
              />
              <button
                type="submit"
                className="bg-white rounded-full w-12 h-12 flex items-center justify-center hover:bg-red-600 hover:text-white transition self-end"
              >
                <span className="text-xl">→</span>
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} The Red Box. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 flex-wrap justify-center md:justify-start">
            <Link href="/privacy-policy" className="hover:text-red-600 transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-red-600 transition">Terms of Service</Link>
            <Link href="/shipping-policy" className="hover:text-red-600 transition">Shipping Policy</Link>
            <Link href="/refund-policy" className="hover:text-red-600 transition">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
