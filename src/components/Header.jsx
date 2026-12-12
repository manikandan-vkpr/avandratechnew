import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Button from './Button';
import { scrollToSection } from '../utils/scrollToSection';
import company from '../data/company.json';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact Us' },
];

export default function Header({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsMobileOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileOpen
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80'
          : 'bg-white/75 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BFF] rounded-lg py-1"
            aria-label={`${company.name} — Back to top`}
          >
            <img
              src="/images/logo/avandra-logo.png"
              alt={company.name}
              className="h-9 sm:h-11 w-auto object-contain"
              width="200"
              height="45"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0A9BFF]'
                      : 'text-[#0A2540] hover:text-[#0A9BFF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-[#0A9BFF]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
            <div className="ml-3">
              <Button
                size="sm"
                onClick={() => handleNavClick('contact')}
                className="px-4.5 py-2.5 text-sm"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-[#0A2540] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BFF] transition-colors"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-white border-t border-slate-100 ${
          isMobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`block px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#F5F8FC] text-[#0A9BFF]'
                    : 'text-[#0A2540] hover:bg-[#F5F8FC] hover:text-[#0A9BFF]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 pb-1">
            <Button
              className="w-full"
              size="md"
              onClick={() => handleNavClick('contact')}
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
