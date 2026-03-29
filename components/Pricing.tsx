'use client';

import React from 'react';
import { Check, Coffee, Gift, Star, Zap, Users } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Casual Sip',
      description: 'For the occasional coffee lover',
      price: '$9.99',
      period: '/month',
      features: [
        'Up to 5 drinks per month',
        '10% off all menu items',
        'Basic brewing guide',
        'Weekly newsletter',
        'Community access',
      ],
      icon: <Coffee className="h-6 w-6" />,
      color: 'from-primary-blue to-primary-blue-light',
      popular: false,
    },
    {
      name: 'Coffee Connoisseur',
      description: 'Perfect for daily enthusiasts',
      price: '$24.99',
      period: '/month',
      features: [
        'Unlimited drinks (up to 2 per day)',
        '20% off all menu items',
        'Advanced brewing workshops',
        'Monthly bean subscription',
        'Priority seating',
        'Exclusive tasting events',
      ],
      icon: <Star className="h-6 w-6" />,
      color: 'from-primary-brown to-accent-gold',
      popular: true,
    },
    {
      name: 'Artisan Elite',
      description: 'Ultimate experience for true aficionados',
      price: '$49.99',
      period: '/month',
      features: [
        'Unlimited drinks (anytime)',
        '30% off all menu items & merchandise',
        'Private roasting sessions',
        'Quarterly international bean delivery',
        'VIP lounge access',
        'Personal barista training',
        'Invite‑only masterclasses',
      ],
      icon: <Zap className="h-6 w-6" />,
      color: 'from-accent-gold to-primary-blue',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 md:px-12 bg-gradient-to-b from-black to-primary-brown-dark/40">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-blue/10 border border-primary-blue/30 text-primary-blue text-sm font-medium mb-6">
            <Gift className="h-4 w-4" />
            Membership Tiers
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-accent-cream mb-6">
            Elevate Your <span className="bg-gradient-to-r from-primary-blue-light to-accent-gold bg-clip-text text-transparent">Coffee Journey</span>
          </h2>
          <p className="text-xl text-accent-cream/70 max-w-3xl mx-auto">
            Choose a membership that matches your passion. All plans include exclusive perks and artisan benefits.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative p-8 rounded-3xl border ${
                plan.popular
                  ? 'border-accent-gold bg-gradient-to-b from-card-bg to-black'
                  : 'border-card-border bg-card-bg/40'
              } backdrop-blur-sm hover:backdrop-blur-md transition-all duration-500 hover:scale-[1.02]`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-6 py-1.5 rounded-full bg-gradient-to-r from-accent-gold to-primary-brown text-white text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              {/* Plan header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${plan.color} text-white inline-block`}>
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-accent-cream mt-4">{plan.name}</h3>
                  <p className="text-accent-cream/60">{plan.description}</p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-accent-cream">{plan.price}</span>
                  <span className="text-xl text-accent-cream/60 ml-2">{plan.period}</span>
                </div>
                <p className="text-sm text-accent-cream/50 mt-2">Billed monthly, cancel anytime</p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-primary-blue/20 text-primary-blue mt-0.5">
                      <Check className="h-4 w-4" />
                    </div>
                    <span className="text-accent-cream/80">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-accent-gold to-primary-brown text-white hover:shadow-2xl hover:shadow-accent-gold/40'
                    : 'border-2 border-primary-blue text-primary-blue hover:bg-primary-blue/10'
                }`}
              >
                {plan.popular ? 'Get Started Today' : 'Choose Plan'}
              </button>

              {/* Glow effect */}
              <div
                className={`absolute -inset-1 blur-xl opacity-0 hover:opacity-30 transition-opacity duration-500 rounded-3xl ${
                  plan.popular
                    ? 'bg-gradient-to-r from-accent-gold/30 to-primary-brown/30'
                    : 'bg-gradient-to-r from-primary-blue/20 to-transparent'
                }`}
              ></div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="rounded-3xl border border-card-border bg-black/30 p-8">
          <h4 className="text-2xl font-serif font-bold text-accent-cream mb-8 text-center">
            Plan Comparison
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-card-border">
                  <th className="text-left py-4 text-accent-cream/60 font-medium">Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.name} className="text-center py-4 text-accent-cream font-bold">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Drinks per month', values: ['5', 'Unlimited*', 'Unlimited'] },
                  { feature: 'Discount on menu', values: ['10%', '20%', '30%'] },
                  { feature: 'Bean subscription', values: ['No', 'Monthly', 'Quarterly'] },
                  { feature: 'Event access', values: ['Community', 'Exclusive', 'Invite‑only'] },
                  { feature: 'Support', values: ['Email', 'Priority', '24/7 Concierge'] },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-card-border/30">
                    <td className="py-4 text-accent-cream/80">{row.feature}</td>
                    {row.values.map((value, vIdx) => (
                      <td key={vIdx} className="text-center py-4">
                        <span
                          className={`inline-block px-4 py-2 rounded-full ${
                            vIdx === 1
                              ? 'bg-accent-gold/20 text-accent-gold'
                              : 'bg-black/40 text-accent-cream'
                          }`}
                        >
                          {value}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-accent-cream/50 text-center mt-8">
            *Up to 2 drinks per day. Terms and conditions apply.
          </p>
        </div>

        {/* Floating beans */}
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className="absolute w-8 h-12 rounded-full bg-gradient-to-br from-primary-brown to-primary-brown-dark opacity-10"
            style={{
              right: `${i * 11}%`,
              bottom: `${10 + (i * 7) % 40}%`,
              transform: `rotate(${i * 40}deg)`,
              animation: `float ${8 + i % 6}s ease-in-out infinite ${i * 0.3}s`,
            }}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;