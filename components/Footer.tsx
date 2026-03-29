'use client';

import React from 'react';
import { Coffee, Mail, MapPin, Phone, Heart, Share2, MessageCircle, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-black to-primary-brown-dark text-accent-cream pt-16 pb-8 px-6 md:px-12 overflow-hidden">
      {/* Floating beans background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-6 h-10 rounded-full bg-gradient-to-br from-primary-brown to-primary-brown-dark opacity-20"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i * 7) % 70}%`,
              transform: `rotate(${i * 45}deg)`,
              animation: `float ${6 + i % 4}s ease-in-out infinite ${i * 0.5}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-gradient-to-br from-primary-blue to-primary-brown">
                <Coffee className="h-8 w-8 text-accent-cream" />
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold">Artisan Brew</h2>
                <p className="text-sm text-accent-cream/70">Since 2010</p>
              </div>
            </div>
            <p className="text-accent-cream/80 text-sm leading-relaxed">
              Crafting exceptional coffee experiences with ethically sourced beans, artisan roasting, and a passion for perfection.
            </p>
            <div className="flex gap-4">
              {[Heart, Share2, MessageCircle, Mail].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="p-2 rounded-full border border-primary-brown/40 hover:border-primary-blue hover:bg-primary-blue/10 transition-all duration-300 hover:scale-110"
                >
                  <Icon className="h-5 w-5 text-accent-cream/80" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-6 text-accent-gold">Explore</h3>
            <ul className="space-y-4">
              {['Our Story', 'Coffee Beans', 'Brewing Guides', 'Seasonal Blends', 'Workshops', 'Careers'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-accent-cream/70 hover:text-accent-cream hover:pl-2 transition-all duration-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-blue"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-6 text-accent-gold">Visit Us</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-blue mt-1" />
                <div>
                  <p className="font-medium">123 Coastal Avenue</p>
                  <p className="text-sm text-accent-cream/70">Santa Monica, CA 90401</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-blue" />
                <div>
                  <p className="font-medium">+1 (310) 555‑COFFEE</p>
                  <p className="text-sm text-accent-cream/70">Mon‑Sun 6am‑10pm</p>
                </div>
              </div>
              <div className="pt-4">
                <p className="text-sm text-accent-cream/70">For catering & events:</p>
                <a href="mailto:events@artisanbrew.com" className="text-primary-blue-light hover:underline">
                  events@artisanbrew.com
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-6 text-accent-gold">Stay Updated</h3>
            <p className="text-accent-cream/80 text-sm mb-6">
              Join our newsletter for exclusive offers, new blends, and brewing tips.
            </p>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-lg bg-black/40 border border-primary-brown/40 text-accent-cream placeholder-accent-cream/50 focus:outline-none focus:border-primary-blue transition-colors"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-primary-blue to-primary-brown text-white font-semibold hover:shadow-lg hover:shadow-primary-blue/30 transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-accent-cream/50 mt-6">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-brown/30 my-12"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-accent-cream/60 text-sm">
            © {currentYear} Artisan Brew Coffee Co. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm">
            <a href="#" className="text-accent-cream/60 hover:text-accent-cream transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-accent-cream/60 hover:text-accent-cream transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-accent-cream/60 hover:text-accent-cream transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;