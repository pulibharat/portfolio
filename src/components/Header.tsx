'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const trackedSections = ['projects', 'about', 'skills', 'experience', 'contact'];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const sections = trackedSections
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (activeEntry) setActiveSection(activeEntry.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const navLinks = [
    { label: 'Work', href: '/#projects' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Memories', href: '/memories' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? 'py-4' : 'py-10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <nav className="relative flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3">
             <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center font-display font-black text-2xl group-hover:bg-black group-hover:text-white group-hover:scale-110 transition-all duration-500">
                P
             </div>
             <span className="font-display font-bold text-xl tracking-tighter hidden sm:block">PULI BHARAT</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-0.5 rounded-full border border-white/70 bg-white/45 p-1 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-2xl">
            {navLinks.map((link) => {
              const isMemories = link.label === 'Memories';
              const sectionId = link.href.startsWith('/#') ? link.href.slice(2) : null;
              const isActive = isMemories
                ? pathname === '/memories'
                : pathname === '/' && sectionId === activeSection;

              if (isMemories) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] transition-all ${
                      isActive
                        ? 'bg-black/5 font-black text-black'
                        : 'font-bold text-secondary hover:bg-black/5 hover:text-black'
                    }`}
                  >
                    <span className="relative z-10 font-black tracking-[0.22em]">{link.label}</span>
                    {isActive && (
                      <span aria-hidden="true" className="absolute bottom-1.5 left-4 right-4 h-px rounded-full bg-black/50" />
                    )}
                  </Link>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] transition-all ${
                    isActive
                      ? 'bg-black/5 font-black text-black'
                      : 'font-bold text-secondary hover:bg-black/5 hover:text-black'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span aria-hidden="true" className="absolute bottom-1.5 left-4 right-4 h-px rounded-full bg-black/50" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
             <Link 
              href="/#contact" 
              className="px-8 py-3 bg-black text-white rounded-[1.5rem] text-[10px] font-bold uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Collaborate
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 glass rounded-2xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              <motion.span 
                animate={isMenuOpen ? { rotate: 45, y: 4, scaleX: 1.2 } : { rotate: 0, y: 0, scaleX: 1 }}
                className="w-5 h-0.5 bg-black origin-center" 
              />
              <motion.span 
                animate={isMenuOpen ? { rotate: -45, y: -4, scaleX: 1.2 } : { rotate: 0, y: 0, scaleX: 1 }}
                className="w-5 h-0.5 bg-black origin-center" 
              />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[-1] glass-dark flex flex-col items-center justify-center p-12"
          >
            <div className="space-y-8 text-center">
              {navLinks.map((link, i) => {
                const isMemories = link.label === 'Memories';
                const isActive = isMemories && pathname === '/memories';
                const sectionId = link.href.startsWith('/#') ? link.href.slice(2) : null;
                const isActiveSection = !isMemories && pathname === '/' && sectionId === activeSection;
                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {isMemories ? (
                      <div className="inline-block relative">
                        <Link
                          href={link.href}
                          aria-current={isActive ? 'page' : undefined}
                          className={`inline-flex items-center text-4xl font-display font-black tracking-tight transition-colors ${
                            isActive ? 'text-black' : 'text-secondary hover:text-black'
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <span>{link.label}</span>
                        </Link>
                        {isActive && <div className="mx-auto mt-2 h-px w-3/4 rounded-full bg-black/50" />}
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        aria-current={isActiveSection ? 'location' : undefined}
                        className={`block text-4xl font-display font-black tracking-tight transition-colors ${
                          isActiveSection ? 'text-black' : 'hover:text-accent'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.label}
                        {isActiveSection && <span className="mx-auto mt-2 block h-px w-12 rounded-full bg-black/50" />}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
