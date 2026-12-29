import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_CONTENT } from '../../data/portfolioData';
import { Container } from '../ui/Container';
import { SkillCategoryCard } from '../ui/SkillCategoryCard';

gsap.registerPlugin(ScrollTrigger);

interface SkillsSectionProps {
  prefersReducedMotion: boolean;
}

export function SkillsSection({ prefersReducedMotion }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-skills-divider]', {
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

      gsap.from('[data-skills-header]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-skills-header-wrap]',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-skill-card]', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-skills-grid]',
          start: 'top 82%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#08090D] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Background Grid & Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-1/4 h-[480px] w-[480px] translate-x-1/3 rounded-full bg-[#DC143C]/[0.06] blur-[140px]"
      />

      <Container className="relative z-10">
        {/* Section Index & Divider */}
        <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
          <span className="font-mono-tech text-xs font-medium tracking-[0.26em] text-[#DC143C] uppercase">
            {SKILLS_CONTENT.sectionIndex}
          </span>
          <div
            data-skills-divider
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-[#DC143C]/60 via-white/10 to-transparent"
          />
        </div>

        {/* Section Heading */}
        <div
          data-skills-header-wrap
          className="mb-10 flex flex-col justify-between gap-4 lg:mb-12 lg:flex-row lg:items-end lg:gap-6"
        >
          <div className="max-w-2xl">
            <div data-skills-header className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 bg-[#DC143C]"
              />
              <span className="font-mono-tech text-xs tracking-[0.24em] text-[#9CA3AF] uppercase">
                {SKILLS_CONTENT.eyebrow}
              </span>
            </div>

            <h2
              id="skills-heading"
              data-skills-header
              className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl"
            >
              {SKILLS_CONTENT.heading}
            </h2>
          </div>

          <p
            data-skills-header
            className="max-w-md text-base leading-relaxed font-light text-[#9CA3AF] sm:text-lg"
          >
            {SKILLS_CONTENT.description}
          </p>
        </div>

        {/* Consistent Flashcard Grid */}
        <div
          data-skills-grid
          className="grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {SKILLS_CONTENT.categories.map((category) => (
            <SkillCategoryCard
              key={category.id}
              category={category}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
