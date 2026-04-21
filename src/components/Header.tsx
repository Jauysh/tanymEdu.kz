'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const navLinks = [
  { label: 'Бағдарламалар', href: '#programs' },
  { label: 'Нәтижелер', href: '#stats' },
  { label: 'Портал', href: '#technology' },
  { label: 'Байланыс', href: '#cta' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'nav-glass-scrolled py-3' : 'nav-glass py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <AppLogo
              size={36}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
            <span className="font-extrabold text-xl tracking-tight text-primary hidden sm:block">
              Tanym
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className="text-sm font-600 text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {link?.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="#cta"
              className="px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-700 text-sm hover:bg-amber-400 transition-all duration-300 shadow-gold-glow hover:shadow-none"
            >
              Тегін сабаққа жазылу
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-xl hover:bg-muted transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Мәзірді жабу' : 'Мәзірді ашу'}
          >
            <Icon
              name={menuOpen ? 'XMarkIcon' : 'Bars3Icon'}
              size={24}
              className="text-primary"
            />
          </button>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-white/95 backdrop-blur-lg flex flex-col pt-24 px-6 pb-8"
          onClick={handleNavClick}
        >
          <nav className="flex flex-col gap-2">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                onClick={handleNavClick}
                className="text-2xl font-700 text-foreground hover:text-primary transition-colors py-3 border-b border-border"
              >
                {link?.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8">
            <Link
              href="#cta"
              onClick={handleNavClick}
              className="w-full block text-center px-6 py-4 rounded-2xl bg-primary text-primary-foreground font-700 text-base hover:bg-secondary transition-all duration-300"
            >
              Тегін сабаққа жазылу
            </Link>
          </div>
        </div>
      )}
    </>
  );
}