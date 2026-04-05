'use client';

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { MessageCircle, ThumbsUp, Zap } from 'lucide-react';

export function DemoCard() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev >= 3 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card rounded-2xl p-6 max-w-md w-full mx-auto relative overflow-hidden">
      <div className="flex items-center gap-3 mb-6 border-b border-kurd-border pb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0"></div>
        <div>
          <h4 className="font-semibold text-sm text-white">Customer</h4>
          <p className="text-xs text-kurd-muted">Just now</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* User Comment */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: step >= 0 ? 1 : 0, y: step >= 0 ? 0 : 10 }}
          className="bg-kurd-bg rounded-2xl rounded-tl-none p-4 text-sm border border-kurd-border text-white"
        >
          What&apos;s the delivery time? 📦
        </motion.div>

        {/* AI Typing / Reply */}
        {step >= 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 justify-end"
          >
            <div className="bg-kurd-red/10 border border-kurd-red/20 rounded-2xl rounded-tr-none p-4 text-sm max-w-[85%] text-white">
              {step === 1 ? (
                <div className="flex gap-1 items-center h-5">
                  <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-kurd-red rounded-full" />
                  <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-kurd-red rounded-full" />
                  <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-kurd-red rounded-full" />
                </div>
              ) : (
                <p>Hi! Delivery takes 2–4 business days 🚀 We&apos;ll notify you once it ships!</p>
              )}
            </div>
            <div className="w-8 h-8 rounded-full bg-kurd-red flex items-center justify-center flex-shrink-0 text-xs font-bold text-white">
              K24
            </div>
          </motion.div>
        )}

        {/* Action Indicators */}
        {step >= 3 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-end gap-2 pr-11"
          >
            <span className="inline-flex items-center gap-1 text-[10px] bg-kurd-surface border border-kurd-border px-2 py-1 rounded-full text-kurd-muted">
              <ThumbsUp size={10} className="text-blue-400" /> Liked
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] bg-kurd-surface border border-kurd-border px-2 py-1 rounded-full text-kurd-muted">
              <MessageCircle size={10} className="text-green-400" /> DM Sent
            </span>
          </motion.div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-kurd-border flex items-center justify-center gap-2 text-xs text-kurd-muted">
        <Zap size={14} className="text-kurd-red" />
        <span>Replied in 3 seconds · Powered by Kurd 24</span>
      </div>
    </div>
  );
}
