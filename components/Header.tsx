'use client';

import React from 'react';
import { Coffee, Menu, X, ShoppingBag } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6 backdrop-blur-lg bg-black/40 border-b border-primary-brown/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-gradient-to-br from-primary-blue to-primary-brown">
            <Coffee className="h-8 w-8 text-accent-cream" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-tight bg-gradient-to-r from-primary-blue-light to-accent-gold bg-clip-text text-transparent">
              Artisan Brew
            </h1>
            <p className="text-xs text-accent-cream/70 tracking-widest uppercase">Premium Coffee Experience</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-accent-cream/80 hover:text-accent-cream font-medium text-sm tracking-wide transition-colors duration-300 group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-blue to-primary-brown group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* CTA & Cart */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-primary-brown to-primary-brown-dark text-accent-cream font-semibold text-sm hover:shadow-lg hover:shadow-primary-brown/30 transition-all duration-300 hover:scale-105">
            <ShoppingBag className="h-4 w-4" />
            Order Now
          </button>
          <button className="md:hidden text-accent-cream" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-card-bg backdrop-blur-xl border-t border-card-border mt-2 py-6 px-6 animate-slide-up">
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-accent-cream text-lg py-2 border-b border-card-border/30 hover:pl-4 transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button className="mt-4 w-full py-3 rounded-lg bg-gradient-to-r from-primary-blue to-primary-brown text-white font-semibold">
              Order Coffee
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;