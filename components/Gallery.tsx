'use client';

import React from 'react';
import { Coffee, Heart, Zap, Thermometer, Clock, Users } from 'lucide-react';

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      title: 'Sunrise Espresso',
      description: 'A bold blend with notes of dark chocolate and citrus.',
      image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?q=80&w=2070',
      tags: ['Bold', 'Citrus', 'Chocolate'],
      icon: <Zap className="h-5 w-5" />,
      color: 'from-primary-blue to-primary-blue-light',
    },
    {
      id: 2,
      title: 'Coastal Cold Brew',
      description: 'Smooth, low‑acid cold brew infused with vanilla bean.',
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=2067',
      tags: ['Smooth', 'Vanilla', 'Low Acid'],
      icon: <Thermometer className="h-5 w-5" />,
      color: 'from-primary-brown to-accent-gold',
    },
    {
      id: 3,
      title: 'Artisan Latte Art',
      description: 'Hand‑crafted latte with intricate designs by our master baristas.',
      image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?q=80&w=2067',
      tags: ['Handcrafted', 'Design', 'Milky'],
      icon: <Heart className="h-5 w-5" />,
      color: 'from-accent-gold to-primary-brown',
    },
    {
      id: 4,
      title: 'Pour‑Over Perfection',
      description: 'Single‑origin Ethiopian beans brewed with precision.',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=2067',
      tags: ['Single‑Origin', 'Precision', 'Ethiopian'],
      icon: <Clock className="h-5 w-5" />,
      color: 'from-primary-blue-light to-primary-blue',
    },
    {
      id: 5,
      title: 'Coffee Tasting Session',
      description: 'Guided tasting of our seasonal selections in our lounge.',
      image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070',
      tags: ['Tasting', 'Seasonal', 'Lounge'],
      icon: <Users className="h-5 w-5" />,
      color: 'from-primary-brown-dark to-primary-brown',
    },
    {
      id: 6,
      title: 'Roastery Behind‑the‑Scenes',
      description: 'Watch our artisans roast beans to perfection.',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2067',
      tags: ['Roastery', 'Artisan', 'Behind‑Scenes'],
      icon: <Coffee className="h-5 w-5" />,
      color: 'from-accent-gold to-primary-blue',
    },
  ];

  return (
    <section id="gallery" className="py-24 px-6 md:px-12 bg-gradient-to-b from-black to-primary-brown-dark/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-blue/10 border border-primary-blue/30 text-primary-blue text-sm font-medium mb-6">
            <Coffee className="h-4 w-4" />
            Visual Experience
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-accent-cream mb-6">
            Our <span className="bg-gradient-to-r from-primary-blue-light to-accent-gold bg-clip-text text-transparent">Coffee Gallery</span>
          </h2>
          <p className="text-xl text-accent-cream/70 max-w-3xl mx-auto">
            Step into a world of craftsmanship, where every cup tells a story of passion and precision.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl border border-card-border bg-card-bg/50 backdrop-blur-sm hover:backdrop-blur-md transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary-blue/20"
            >
              {/* Image */}
              <div className="h-64 overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.image})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              </div>

              {/* Content */}
              <div className="relative p-8">
                {/* Icon badge */}
                <div
                  className={`absolute -top-6 left-8 p-3 rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-xl`}
                >
                  {item.icon}
                </div>

                <div className="pt-4">
                  <h3 className="text-2xl font-serif font-bold text-accent-cream mb-3">{item.title}</h3>
                  <p className="text-accent-cream/70 mb-6 leading-relaxed">{item.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-black/40 border border-card-border text-accent-cream/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Interactive button */}
                  <button className="w-full py-3 rounded-xl border border-primary-blue/30 text-primary-blue font-semibold hover:bg-primary-blue/10 hover:border-primary-blue transition-all duration-300 flex items-center justify-center gap-2">
                    Explore More
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-primary-blue/10 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-16">
          <button className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-primary-blue to-primary-brown text-white font-bold text-lg hover:shadow-2xl hover:shadow-primary-blue/40 transition-all duration-300 hover:scale-105">
            View Full Gallery
            <span className="animate-pulse">⟶</span>
          </button>
        </div>
      </div>

      {/* Floating beans */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-10 h-14 rounded-full bg-gradient-to-br from-primary-brown to-primary-brown-dark opacity-10"
          style={{
            left: `${i * 15}%`,
            top: `${30 + (i * 10) % 50}%`,
            transform: `rotate(${i * 60}deg)`,
            animation: `float ${10 + i % 6}s ease-in-out infinite ${i * 0.5}s`,
          }}
        ></div>
      ))}
    </section>
  );
};

export default Gallery;