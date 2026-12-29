import { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, User } from 'lucide-react';
import { HERO_CONTENT } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

interface HeroSectionProps {
  onNavigate: (href: string) => void;
  prefersReducedMotion: boolean;
}

export function HeroSection({ onNavigate, prefersReducedMotion }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('[data-hero-subtitle]', {
        y: 20,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          '[data-hero-name-word]',
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.95,
            stagger: 0.14,
          },
          '-=0.45'
        )
        .from(
          '[data-hero-headline]',
          {
            y: 24,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.55'
        )
        .from(
          '[data-hero-actions]',
          {
            y: 20,
            opacity: 0,
            duration: 0.75,
          },
          '-=0.55'
        )
        .from(
          '[data-hero-portrait]',
          {
            y: 28,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.65'
        )
        .from(
          '[data-hero-scroll]',
          {
            y: 14,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.45'
        );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#08090D] pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Architectural Grid & Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="crimson-ambient-glow pointer-events-none absolute top-[62%] left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 sm:h-[480px] sm:w-[480px] lg:top-1/2 lg:left-[77%] lg:h-[600px] lg:w-[600px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08090D]/50 via-transparent to-[#08090D]"
      />

      {/* Three.js 3D Metallic Sphere + Floating Particles */}
      <Suspense fallback={null}>
        <HeroCanvas prefersReducedMotion={prefersReducedMotion} />
      </Suspense>

      {/* Foreground Content */}
      <Container className="relative z-10 my-auto py-4 sm:py-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="w-full min-w-0 lg:col-span-8">
            {/* Subtitle */}
            <div
              data-hero-subtitle
              className="mb-4 flex items-center gap-3.5 sm:mb-6"
            >
              <span
                aria-hidden="true"
                className="h-[1.5px] w-8 bg-[#DC143C] shadow-[0_0_10px_#DC143C]"
              />
              <p className="font-mono-tech text-xs font-medium tracking-[0.26em] text-[#9CA3AF] uppercase sm:text-sm">
                {HERO_CONTENT.subtitle}
              </p>
            </div>

            {/* Large Animated Typography */}
            <h1 className="font-display w-full text-[clamp(1.75rem,3.4vw,3.35rem)] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#F4F4F6] uppercase">
              <span className="block overflow-hidden py-1.5">
                <span
                  data-hero-name-word
                  className="inline-block max-w-full break-words text-white lg:whitespace-nowrap"
                >
                  {HERO_CONTENT.name}
                  <span
                    aria-hidden="true"
                    className="ml-2 inline-block h-2.5 w-2.5 rounded-full bg-[#DC143C] align-baseline shadow-[0_0_14px_#DC143C] sm:h-3 sm:w-3"
                  />
                </span>
              </span>
            </h1>

            {/* Main Headline */}
            <p
              data-hero-headline
              className="mt-4 max-w-xl text-base font-light tracking-[0.14em] text-[#D1D5DB] uppercase sm:mt-6 sm:text-xl md:text-2xl"
            >
              BUILDING IDEAS INTO{' '}
              <span className="font-semibold text-white">
                REALITY
                <span className="text-[#DC143C]">.</span>
              </span>
            </p>

            {/* Action Buttons */}
            <div
              data-hero-actions
              className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9 sm:gap-4"
            >
              {HERO_CONTENT.actions.map((action) => (
                <Button
                  key={action.label}
                  variant={action.variant}
                  href={action.href}
                  onClick={() => onNavigate(action.href)}
                  icon={
                    action.variant === 'primary' ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <User className="h-4 w-4" />
                    )
                  }
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Right Column: Formal Portrait with Subtle Crimson Rim Lighting */}
          <div
            data-hero-portrait
            className="relative mx-auto w-full min-w-0 max-w-[260px] sm:max-w-[320px] lg:col-span-4 lg:max-w-[350px]"
          >
            {/* Subtle Crimson Rim Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#DC143C]/15 blur-2xl"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#08090D] shadow-[0_24px_70px_rgba(0,0,0,0.75)] ring-1 ring-[#DC143C]/20">
              <img
                src={HERO_CONTENT.portraitSrc}
                alt={HERO_CONTENT.portraitAlt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top contrast-[1.02]"
              />

              {/* Dark Gradient Edge Blending */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/15 to-[#08090D]/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090D]/40 via-transparent to-[#08090D]/30"
              />
            </div>
          </div>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <div
        data-hero-scroll
        className="relative z-10 mt-8 flex justify-center sm:mt-0"
      >
        <Container className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('#about')}
            className="group inline-flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC143C] rounded-md cursor-pointer"
          >
            <span className="relative flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1.5 transition-colors duration-300 group-hover:border-[#DC143C]/70">
              <span
                aria-hidden="true"
                className={`h-2 w-1 rounded-full bg-[#DC143C] ${
                  prefersReducedMotion ? '' : 'animate-bounce'
                }`}
              />
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.24em] text-[#9CA3AF] uppercase transition-colors duration-300 group-hover:text-white">
              {HERO_CONTENT.scrollLabel}
            </span>
            <ArrowDown className="h-3.5 w-3.5 text-[#DC143C] transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>

          <span className="hidden font-mono-tech text-[11px] tracking-[0.22em] text-[#6B7280] uppercase sm:inline-block">
            01 // HERO
          </span>
        </Container>
      </div>
    </section>
  );
}
