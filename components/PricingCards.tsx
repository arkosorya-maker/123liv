'use client';

import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Starter",
    price: "$9",
    period: "/mo",
    description: "Perfect for small pages starting out.",
    features: [
      "1 Facebook Page",
      "1,000 replies/month",
      "Auto comment replies",
      "Auto comment likes",
      "Basic dashboard",
      "Email support"
    ],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Professional",
    price: "$29",
    period: "/mo",
    description: "For growing businesses that need more power.",
    features: [
      "3 Facebook Pages",
      "Unlimited replies",
      "Everything in Starter",
      "AI Messenger DMs",
      "Custom AI training for your brand",
      "Advanced analytics dashboard",
      "Priority support"
    ],
    cta: "Start Free Trial",
    popular: true
  },
  {
    name: "Agency",
    price: "$79",
    period: "/mo",
    description: "For agencies managing multiple clients.",
    features: [
      "Unlimited pages",
      "Unlimited replies",
      "Everything in Professional",
      "API access",
      "Dedicated account manager",
      "White-label option"
    ],
    cta: "Contact Us",
    popular: false
  }
];

export function PricingCards({ onStartClick }: { onStartClick?: () => void }) {
  return (
    <section id="pricing" className="py-24 bg-[#111115] relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-kurd-red font-semibold tracking-wider text-sm uppercase mb-4 block">Pricing</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Choose Your Plan</h2>
          <p className="text-lg text-kurd-muted max-w-2xl mx-auto">
            All plans include a 7-day free trial — no credit card required
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative glass-card rounded-3xl p-8 flex flex-col h-full transition-all duration-300 hover:scale-[1.02] ${
                plan.popular ? 'border-kurd-red shadow-[0_0_40px_rgba(232,0,29,0.15)]' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-kurd-red text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-[0_0_20px_rgba(232,0,29,0.5)]">
                  ⭐ Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                <p className="text-kurd-muted text-sm">{plan.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-display font-black text-white">{plan.price}</span>
                  <span className="text-kurd-muted">{plan.period}</span>
                </div>
              </div>

              <div className="flex-1">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-sm">
                      <Check size={18} className="text-kurd-red flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={onStartClick}
                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                plan.popular 
                  ? 'btn-primary' 
                  : 'bg-kurd-surface border border-kurd-border hover:bg-white/5 hover:border-kurd-red/50 text-white'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
