'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function FinalCTA({ onStartClick }: { onStartClick?: () => void }) {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-kurd-red/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-5xl md:text-6xl font-black mb-6">
            Ready to Automate?<br />
            Start Free Today.
          </h2>
          <p className="text-xl text-kurd-muted mb-10 max-w-2xl mx-auto">
            Let AI handle your comments — you focus on what matters.
          </p>
          
          <div className="flex flex-col items-center">
            <button onClick={onStartClick} className="btn-primary px-10 py-5 rounded-full font-bold text-lg flex items-center gap-2 mb-4">
              Create Free Account <ArrowRight size={20} />
            </button>
            <p className="text-sm text-kurd-muted">
              No credit card · No commitment · Cancel anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
