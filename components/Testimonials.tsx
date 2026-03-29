'use client';

import React from 'react';
import { Star, Quote, User, Coffee, Award, ThumbsUp } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Alexandra Chen',
      role: 'Food Critic, Epicure Magazine',
      content: 'The Coastal Cold Brew is a revelation. The balance of vanilla and low acidity is something I’ve never experienced elsewhere. Artisan Brew sets a new standard for specialty coffee.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=1887',
      highlight: 'A revelation',
      icon: <Award className="h-5 w-5" />,
    },
    {
      id: 2,
      name: 'Marcus Rivera',
      role: 'Regular Customer',
      content: 'As a university student, I live on coffee. This place not only fuels my studies but feels like a luxury retreat. The ambiance, the taste—perfection.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887',
      highlight: 'Luxury retreat',
      icon: <Coffee className="h-5 w-5" />,
    },
    {
      id: 3,
      name: 'Sophie Williams',
      role: 'Interior Designer',
      content: 'The attention to detail extends beyond the coffee to the entire experience. The magazine‑worthy design, the soothing music—it’s my creative sanctuary.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070',
      highlight: 'Creative sanctuary',
      icon: <ThumbsUp className="h-5 w-5" />,
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Coffee Roaster',
      content: 'I’ve been in the industry for 15 years. The roast profiles here are exceptional. They treat each bean with the respect it deserves. Truly artisan.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070',
      highlight: 'Exceptional roast',
      icon: <Star className="h-5 w-5" />,
    },
  ];

  return (
    <section id="testimonials" className="py-24 px-6 md:px-12 bg-gradient-to-b from-primary-brown-dark/20 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-gold/10 border border-accent-gold/30 text-accent-gold text-sm font-medium mb-6">
            <Quote className="h-4 w-4" />
            Voices of Satisfaction
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-accent-cream mb-6">
            What Our <span className="bg-gradient-to-r from-accent-gold to-primary-blue-light bg-clip-text text-transparent">Patrons Say</span>
          </h2>
          <p className="text-xl text-accent-cream/70 max-w-3xl mx-auto">
            From coffee connoisseurs to casual drinkers, hear why our community cherishes the Artisan Brew experience.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative p-8 rounded-3xl border border-card-border bg-card-bg/60 backdrop-blur-sm hover:backdrop-blur-md transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-accent-gold/10"
            >
              {/* Quote icon */}
              <div className="absolute top-8 right-8 text-primary-blue/20 group-hover:text-primary-blue/40 transition-colors">
                <Quote className="h-16 w-16" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-accent-gold fill-accent-gold" />
                ))}
              </div>

              {/* Content */}
              <p className="text-2xl font-serif text-accent-cream mb-8 leading-relaxed">
                “{testimonial.content}”
              </p>

              {/* Highlight */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 border border-primary-blue/30 mb-8">
                {testimonial.icon}
                <span className="text-primary-blue font-semibold">{testimonial.highlight}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-primary-brown">
                  <div
                    className="h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${testimonial.image})` }}
                  ></div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-accent-cream">{testimonial.name}</h4>
                  <p className="text-accent-cream/60">{testimonial.role}</p>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-accent-gold/5 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '4.9/5', label: 'Average Rating', icon: <Star className="h-6 w-6" /> },
            { value: '2.5k+', label: 'Happy Customers', icon: <User className="h-6 w-6" /> },
            { value: '98%', label: 'Return Rate', icon: <ThumbsUp className="h-6 w-6" /> },
            { value: '12', label: 'Industry Awards', icon: <Award className="h-6 w-6" /> },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-black/40 border border-card-border hover:border-primary-blue/50 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary-blue to-primary-brown text-white">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-accent-cream">{stat.value}</div>
              </div>
              <div className="text-sm text-accent-cream/70 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Floating beans */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-8 h-12 rounded-full bg-gradient-to-br from-primary-brown to-accent-gold opacity-10"
            style={{
              right: `${i * 12}%`,
              top: `${20 + (i * 15) % 70}%`,
              transform: `rotate(${i * 45}deg)`,
              animation: `float ${7 + i % 4}s ease-in-out infinite ${i * 0.4}s`,
            }}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;