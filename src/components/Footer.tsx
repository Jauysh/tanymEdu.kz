import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + Brand */}
          <div className="flex items-center gap-2.5">
            <AppLogo size={32} />
            <span className="font-extrabold text-lg tracking-tight text-primary">
              Tanym
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-500 text-muted-foreground">
            <Link href="#programs" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Бағдарламалар
            </Link>
            <Link href="#technology" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Ата-Аналар Порталы
            </Link>
            <Link href="#stats" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Нәтижелер
            </Link>
            <Link href="#cta" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Байланыс
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Құпиялылық
            </Link>
          </nav>

          {/* Social + Copyright */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
            >
              <Icon name="GlobeAltIcon" size={16} />
            </a>
            <span className="text-sm text-muted-foreground">
              © 2026 Tanym
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}