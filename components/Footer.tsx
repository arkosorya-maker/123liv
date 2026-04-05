export function Footer() {
  return (
    <footer className="border-t border-kurd-border bg-[#050505] pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
              <span className="font-display font-bold text-2xl tracking-tight text-white">Kurd</span>
              <span className="font-display font-bold text-2xl text-kurd-red">24</span>
            </div>
            <p className="text-kurd-muted text-sm max-w-xs">
              Your Facebook Page. Running Itself. AI-powered automation for modern businesses.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <a href="#" className="text-sm text-kurd-muted hover:text-white transition-colors">About</a>
            <a href="#features" className="text-sm text-kurd-muted hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-kurd-muted hover:text-white transition-colors">Pricing</a>
            <a href="#" className="text-sm text-kurd-muted hover:text-white transition-colors">Contact</a>
            <a href="#" className="text-sm text-kurd-muted hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
        
        <div className="border-t border-kurd-border pt-8 text-center text-sm text-kurd-muted flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2025 Kurd 24. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-xs border border-kurd-border px-2 py-1 rounded text-kurd-muted">English</span>
            <span className="text-xs border border-kurd-border px-2 py-1 rounded text-kurd-muted" dir="rtl">کوردی</span>
            <span className="text-xs border border-kurd-border px-2 py-1 rounded text-kurd-muted" dir="rtl">العربية</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
