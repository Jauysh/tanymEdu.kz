'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const portalFeatures = [
{
  icon: 'ChartBarIcon',
  title: 'Нақты Уақытта Баға Бақылау',
  description: 'Барлық пәндер мен сынақ емтихандары бойынша балаңыздың нәтижелерін нақты уақытта қараңыз.'
},
{
  icon: 'CalendarDaysIcon',
  title: 'Қатысу Бақылауы',
  description: 'Өткізілген сабақтар туралы лезде хабарландырулар және қатысу жиынтықтары.'
},
{
  icon: 'BellAlertIcon',
  title: 'Үлгерім Ескертулері',
  description: 'Апта сайынғы есептер мен маңызды жетістіктер туралы хабарламаларды тікелей телефоныңызға алыңыз.'
},
{
  icon: 'ChatBubbleLeftRightIcon',
  title: 'Оқытушымен Хабарласу',
  description: 'Кері байланыс пен кеңес алу үшін пән оқытушыларымен тікелей байланысыңыз.'
}];


export default function TechnologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      if (rightRef.current) {
        const items = rightRef.current.querySelectorAll('.feature-item');
        gsap.fromTo(
          items,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    };
    loadGsap();
  }, []);

  return (
    <section
      id="technology"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-muted overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Visual / Portal Mockup */}
          <div ref={leftRef} className="relative order-2 lg:order-1">
            {/* Glow */}
            <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl scale-90" />

            <div className="relative rounded-3xl overflow-hidden border border-primary/10 shadow-navy-lg aspect-[4/3]">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1122b02a8-1772366427742.png"
                alt="Parent reviewing student progress on a laptop in a well-lit home office setting"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw" />

              <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 via-primary/10 to-transparent" />

              {/* Floating Portal Preview Card */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-navy-md border border-white/60 max-w-[180px]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon name="UserCircleIcon" size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-700 text-foreground">Асель К.</p>
                    <p className="text-[10px] text-muted-foreground">8 сынып · НЗМ Бағыты</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-500">Математика</span>
                    <span className="font-700 text-primary">87%</span>
                  </div>
                  <div className="h-1.5 bg-primary/10 rounded-full overflow-hidden">
                    <div className="h-full w-[87%] bg-primary rounded-full" />
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-500">Ағылшын тілі</span>
                    <span className="font-700 text-accent">92%</span>
                  </div>
                  <div className="h-1.5 bg-accent/10 rounded-full overflow-hidden">
                    <div className="h-full w-[92%] bg-accent rounded-full" />
                  </div>
                </div>
              </div>

              {/* Bottom notification */}
              <div className="absolute bottom-6 left-6 bg-accent/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-gold-glow flex items-center gap-3">
                <Icon name="BellAlertIcon" size={18} className="text-white flex-shrink-0" />
                <div>
                  <p className="text-xs font-700 text-white">Сынақ Емтихан Нәтижелері</p>
                  <p className="text-[10px] text-white/80">Осы аптада +12 балл</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div ref={rightRef} className="space-y-10 order-1 lg:order-2">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/15 bg-primary/5 text-xs font-700 tracking-widest uppercase text-primary">
                Автоматтандырылған Бақылау Жүйесі
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 tracking-tight text-foreground">
                Хабардар болыңыз.{' '}
                <span className="gradient-gold-text">Әр Қадамда.</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Tanym Ата-Аналар Порталы балаңыздың оқу жолына толық көрінімділік береді —
                қатысу жазбаларынан бастап пән бойынша балл үрдістеріне дейін — барлығы
                бір қауіпсіз бақылау тақтасында.
              </p>
            </div>

            {/* Feature list */}
            <div className="grid sm:grid-cols-2 gap-5">
              {portalFeatures.map((feature) =>
              <div
                key={feature.title}
                className="feature-item flex gap-4 p-5 bg-card rounded-2xl border border-border hover:border-primary/20 hover:shadow-navy-sm transition-all duration-300 group">

                  <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                    <Icon
                    name={feature.icon as 'ChartBarIcon'}
                    size={20}
                    className="text-primary" />

                  </div>
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-sm font-700 text-foreground">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="#cta"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-700 text-sm hover:bg-secondary transition-all duration-300 shadow-navy-md hover:shadow-navy-lg group">

              Ата-Аналар Порталына Кіру
              <Icon
                name="ArrowRightIcon"
                size={16}
                className="group-hover:translate-x-1 transition-transform" />

            </Link>
          </div>
        </div>
      </div>
    </section>);

}