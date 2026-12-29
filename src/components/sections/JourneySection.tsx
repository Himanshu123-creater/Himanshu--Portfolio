import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_CONTENT } from '../../data/portfolioData';
import { Container } from '../ui/Container';
import { TimelineCard } from '../ui/TimelineCard';

gsap.registerPlugin(ScrollTrigger);

interface JourneySectionProps {
  prefersReducedMotion: boolean;
}

export function JourneySection({ prefersReducedMotion }: JourneySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Top section divider draw
      gsap.from('[data-journey-divider]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      // Header stagger entrance
      gsap.from('[data-journey-header]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-journey-header-wrap]',
          start: 'top 82%',
          once: true,
        },
      });

      // Central vertical timeline line drawing animation
      gsap.from('[data-timeline-spine]', {
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-timeline-track]',
          start: 'top 78%',
          end: 'bottom 70%',
          scrub: true,
        },
      });

      // Staggered card & node entrance
      const cards = gsap.utils.toArray<HTMLElement>('[data-timeline-card]');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });
      });

      const years = gsap.utils.toArray<HTMLElement>('[data-timeline-year]');
      years.forEach((year) => {
        gsap.from(year, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: year,
            start: 'top 84%',
            once: true,
          },
        });
      });

      const connectors = gsap.utils.toArray<HTMLElement>('[data-timeline-connector]');
      connectors.forEach((connector) => {
        gsap.from(connector, {
          scaleX: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: connector,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="relative overflow-hidden bg-[#08090D] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Background Grid & Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-1/4 h-[520px] w-[520px] rounded-full bg-[#DC143C]/[0.055] blur-[150px]"
      />

      <Container className="relative z-10">
        {/* Section Index & Divider */}
        <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
          <span className="font-mono-tech text-xs font-medium tracking-[0.26em] text-[#DC143C] uppercase">
            {JOURNEY_CONTENT.sectionIndex}
          </span>
          <div
            data-journey-divider
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-[#DC143C]/60 via-white/10 to-transparent"
          />
        </div>

        {/* Section Header */}
        <div
          data-journey-header-wrap
          className="mb-12 flex flex-col justify-between gap-4 lg:mb-16 lg:flex-row lg:items-end lg:gap-6"
        >
          <div className="max-w-2xl">
            <h2
              id="journey-heading"
              data-journey-header
              className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl"
            >
              {JOURNEY_CONTENT.heading}
            </h2>
          </div>

          <p
            data-journey-header
            className="max-w-md text-base leading-relaxed font-light text-[#9CA3AF] sm:text-lg"
          >
            {JOURNEY_CONTENT.subtitle}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div data-timeline-track className="relative">
          {/* Background Static Track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3 w-px bg-white/[0.08] sm:left-4 lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Animated Crimson Spine */}
          <div
            data-timeline-spine
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3 w-[1.5px] bg-gradient-to-b from-[#DC143C] via-[#DC143C]/80 to-transparent shadow-[0_0_12px_rgba(220,20,60,0.45)] sm:left-4 lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Timeline Entries */}
          <div className="flex flex-col gap-8 lg:gap-14">
            {JOURNEY_CONTENT.entries.map((entry, index) => (
              <TimelineCard key={entry.id} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
