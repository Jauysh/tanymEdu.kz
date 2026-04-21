'use client';

import React, { useEffect, useRef } from 'react';

import Icon from '@/components/ui/AppIcon';

export default function BottomCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (!sectionRef.current) return;

      const content = sectionRef.current.querySelectorAll('.cta-anim');
      gsap.fromTo(
        content,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    };
    loadGsap();
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Navy gradient background */}
      <div className="absolute inset-0 gradient-navy" />

      {/* Depth orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-[-10%] w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[140px]" />
      </div>

      {/* Rotating dashed ring decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-dashed border-white/5 animate-spin-slow hidden lg:block pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="cta-anim inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/8 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-slow flex-shrink-0" />
          <span className="text-xs font-700 tracking-widest uppercase text-white/80">
            Tanym Экожүйесіне Қосылыңыз
          </span>
        </div>

        {/* Headline */}
        <h2 className="cta-anim text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-800 tracking-tight leading-[1.0] text-white mb-6">
          Балаңыздың Үздік Мектепке{' '}
          <br className="hidden sm:block" />
          <span className="gradient-gold-text">Жолы Осында Басталады.</span>
        </h2>

        <p className="cta-anim text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed mb-10">
          Бүгін тіркеліңіз және тегін диагностикалық тест алыңыз — біз балаңыздың
          нақты білім олқылықтарын анықтап, 48 сағат ішінде жеке дайындық жол картасын
          жасаймыз.
        </p>

        {/* Form */}
        <div className="cta-anim max-w-xl mx-auto">
          <div className="bg-white/8 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-700 uppercase tracking-wider text-white/60">
                  Ата-Ананың Аты-Жөні
                </label>
                <input
                  type="text"
                  placeholder="мыс. Нұргүл Бекова"
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60 transition-colors text-sm font-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-700 uppercase tracking-wider text-white/60">
                  Телефон Нөмірі
                </label>
                <input
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60 transition-colors text-sm font-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-700 uppercase tracking-wider text-white/60">
                Мақсатты Бағдарлама
              </label>
              <select
                className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/60 transition-colors text-sm font-500 appearance-none"
              >
                <option value="" className="text-foreground bg-card">Бағдарламаны таңдаңыз...</option>
                <option value="nis" className="text-foreground bg-card">НЗМ Дайындығы (5–9 сынып)</option>
                <option value="bil" className="text-foreground bg-card">БИЛ (ҚТЛ) Дайындығы (5–9 сынып)</option>
                <option value="unt" className="text-foreground bg-card">ҰБТ Дайындығы (10–11 сынып)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-accent text-accent-foreground font-700 text-base hover:bg-amber-400 transition-all duration-300 shadow-gold-glow hover:shadow-none flex items-center justify-center gap-2.5 group"
            >
              Тіркелу — Тегін Сабақ
              <Icon
                name="ArrowRightIcon"
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <p className="text-center text-xs text-white/40 font-500">
              Міндеттеме талап етілмейді. Біз сізбен 24 сағат ішінде байланысамыз.
            </p>
          </div>
        </div>

        {/* Trust row */}
        <div className="cta-anim flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10">
          {[
            { icon: 'ShieldCheckIcon', text: 'Қауіпсіз және Құпия' },
            { icon: 'ClockIcon', text: '24 сағатта Жауап' },
            { icon: 'GiftIcon', text: 'Тегін Диагностикалық Тест' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm text-white/50 font-500">
              <Icon name={item.icon as 'ShieldCheckIcon'} size={16} className="text-accent/70" />
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}