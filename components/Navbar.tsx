'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navbar({ onStartClick }: { onStartClick?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-kurd-bg/80 backdrop-blur-md border-b border-kurd-border py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="font-display font-bold text-2xl tracking-tight">Kurd</span>
          <span className="font-display font-bold text-2xl text-kurd-red">24</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-kurd-muted hover:text-kurd-text transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-kurd-muted hover:text-kurd-text transition-colors">How It Works</a>
          <a href="#pricing" className="text-sm font-medium text-kurd-muted hover:text-kurd-text transition-colors">Pricing</a>
        </nav>

        <div className="hidden md:block">
          <button onClick={onStartClick} className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold">
            Get Started Free
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-kurd-text"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-kurd-surface border-b border-kurd-border p-6 flex flex-col gap-4 md:hidden"
        >
          <a href="#features" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#how-it-works" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
          <a href="#pricing" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <button onClick={() => { onStartClick?.(); setMobileMenuOpen(false); }} className="btn-primary px-6 py-3 rounded-full text-sm font-semibold mt-4 w-full">
            Get Started Free
          </button>
        </motion.div>
      )}
    </header>
  );
}
