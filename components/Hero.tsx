'use client';

import React from 'react';
import { ArrowRight, Star, Coffee, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6 md:px-12"
    >
      {/* Background cinematic image overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-primary-brown-dark to-primary-blue/20"></div>
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
      </div>

      {/* Floating coffee beans */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-8 h-12 rounded-full bg-gradient-to-br from-primary-brown to-primary-brown-dark opacity-20 z-10"
          style={{
            left: `${5 + i * 8}%`,
            top: `${10 + (i * 13) % 80}%`,
            transform: `rotate(${i * 30}deg)`,
            animation: `float ${8 + i % 5}s ease-in-out infinite ${i * 0.3}s`,
          }}
        ></div>
      ))}

      <div className="relative z-20 max-w-7xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-black/50 backdrop-blur-sm border border-primary-brown/30 mb-8 animate-pulse-glow">
          <Star className="h-4 w-4 text-accent-gold fill-accent-gold" />
          <span className="text-sm font-medium text-accent-cream">
            Voted Best Artisan Coffee 2024
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-8">
          <span className="block bg-gradient-to-r from-accent-cream via-primary-blue-light to-accent-gold bg-clip-text text-transparent">
            Coastal Luxury
          </span>
          <span className="block text-accent-cream mt-2">In Every Cup</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-accent-cream/80 max-w-3xl mx-auto mb-12 leading-relaxed">
          Experience the perfect blend of artisan craftsmanship and ocean‑inspired tranquility. 
          Our single‑origin beans are roasted to perfection, delivering a symphony of flavor.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
          <button className="group relative px-10 py-4 rounded-full bg-gradient-to-r from-primary-brown to-primary-brown-dark text-accent-cream font-bold text-lg hover:shadow-2xl hover:shadow-primary-brown/40 transition-all duration-300 hover:scale-105 overflow-hidden">
            <span className="relative z-10 flex items-center gap-3">
              Order Now <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-blue to-primary-brown opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
          <button className="px-10 py-4 rounded-full border-2 border-primary-blue/50 text-primary-blue font-bold text-lg hover:bg-primary-blue/10 hover:border-primary-blue transition-all duration-300">
            Explore Menu
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: '250+', label: 'Coffee Varieties' },
            { value: '12 yrs', label: 'Artisan Experience' },
            { value: '98%', label: 'Customer Satisfaction' },
            { value: '24/7', label: 'Online Orders' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-card-bg/60 backdrop-blur-sm border border-card-border hover:border-primary-blue/50 transition-all duration-500 hover:scale-105"
            >
              <div className="text-3xl md:text-4xl font-bold text-accent-cream mb-2">{stat.value}</div>
              <div className="text-sm text-accent-cream/70 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary-blue" />
        </div>
      </div>

      {/* Glow effects */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-blue/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-brown/10 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;