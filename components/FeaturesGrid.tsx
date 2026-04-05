'use client';

import { motion } from 'motion/react';
import { MessageSquareText, ThumbsUp, Send, Brain, LayoutDashboard, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <MessageSquareText size={24} className="text-kurd-red" />,
    title: "Auto Comment Replies",
    description: "AI reads every comment and responds naturally in seconds — in your brand's voice."
  },
  {
    icon: <ThumbsUp size={24} className="text-kurd-red" />,
    title: "Automatic Comment Likes",
    description: "Every positive customer comment gets liked instantly, building loyalty and trust."
  },
  {
    icon: <Send size={24} className="text-kurd-red" />,
    title: "AI Messenger DMs",
    description: "After a comment, AI sends a personalized private message to move the conversation forward."
  },
  {
    icon: <Brain size={24} className="text-kurd-red" />,
    title: "Smart Business Learning",
    description: "Train the AI on your products, prices, and tone — it speaks exactly like your brand."
  },
  {
    icon: <LayoutDashboard size={24} className="text-kurd-red" />,
    title: "Simple Dashboard",
    description: "View all replies, messages, and stats in one clean place. No learning curve."
  },
  {
    icon: <ShieldCheck size={24} className="text-kurd-red" />,
    title: "Secure & Compliant",
    description: "Built on Meta's official API. No password needed — one-click Facebook login."
  }
];

export function FeaturesGrid() {
  return (
    <section id="features" className="py-24 bg-[#111115] relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-kurd-red font-semibold tracking-wider text-sm uppercase mb-4 block">Features</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Everything Your Page Needs</h2>
          <p className="text-lg text-kurd-muted max-w-2xl mx-auto">
            We use the latest AI to run your page like a full-time team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl group transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-kurd-red/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-kurd-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
