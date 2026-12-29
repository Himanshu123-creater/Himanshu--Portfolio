import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, Code2, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_CONTENT } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { MilestoneCard } from '../ui/MilestoneCard';

gsap.registerPlugin(ScrollTrigger);

interface AchievementsSectionProps {
  prefersReducedMotion: boolean;
}

export function AchievementsSection({
  prefersReducedMotion,
}: AchievementsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { featured, milestones } = ACHIEVEMENTS_CONTENT;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Top section divider draw
      gsap.from('[data-achievements-divider]', {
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

      // Header reveal
      gsap.from('[data-achievements-header]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-achievements-header-wrap]',
          start: 'top 82%',
          once: true,
        },
      });

      // Subtle glow reveal on featured award
      gsap.from('[data-award-glow]', {
        opacity: 0,
        scale: 0.88,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-award-showcase]',
          start: 'top 82%',
          once: true,
        },
      });

      // Award text stagger
      gsap.from('[data-award-stagger]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        immediateRender: false,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-award-showcase]',
          start: 'top 92%',
          once: true,
        },
      });

      // Trophy entrance animation
      gsap.from('[data-award-trophy]', {
        y: 26,
        scale: 0.9,
        opacity: 0,
        duration: 0.95,
        immediateRender: false,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '[data-award-showcase]',
          start: 'top 92%',
          once: true,
        },
      });

      // Secondary project milestone cards stagger
      gsap.from('[data-milestone-card]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        immediateRender: false,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-milestones-grid]',
          start: 'top 95%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden bg-[#08090D] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-35"
      />

      <Container className="relative z-10">
        {/* Section Index & Divider */}
        <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
          <span className="font-mono-tech text-xs font-medium tracking-[0.26em] text-[#DC143C] uppercase">
            {ACHIEVEMENTS_CONTENT.sectionIndex}
          </span>
          <div
            data-achievements-divider
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-[#DC143C]/60 via-white/10 to-transparent"
          />
        </div>

        {/* Section Header */}
        <div
          data-achievements-header-wrap
          className="mb-10 flex flex-col justify-between gap-4 lg:mb-14 lg:flex-row lg:items-end lg:gap-6"
        >
          <div className="max-w-2xl">
            <h2
              id="achievements-heading"
              data-achievements-header
              className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl"
            >
              {ACHIEVEMENTS_CONTENT.heading}
            </h2>
          </div>

          <p
            data-achievements-header
            className="max-w-md text-base leading-relaxed font-light text-[#9CA3AF] sm:text-lg"
          >
            {ACHIEVEMENTS_CONTENT.subtitle}
          </p>
        </div>

        {/* Featured Achievement — Hero Showcase */}
        <article
          data-award-showcase
          className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#12131B] via-[#0B0D14] to-[#08090D] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:p-10 lg:p-12"
        >
          {/* Top Metallic Gold & Crimson Hairline */}
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 left-0 h-[1.5px] bg-gradient-to-r from-[#DC143C] via-[#D4AF37]/80 to-transparent"
          />

          {/* Subtle Ambient Glow */}
          <div
            data-award-glow
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#D4AF37]/[0.08] blur-[120px]"
          />
          <div
            data-award-glow
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#DC143C]/[0.09] blur-[120px]"
          />

          {/* Top Metadata Bar */}
          <div
            data-award-stagger
            className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 font-mono-tech text-[11px] font-medium tracking-[0.22em] text-[#E6C767] uppercase">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              {featured.code}
            </span>

            <span className="font-mono-tech text-xs tracking-[0.22em] text-[#9CA3AF] uppercase">
              PROJECT //{' '}
              <span className="font-semibold text-white">{featured.project}</span>
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Award & Event Typography */}
            <div className="lg:col-span-7">
              <p
                data-award-stagger
                className="font-mono-tech text-xs font-medium tracking-[0.24em] text-[#DC143C] uppercase sm:text-sm"
              >
                {featured.event}
              </p>

              <h3
                data-award-stagger
                className="mt-3 break-words font-display text-[clamp(1.65rem,4.4vw,3.35rem)] leading-[1.04] font-extrabold tracking-tight text-white uppercase"
              >
                {featured.award}
                <span className="text-[#D4AF37]">.</span>
              </h3>

              <p
                data-award-stagger
                className="mt-5 max-w-xl text-base leading-relaxed font-light text-[#D1D5DB] sm:text-lg"
              >
                {featured.description}
              </p>

              {/* Action Buttons */}
              <div
                data-award-stagger
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Button
                  variant="primary"
                  href={featured.liveDemoUrl}
                  external
                  ariaLabel="Open PromptShield live project"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Live Project
                </Button>

                <Button
                  variant="secondary"
                  href={featured.githubUrl}
                  external
                  ariaLabel="View PromptShield on GitHub"
                  icon={<Code2 className="h-4 w-4" />}
                >
                  GitHub
                </Button>
              </div>
            </div>

            {/* Right Column: Trophy Illustration & PromptShield Preview */}
            <div data-award-trophy className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#08090D]/90 p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-40"
                />

                {/* Trophy Emblem */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-[#D4AF37]/30"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-2.5 rounded-full border border-[#DC143C]/35"
                    />
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#D4AF37]/20 to-[#DC143C]/10 text-[#E6C767] shadow-[0_0_32px_rgba(212,175,55,0.22)]">
                      <Trophy className="h-8 w-8" aria-hidden="true" />
                    </div>
                  </div>

                  {/* PromptShield Mini Preview */}
                  <div className="mt-6 w-full rounded-xl border border-white/[0.08] bg-[#0E1017]/90 p-4 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] text-[#D4AF37] uppercase">
                        <ShieldCheck className="h-4 w-4 text-[#DC143C]" aria-hidden="true" />
                        {featured.project}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6B7280] uppercase">
                        AI // SECURITY
                      </span>
                    </div>
                    <p className="mt-2 font-display text-sm font-bold tracking-wide text-white uppercase">
                      {featured.event}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Section: Building & Learning */}
        <div className="mt-14 sm:mt-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 bg-[#DC143C]"
              />
              <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase sm:text-2xl">
                {ACHIEVEMENTS_CONTENT.milestonesHeading}
              </h3>
            </div>

            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#6B7280] uppercase">
              PROJECT MILESTONES
            </span>
          </div>

          <div
            data-milestones-grid
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {milestones.map((milestone) => (
              <MilestoneCard key={milestone.id} milestone={milestone} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
