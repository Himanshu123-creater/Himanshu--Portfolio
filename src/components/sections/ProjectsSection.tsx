import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS_CONTENT } from '../../data/portfolioData';
import { Container } from '../ui/Container';
import { ProjectShowcasePanel } from '../ui/ProjectShowcasePanel';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  prefersReducedMotion: boolean;
}

export function ProjectsSection({ prefersReducedMotion }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-projects-divider]', {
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

      gsap.from('[data-projects-header]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-projects-header-wrap]',
          start: 'top 82%',
          once: true,
        },
      });

      const panels = gsap.utils.toArray<HTMLElement>('[data-project-panel]');
      panels.forEach((panel) => {
        gsap.from(panel, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: panel,
            start: 'top 84%',
            once: true,
          },
        });

        const parallaxEl = panel.querySelector('[data-project-parallax]');
        if (parallaxEl) {
          gsap.fromTo(
            parallaxEl,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#08090D] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Background Grid & Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-48 h-[560px] w-[560px] -translate-y-1/2 rounded-full bg-[#DC143C]/[0.06] blur-[150px]"
      />

      <Container className="relative z-10">
        {/* Section Index & Divider */}
        <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
          <span className="font-mono-tech text-xs font-medium tracking-[0.26em] text-[#DC143C] uppercase">
            {PROJECTS_CONTENT.sectionIndex}
          </span>
          <div
            data-projects-divider
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-[#DC143C]/60 via-white/10 to-transparent"
          />
        </div>

        {/* Section Heading */}
        <div
          data-projects-header-wrap
          className="mb-10 flex flex-col justify-between gap-4 lg:mb-14 lg:flex-row lg:items-end lg:gap-6"
        >
          <div className="max-w-2xl">
            <div data-projects-header className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 bg-[#DC143C]"
              />
              <span className="font-mono-tech text-xs tracking-[0.24em] text-[#9CA3AF] uppercase">
                {PROJECTS_CONTENT.eyebrow}
              </span>
            </div>

            <h2
              id="projects-heading"
              data-projects-header
              className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl"
            >
              {PROJECTS_CONTENT.heading}
            </h2>
          </div>

          <p
            data-projects-header
            className="max-w-md text-base leading-relaxed font-light text-[#9CA3AF] sm:text-lg"
          >
            {PROJECTS_CONTENT.description}
          </p>
        </div>

        {/* Featured Project Showcases */}
        <div className="flex flex-col gap-8 lg:gap-10">
          {PROJECTS_CONTENT.projects.map((project, index) => (
            <ProjectShowcasePanel
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
