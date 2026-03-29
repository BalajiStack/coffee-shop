'use client';

import React from 'react';
import { Coffee, Thermometer, Droplets, Zap, Leaf, Clock } from 'lucide-react';

const Menu = () => {
  const categories = [
    {
      title: 'Espresso Classics',
      items: [
        {
          name: 'Coastal Espresso',
          description: 'Single‑origin Brazilian beans, rich with caramel notes',
          price: '$4.50',
          features: ['Strong', 'Caramel', 'Single‑Origin'],
          icon: <Zap className="h-5 w-5" />,
          popular: true,
        },
        {
          name: 'Cappuccino Artisan',
          description: 'Velvety microfoam with a dusting of cocoa',
          price: '$5.75',
          features: ['Velvety', 'Cocoa', 'Microfoam'],
          icon: <Coffee className="h-5 w-5" />,
          popular: false,
        },
        {
          name: 'Flat White',
          description: 'Smooth ristretto base with silky textured milk',
          price: '$5.25',
          features: ['Smooth', 'Ristretto', 'Silky'],
          icon: <Droplets className="h-5 w-5" />,
          popular: true,
        },
      ],
    },
    {
      title: 'Cold Brew & Iced',
      items: [
        {
          name: 'Vanilla Bean Cold Brew',
          description: '12‑hour steeped cold brew infused with Madagascar vanilla',
          price: '$6.50',
          features: ['Vanilla', 'Low Acid', '12‑Hour'],
          icon: <Thermometer className="h-5 w-5" />,
          popular: true,
        },
        {
          name: 'Iced Matcha Latte',
          description: 'Ceremonial‑grade matcha with oat milk and honey',
          price: '$7.25',
          features: ['Matcha', 'Oat Milk', 'Honey'],
          icon: <Leaf className="h-5 w-5" />,
          popular: false,
        },
        {
          name: 'Nitro Cold Brew',
          description: 'Cascading nitro‑infused coffee with a creamy head',
          price: '$6.95',
          features: ['Nitro', 'Creamy', 'Cascading'],
          icon: <Coffee className="h-5 w-5" />,
          popular: true,
        },
      ],
    },
    {
      title: 'Seasonal Specials',
      items: [
        {
          name: 'Pumpkin Spice Latte',
          description: 'House‑made pumpkin spice with real squash puree',
          price: '$6.95',
          features: ['Seasonal', 'Pumpkin', 'Spiced'],
          icon: <Leaf className="h-5 w-5" />,
          popular: true,
        },
        {
          name: 'Salted Caramel Mocha',
          description: 'Dark chocolate, house caramel, and a hint of sea salt',
          price: '$7.50',
          features: ['Caramel', 'Chocolate', 'Sea Salt'],
          icon: <Droplets className="h-5 w-5" />,
          popular: false,
        },
        {
          name: 'Cinnamon‑Roll Latte',
          description: 'Cinnamon‑infused espresso with cream cheese foam',
          price: '$6.75',
          features: ['Cinnamon', 'Cream Cheese', 'Sweet'],
          icon: <Coffee className="h-5 w-5" />,
          popular: true,
        },
      ],
    },
  ];

  return (
    <section id="menu" className="py-24 px-6 md:px-12 bg-gradient-to-b from-black to-primary-brown-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-brown/10 border border-primary-brown/30 text-primary-brown text-sm font-medium mb-6">
            <Coffee className="h-4 w-4" />
            Curated Selection
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-accent-cream mb-6">
            Our <span className="bg-gradient-to-r from-primary-brown to-accent-gold bg-clip-text text-transparent">Signature Menu</span>
          </h2>
          <p className="text-xl text-accent-cream/70 max-w-3xl mx-auto">
            Each drink is crafted with precision, using ethically sourced beans and house‑made syrups.
          </p>
        </div>

        {/* Menu Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {categories.map((category, catIdx) => (
            <div
              key={catIdx}
              className="relative p-8 rounded-3xl border border-card-border bg-card-bg/40 backdrop-blur-sm hover:backdrop-blur-md transition-all duration-500"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-serif font-bold text-accent-cream">{category.title}</h3>
                <div className="p-2 rounded-full bg-gradient-to-br from-primary-blue to-primary-brown">
                  <Clock className="h-5 w-5 text-white" />
                </div>
              </div>

              {/* Menu Items */}
              <div className="space-y-8">
                {category.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="group pb-8 border-b border-card-border/50 last:border-0 last:pb-0"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-black/40 border border-card-border text-primary-blue">
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-accent-cream flex items-center gap-2">
                            {item.name}
                            {item.popular && (
                              <span className="text-xs px-2 py-1 rounded-full bg-accent-gold/20 text-accent-gold">
                                Popular
                              </span>
                            )}
                          </h4>
                          <p className="text-sm text-accent-cream/60 mt-1">{item.description}</p>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-accent-cream">{item.price}</div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {item.features.map((feat) => (
                        <span
                          key={feat}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-black/30 border border-card-border text-accent-cream/70"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>

                    {/* Add to cart button */}
                    <button className="mt-6 w-full py-2.5 rounded-lg border border-primary-brown/30 text-primary-brown font-semibold hover:bg-primary-brown/10 hover:border-primary-brown transition-all duration-300 opacity-0 group-hover:opacity-100">
                      + Add to Order
                    </button>
                  </div>
                ))}
              </div>

              {/* Category footer */}
              <div className="mt-10 pt-6 border-t border-card-border/30 text-center">
                <button className="text-primary-blue hover:text-primary-blue-light font-medium text-sm">
                  View All {category.title} →
                </button>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-b from-transparent via-primary-brown/5 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-3xl"></div>
            </div>
          ))}
        </div>

        {/* Menu Legend */}
        <div className="mt-20 p-8 rounded-3xl border border-card-border bg-black/30">
          <h4 className="text-2xl font-serif font-bold text-accent-cream mb-6 text-center">
            Understanding Our Menu
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Zap className="h-5 w-5" />, label: 'Strong Intensity', desc: 'Bold flavor profile' },
              { icon: <Leaf className="h-5 w-5" />, label: 'Plant‑Based', desc: 'Vegan options available' },
              { icon: <Thermometer className="h-5 w-5" />, label: 'Hot & Cold', desc: 'Served both ways' },
              { icon: <Coffee className="h-5 w-5" />, label: 'Artisan Roast', desc: 'House‑roasted beans' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-black/40">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary-blue to-primary-brown text-white">
                  {item.icon}
                </div>
                <div>
                  <div className="font-bold text-accent-cream">{item.label}</div>
                  <div className="text-sm text-accent-cream/60">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating beans */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-10 h-14 rounded-full bg-gradient-to-br from-primary-brown to-primary-brown-dark opacity-10"
            style={{
              left: `${i * 20}%`,
              top: `${40 + (i * 8) % 50}%`,
              transform: `rotate(${i * 72}deg)`,
              animation: `float ${9 + i % 5}s ease-in-out infinite ${i * 0.6}s`,
            }}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Menu;