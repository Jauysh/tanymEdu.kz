'use client';

import React, { useEffect, useRef } from 'react';

const stats = [
  {
    value: '95%',
    label: 'Қабылдану Деңгейі',
    description: 'НЗМ, БИЛ немесе үздік мектептерге орналасқан оқушылар',
    color: 'text-accent',
  },
  {
    value: '10+',
    label: 'Жыл Тәжірибе',
    description: 'Қазақстанда 2013 жылдан бері дәлелденген нәтиже',
    color: 'text-primary',
  },
  {
    value: '500+',
    label: 'Түлек',
    description: 'Елдің үздік мектептерінде оқып жатқан бітірушілер',
    color: 'text-accent',
  },
];

export default function StatsTrustBar() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap?.registerPlugin(ScrollTrigger);

      if (!sectionRef?.current) return;

      const cards = sectionRef?.current?.querySelectorAll('.stat-card');
      gsap?.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef?.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    };
    loadGsap();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-16 bg-primary relative overflow-hidden"
    >
      {/* Subtle texture */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/3 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[80px]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x sm:divide-white/10">
          {stats?.map((stat) => (
            <div
              key={stat?.label}
              className="stat-card text-center sm:px-10 space-y-2"
            >
              <p className={`text-5xl sm:text-6xl font-800 tracking-tight stat-number ${stat?.color}`}>
                {stat?.value}
              </p>
              <p className="text-lg font-700 text-white">
                {stat?.label}
              </p>
              <p className="text-sm text-white/60 leading-relaxed max-w-xs mx-auto">
                {stat?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}