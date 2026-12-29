import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, GraduationCap, Sparkles, User } from 'lucide-react';
import { ABOUT_CONTENT, BRAND_MONOGRAM } from '../../data/portfolioData';
import { Container } from '../ui/Container';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  prefersReducedMotion: boolean;
}

export function AboutSection({ prefersReducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Top divider crimson accent draw
      gsap.from('[data-about-divider]', {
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

      // Portrait curtain reveal + subtle scale settle
      gsap.from('[data-about-image-reveal]', {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '[data-about-image-wrap]',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-about-image-inner]', {
        scale: 1.12,
        duration: 1.35,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-about-image-wrap]',
          start: 'top 82%',
          once: true,
        },
      });

      // Subtle scroll parallax on portrait frame
      gsap.fromTo(
        '[data-about-parallax]',
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-about-image-wrap]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Editorial text stagger reveal
      gsap.from('[data-about-stagger]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        immediateRender: false,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-about-content]',
          start: 'top 92%',
          once: true,
        },
      });

      // Interests cards stagger
      gsap.from('[data-about-interest]', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        immediateRender: false,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-about-interests-grid]',
          start: 'top 95%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#08090D] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Background Grid & Ambient Crimson Accent */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 h-[520px] w-[520px] rounded-full bg-[#DC143C]/[0.07] blur-[130px]"
      />

      <Container className="relative z-10">
        {/* Section Header Bar */}
        <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
          <span className="font-mono-tech text-xs font-medium tracking-[0.26em] text-[#DC143C] uppercase">
            {ABOUT_CONTENT.sectionIndex}
          </span>
          <div
            data-about-divider
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-[#DC143C]/60 via-white/10 to-transparent"
          />
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Portrait Frame with Parallax */}
          <div
            data-about-image-wrap
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none"
          >
            {/* Offset Architectural Frame Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-2xl border border-[#DC143C]/30 transition-transform duration-500 sm:-right-4 sm:-bottom-4"
            />

            {/* Corner Accents */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 z-20 h-5 w-5 border-t-2 border-l-2 border-[#DC143C]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-5 w-5 border-r-2 border-b-2 border-[#DC143C]"
            />

            {/* Image Container */}
            <div
              data-about-image-reveal
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0E1017] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            >
              <div
                data-about-parallax
                className="h-[112%] w-full -translate-y-[6%]"
              >
                {!imageError ? (
                  <img
                    data-about-image-inner
                    src={ABOUT_CONTENT.portraitSrc}
                    alt={ABOUT_CONTENT.portraitAlt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-[50%_22%] brightness-[0.98] contrast-[1.02] transition-transform duration-700"
                  />
                ) : (
                  <div
                    data-about-image-inner
                    className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#12141E] to-[#08090D] p-8 text-center"
                  >
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#DC143C]/40 bg-[#DC143C]/10 font-display text-2xl font-bold tracking-wider text-white">
                      {BRAND_MONOGRAM}
                    </div>
                    <p className="font-mono-tech text-xs tracking-[0.2em] text-[#9CA3AF] uppercase">
                      {ABOUT_CONTENT.name}
                    </p>
                    <p className="mt-2 max-w-[22ch] text-xs text-[#6B7280]">
                      Place portrait at <code className="text-[#9CA3AF]">public/images/himanshu-portrait.jpg</code>
                    </p>
                  </div>
                )}
              </div>

              {/* Subtle Editorial Vignette & Rim Blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/80 via-transparent to-[#08090D]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
              />

              {/* Subtle Bottom Caption */}
              <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#08090D]/75 px-4 py-2.5 backdrop-blur-md">
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F4F4F6] uppercase">
                  {ABOUT_CONTENT.name}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC143C] shadow-[0_0_8px_#DC143C]" />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Interests */}
          <div data-about-content className="lg:col-span-7 lg:pl-6">
            {/* Eyebrow */}
            <div data-about-stagger className="mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 bg-[#DC143C]"
              />
              <span className="font-mono-tech text-xs tracking-[0.24em] text-[#9CA3AF] uppercase">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </div>

            {/* Editorial Heading */}
            <h2
              id="about-heading"
              data-about-stagger
              className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            {/* Identity & Education Metadata */}
            <div
              data-about-stagger
              className="mt-8 grid grid-cols-1 gap-3 border-y border-white/[0.08] py-5 sm:grid-cols-3 sm:gap-4"
            >
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-[#DC143C]" aria-hidden="true" />
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
                    Name
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F4F6]">
                    {ABOUT_CONTENT.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#DC143C]" aria-hidden="true" />
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
                    Role
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F4F6]">
                    {ABOUT_CONTENT.role}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#DC143C]" aria-hidden="true" />
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
                    Education
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F4F6]">
                    {ABOUT_CONTENT.education}
                  </p>
                </div>
              </div>
            </div>

            {/* Introduction */}
            <p
              data-about-stagger
              className="mt-8 text-lg leading-relaxed font-light text-[#D1D5DB] sm:text-xl"
            >
              {ABOUT_CONTENT.introduction}
            </p>

            {/* Core Interests */}
            <div className="mt-10">
              <div data-about-stagger className="mb-4 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#DC143C]" aria-hidden="true" />
                <h3 className="font-mono-tech text-xs tracking-[0.22em] text-[#9CA3AF] uppercase">
                  {ABOUT_CONTENT.interestsLabel}
                </h3>
              </div>

              <div
                data-about-interests-grid
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {ABOUT_CONTENT.interests.map((interest) => (
                  <div
                    key={interest.label}
                    data-about-interest
                    className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:border-[#DC143C]/50 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-[#DC143C]/80 transition-colors duration-300 group-hover:text-[#DC143C]">
                        {interest.code}
                      </span>
                      <span className="text-sm font-medium tracking-wide text-[#E5E7EB] transition-colors duration-300 group-hover:text-white">
                        {interest.label}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#DC143C] group-hover:shadow-[0_0_8px_#DC143C]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
