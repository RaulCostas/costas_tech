import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar({ lang, setLang, t }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const navItems = [
    { id: 'inicio', label: t.nav.home, href: '#inicio' },
    { id: 'soluciones', label: t.nav.solutions, href: '#soluciones' },
    { id: 'portafolio', label: t.nav.portfolio, href: '#portafolio' },
    { id: 'proceso', label: t.nav.process, href: '#proceso' },
    { id: 'contacto', label: t.nav.contact, href: '#contacto' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const sectionIds = ['inicio', 'portafolio', 'soluciones', 'proceso', 'contacto'];
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B192C]/95 backdrop-blur-md border-b border-[#1E3A5F] shadow-lg shadow-black/25'
          : 'bg-[#0B192C]/85 backdrop-blur-sm border-b border-[#1E3A5F]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Vector Brand Logo */}
          <a
            href="#inicio"
            onClick={handleNavClick}
            className="focus:outline-none rounded-lg"
            aria-label="Costas TECH — Software Development"
          >
            <BrandLogo />
          </a>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#00D8FF] bg-[#0F233D]/90'
                      : 'text-[#A8C0D6] hover:text-white hover:bg-[#0F233D]/50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-[#00D8FF] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Language Switcher ES | EN + Cyan CTA + Tablet Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4">
            <div
              role="group"
              aria-label={t.nav.langAria}
              className="inline-flex items-center rounded-lg bg-[#0F233D] border border-[#1E3A5F] p-0.5 sm:p-1 font-mono text-xs"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                aria-pressed={lang === 'es'}
                className={`px-2 sm:px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  lang === 'es'
                    ? 'bg-[#00D8FF] text-[#0B192C] shadow-sm'
                    : 'text-[#A8C0D6] hover:text-white'
                }`}
              >
                ES
              </button>
              <span className="text-[#5A6E82] px-0.5 select-none">|</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 sm:px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#00D8FF] text-[#0B192C] shadow-sm'
                    : 'text-[#A8C0D6] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contacto"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#00D8FF] hover:bg-[#26E0FF] text-[#0B192C] font-bold text-sm transition-all duration-200 shadow-cyan-glow-sm hover:shadow-cyan-glow whitespace-nowrap"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="lg:hidden p-2 rounded-lg bg-[#0F233D] border border-[#1E3A5F] text-white hover:border-[#00D8FF] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B192C] border-b border-[#1E3A5F] px-4 pt-3 pb-6 shadow-2xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#0F233D] text-[#00D8FF] border border-[#1E3A5F]'
                      : 'text-[#A8C0D6] hover:bg-[#0F233D]/60 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#00D8FF]" />}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#1E3A5F]">
            <a
              href="#contacto"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#00D8FF] text-[#0B192C] font-bold text-sm shadow-cyan-glow-sm"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
