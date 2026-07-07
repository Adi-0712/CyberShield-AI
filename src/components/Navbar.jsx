import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, Terminal } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('');

  const navItems = [
    { name: 'Message Shield', id: 'message-shield' },
    { name: 'Link Shield', id: 'link-shield' },
    { name: 'QR Shield', id: 'qr-shield' },
    { name: 'Job Shield', id: 'job-shield' },
    { name: 'Telegram Shield', id: 'telegram-shield' },
    { name: 'Dashboard', id: 'dashboard' },
    { name: 'Threat Intel', id: 'threat-intel' },
    { name: 'History', id: 'history' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.substring(1);
      const match = navItems.find((item) => item.id === hash);
      if (match) {
        setActiveItem(match.id);
      } else if (!window.location.hash) {
        setActiveItem('');
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    // Set URL Hash
    window.location.hash = id;
    setActiveItem(id);

    const element = document.getElementById('demo'); // All tools reside inside the workspace section
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    window.location.hash = '';
    setActiveItem('');
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-panel py-3 shadow-lg border-b border-white/5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={handleLogoClick}
              className="flex items-center gap-2 group"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/30 overflow-hidden">
                <Shield className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div>
                <span className="font-orbitron font-bold text-lg tracking-wider text-white">
                  CyberShield<span className="text-cyan-400">AI</span>
                </span>
                <div className="flex items-center gap-1 -mt-1">
                  <Terminal className="w-2.5 h-2.5 text-blue-400" />
                  <span className="text-[8px] uppercase tracking-widest text-slate-400 font-mono">
                    Explainable.Threat.Sec
                  </span>
                </div>
              </div>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-5">
              {navItems.map((item) => {
                const isActive = activeItem === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleSmoothScroll(e, item.id)}
                    className="relative text-[13px] font-medium tracking-wide transition-colors py-2 px-1 text-slate-300 hover:text-white"
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
              <a
                href="#demo"
                onClick={(e) => handleSmoothScroll(e, 'message-shield')}
                className="hidden xl:inline-flex items-center justify-center px-3.5 py-1.5 text-[11px] font-semibold tracking-wider font-orbitron uppercase text-white rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md hover:shadow-cyan-500/20 transition-all duration-300 active:scale-95 glow-cyan"
              >
                Shield Core
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-900/50 border border-white/5 text-slate-300 hover:text-white"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[64px] left-0 right-0 z-40 bg-slate-950/95 border-b border-white/5 backdrop-blur-lg md:hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = activeItem === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleSmoothScroll(e, item.id)}
                    className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-600/10 border-l-2 border-cyan-400 text-white font-semibold'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
