'use client';

import { motion } from 'motion/react';
import { DemoCard } from './DemoCard';
import { Play } from 'lucide-react';

export function HeroSection({ onStartClick }: { onStartClick?: () => void }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-kurd-red/10 border border-kurd-red/20 text-kurd-red text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-kurd-red animate-pulse"></span>
                AI-Powered Facebook Automation
              </span>
            </motion.div>

            <motion.h1 
              className="font-display text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Your Facebook Page.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-kurd-muted">Running Itself.</span>
            </motion.h1>

            <motion.p 
              className="text-lg md:text-xl text-kurd-muted mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Kurd 24 automatically replies to comments, likes interactions, and sends personalized Messenger messages — 24/7, while you focus on your business.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button onClick={onStartClick} className="btn-primary w-full sm:w-auto px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 text-lg">
                Start Free <span className="text-sm font-normal opacity-80">— No Card Needed</span>
              </button>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 text-lg border border-kurd-border hover:bg-kurd-surface transition-colors text-white">
                <Play size={20} />
                See How It Works
              </button>
            </motion.div>

            <motion.div 
              className="grid grid-cols-3 gap-4 border-t border-kurd-border pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div>
                <div className="font-display text-3xl font-bold text-white mb-1">10K+</div>
                <div className="text-sm text-kurd-muted">Comments Handled</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-white mb-1">~3s</div>
                <div className="text-sm text-kurd-muted">Avg. Reply Time</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-white mb-1">98%</div>
                <div className="text-sm text-kurd-muted">Satisfaction</div>
              </div>
            </motion.div>
          </div>

          {/* Demo Card */}
          <motion.div 
            className="flex-1 w-full max-w-lg lg:max-w-none z-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-kurd-red/20 blur-[100px] rounded-full"></div>
              <DemoCard />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
