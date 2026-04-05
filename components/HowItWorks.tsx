'use client';

import { motion } from 'motion/react';
import { Facebook, Cpu, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: <Facebook size={32} className="text-white" />,
    title: "Connect Your Page",
    description: "Link your Facebook Business Page to Kurd 24 — one click, fully secure."
  },
  {
    icon: <Cpu size={32} className="text-white" />,
    title: "Train Your AI",
    description: "Tell it about your business: products, prices, tone. It learns fast."
  },
  {
    icon: <TrendingUp size={32} className="text-white" />,
    title: "Sit Back & Grow",
    description: "Kurd 24 handles every comment, like, and message — 24 hours a day, 7 days a week."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <span className="text-kurd-red font-semibold tracking-wider text-sm uppercase mb-4 block">How It Works</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">3 Simple Steps</h2>
          <p className="text-lg text-kurd-muted max-w-2xl mx-auto">
            Set up your AI assistant in under 5 minutes
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-kurd-border">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-kurd-red"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-kurd-surface border-4 border-kurd-bg flex items-center justify-center mb-8 relative shadow-[0_0_30px_rgba(232,0,29,0.2)]">
                  <div className="absolute inset-0 rounded-full bg-kurd-red/20 blur-md"></div>
                  <div className="relative z-10">{step.icon}</div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-kurd-red flex items-center justify-center font-bold text-sm text-white">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Step {index + 1} — {step.title}</h3>
                <p className="text-kurd-muted leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
