'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const programs = [
  {
    id: 'nis',
    badge: '5–9 сынып',
    title: 'НЗМ Дайындығы',
    subtitle: 'Назарбаев Зияткерлік Мектептері',
    description:
      'Математика, қазақ/орыс тілі және ағылшын тілін қамтитын НЗМ кіру емтихандарына жан-жақты дайындық. 8–10 оқушыдан тұратын шағын топтар жеке назар аударуды және жылдам ілгерілеуді қамтамасыз етеді.',
    features: [
      'Әр 2 аптада бір сынақ емтихан',
      'Пән бойынша мамандандырылған оқытушылар',
      'Ата-аналар порталында үлгерімді бақылау',
    ],
    icon: 'AcademicCapIcon',
    accentColor: 'bg-primary',
    borderColor: 'border-primary/20',
    badgeColor: 'bg-primary/10 text-primary',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    id: 'bil',
    badge: '5–9 сынып',
    title: 'БИЛ (ҚТЛ) Дайындығы',
    subtitle: 'Білім-Инновация Лицейлері',
    description:
      'БИЛ және ҚТЛ бәсекелі кіру тесттеріне мақсатты дайындық. Біздің құрылымдық оқу бағдарламасы нақты емтихан форматын қайталайды, логика, жаратылыстану және тіл модульдерін қарқынды жаттықтырады.',
    features: [
      'Нақты емтихан симуляциялары',
      'Логикалық және аналитикалық дайындық',
      'Екі тілде оқыту мүмкіндігі',
    ],
    icon: 'BookOpenIcon',
    accentColor: 'bg-accent',
    borderColor: 'border-accent/20',
    badgeColor: 'bg-accent/10 text-amber-700',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    featured: true,
  },
  {
    id: 'unt',
    badge: '10–11 сынып',
    title: 'ҰБТ Дайындығы',
    subtitle: 'Ұлттық Бірыңғай Тестілеу',
    description:
      '10 және 11 сынып оқушылары үшін толық циклді ҰБТ дайындығы. Барлық бес негізгі пәнді уақытпен шектелген тәжірибелік тесттер, балл талдауы және әр оқушыға бейімделген оқу жоспарлары арқылы қамтимыз.',
    features: [
      'ҰБТ-ның барлық 5 пәні қамтылған',
      'Балл олқылықтарын талдау',
      'Жоғары оқу орнына түсу бойынша кеңес',
    ],
    icon: 'TrophyIcon',
    accentColor: 'bg-secondary',
    borderColor: 'border-secondary/20',
    badgeColor: 'bg-secondary/10 text-secondary',
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
  },
];

export default function ProgramsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (!sectionRef.current) return;

      const header = sectionRef.current.querySelector('.section-header');
      const cards = sectionRef.current.querySelectorAll('.program-card');

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    };
    loadGsap();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="section-header text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/15 bg-primary/5 text-xs font-700 tracking-widest uppercase text-primary">
            Біздің Бағдарламалар
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 tracking-tight text-foreground">
            Әр Емтиханға{' '}
            <span className="gradient-gold-text">Арнайы Дайындық</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Қазақстанның ең бәсекелі мектеп кіру емтихандарына арналған үш
            мамандандырылған бағыт. Әр бағдарлама балаңыздың қабылдану мүмкіндігін
            барынша арттыруға бағытталған.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program) => (
            <div
              key={program.id}
              className={`program-card program-card-hover relative bg-card rounded-3xl border-2 ${program.borderColor} p-7 lg:p-8 flex flex-col gap-6 ${
                program.featured
                  ? 'ring-2 ring-accent/40 shadow-gold-glow'
                  : 'shadow-navy-sm'
              }`}
            >
              {program.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-700 uppercase tracking-wider shadow-gold-glow">
                    Ең Танымал
                  </span>
                </div>
              )}

              {/* Icon + Badge */}
              <div className="flex items-start justify-between">
                <div className={`w-12 h-12 rounded-2xl ${program.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Icon
                    name={program.icon as 'AcademicCapIcon'}
                    size={24}
                    className={program.iconColor}
                  />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-700 ${program.badgeColor}`}>
                  {program.badge}
                </span>
              </div>

              {/* Content */}
              <div className="space-y-2 flex-1">
                <h3 className="text-xl font-800 text-foreground tracking-tight">
                  {program.title}
                </h3>
                <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider">
                  {program.subtitle}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                  {program.description}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-2.5">
                {program.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Icon
                      name="CheckCircleIcon"
                      size={16}
                      variant="solid"
                      className="text-accent flex-shrink-0 mt-0.5"
                    />
                    <span className="font-500">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="#cta"
                className={`mt-auto flex items-center gap-2 text-sm font-700 ${
                  program.featured ? 'text-accent' : 'text-primary'
                } hover:gap-3 transition-all duration-200 group`}
              >
                Толығырақ
                <Icon
                  name="ArrowRightIcon"
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}