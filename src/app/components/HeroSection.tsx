'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 }
        );
      }
      if (textRef.current) {
        const children = textRef.current.querySelectorAll('.hero-anim');
        tl.fromTo(
          children,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 },
          '-=0.4'
        );
      }
      if (imageRef.current) {
        tl.fromTo(
          imageRef.current,
          { opacity: 0, x: 60, scale: 0.96 },
          { opacity: 1, x: 0, scale: 1, duration: 1.3 },
          '-=0.9'
        );
      }
    };

    loadGsap();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-background pt-20">

      {/* Background depth orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-[-5%] w-[400px] h-[400px] bg-accent/8 rounded-full blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-5rem)] py-12 lg:py-0">

          {/* Left: Text Content */}
          <div ref={textRef} className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/15 bg-primary/5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-slow flex-shrink-0" />
              <span className="text-xs font-700 tracking-widest uppercase text-primary">
                Қазақстандағы №1 Емтихан Дайындық Орталығы
              </span>
            </div>

            {/* Headline */}
            <div className="hero-anim space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-800 tracking-tight leading-[1.0] text-foreground text-balance">
                Балаңыздың{' '}
                <span className="gradient-gold-text">Болашағын</span>
                <br />
                НЗМ &amp; БИЛ-де Қамтамасыз Етіңіз
              </h1>
            </div>

            {/* Sub */}
            <p className="hero-anim text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              Tanym 5–11 сынып оқушыларын НЗМ, БИЛ (ҚТЛ) және ҰБТ кіру
              емтихандарына дәлелденген әдістеме, тәжірибелі оқытушылар және
              ата-аналарға арналған бақылау порталы арқылы дайындайды.
            </p>

            {/* CTA Buttons */}
            <div className="hero-anim flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#cta"
                className="px-8 py-4 rounded-full bg-accent text-accent-foreground font-700 text-base hover:bg-amber-400 transition-all duration-300 shadow-gold-glow hover:shadow-none flex items-center justify-center gap-2 group">

                Тегін сабаққа жазылу
                <Icon
                  name="ArrowRightIcon"
                  size={18}
                  className="group-hover:translate-x-1 transition-transform" />

              </Link>
              <Link
                href="#programs"
                className="px-8 py-4 rounded-full border-2 border-primary/20 bg-white text-primary font-700 text-base hover:border-primary hover:bg-primary/5 transition-all duration-300 flex items-center justify-center gap-2">

                Бағдарламаларды қарау
              </Link>
            </div>

            {/* Trust mini-row */}
            <div className="hero-anim flex flex-wrap items-center gap-x-6 gap-y-3 justify-center lg:justify-start pt-2">
              {[
              { icon: 'CheckBadgeIcon', text: '95% Қабылдану Деңгейі' },
              { icon: 'UserGroupIcon', text: '500+ Түлек' },
              { icon: 'StarIcon', text: '10+ Жыл Тәжірибе' }].
              map((item) =>
              <div key={item.text} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Icon name={item.icon as 'CheckBadgeIcon'} size={16} className="text-accent flex-shrink-0" />
                  <span className="font-500">{item.text}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Image */}
          <div ref={imageRef} className="relative group">
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl scale-95 group-hover:scale-100 transition-transform duration-700" />

            <div className="relative rounded-3xl overflow-hidden border border-primary/10 shadow-navy-lg aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1dce37fbd-1776193557362.png"
                alt="Students studying in a bright, modern classroom environment with focused expressions"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw" />

              {/* Scrim for overlay cards */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent" />

              {/* Floating stat card */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div className="bg-white/90 backdrop-blur-md px-5 py-4 rounded-2xl border border-white/60 shadow-navy-md">
                  <p className="text-2xl font-800 text-primary">95%</p>
                  <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider">Қабылдану Деңгейі</p>
                </div>
                <div className="bg-accent/95 backdrop-blur-md px-5 py-4 rounded-2xl shadow-gold-glow">
                  <p className="text-2xl font-800 text-white">500+</p>
                  <p className="text-xs font-600 text-white/80 uppercase tracking-wider">Түлек</p>
                </div>
              </div>
            </div>

            {/* Floating rotating decoration */}
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border-2 border-dashed border-accent/30 animate-spin-slow hidden lg:block" />
          </div>
        </div>
      </div>
    </section>);

}