'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Facebook, Loader2, CheckCircle2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface FacebookConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FacebookConnectModal({ isOpen, onClose }: FacebookConnectModalProps) {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'success'>('idle');
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) {
      // Reset after close animation
      const timer = setTimeout(() => setStatus('idle'), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleConnect = () => {
    setStatus('connecting');
    // Simulate network request / OAuth flow
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        onClose();
        router.push('/dashboard');
      }, 1500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md px-4"
          >
            <div className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-2xl bg-[#16161C]">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-kurd-muted hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#1877F2]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Facebook size={32} className="text-[#1877F2]" />
                </div>
                
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  Connect Facebook
                </h3>
                <p className="text-kurd-muted mb-8 text-sm">
                  To automate your replies, Kurd 24 needs access to your Facebook Page.
                  <br/>
                  <span className="text-xs opacity-70 mt-2 block" dir="rtl">پێویستە فەیسبووکەکەت ببەستیتەوە بۆ کارپێکردنی</span>
                </p>

                {status === 'idle' && (
                  <button 
                    onClick={handleConnect}
                    className="w-full bg-[#1877F2] hover:bg-[#1877F2]/90 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all"
                  >
                    <Facebook size={20} />
                    Continue with Facebook
                  </button>
                )}

                {status === 'connecting' && (
                  <div className="w-full bg-kurd-surface border border-kurd-border text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2">
                    <Loader2 size={20} className="animate-spin text-[#1877F2]" />
                    Connecting to Meta...
                  </div>
                )}

                {status === 'success' && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-full bg-green-500/10 border border-green-500/20 text-green-400 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 size={20} />
                    Page Connected Successfully!
                  </motion.div>
                )}
                
                <p className="text-[10px] text-kurd-muted mt-6">
                  By connecting, you agree to our Terms of Service and Privacy Policy. Kurd 24 will not post on your personal profile.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
