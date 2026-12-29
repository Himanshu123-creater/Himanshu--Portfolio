import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Download,
  Mail,
  Send,
} from 'lucide-react';
import type { SVGProps } from 'react';
import { BRAND_MONOGRAM, CONTACT_CONTENT } from '../../data/portfolioData';
import type { ContactSocialIcon } from '../../types/portfolio';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

gsap.registerPlugin(ScrollTrigger);

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const SOCIAL_ICON_MAP: Record<ContactSocialIcon, typeof LinkedinIcon> = {
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  github: GithubIcon,
};

interface ContactSectionProps {
  prefersReducedMotion: boolean;
}

export function ContactSection({ prefersReducedMotion }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-contact-divider]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 94%',
          once: true,
        },
      });

      gsap.from('[data-contact-stagger]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        immediateRender: false,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-contact-hero]',
          start: 'top 96%',
          once: true,
        },
      });

      gsap.from('[data-contact-visual]', {
        y: 24,
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        immediateRender: false,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-contact-hero]',
          start: 'top 96%',
          once: true,
        },
      });

      gsap.from('[data-social-card]', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        immediateRender: false,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-socials-grid]',
          start: 'top bottom',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <footer
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#08090D] pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24"
    >
      {/* Subtle Background Grid & Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[540px] w-[720px] -translate-x-1/2 rounded-full bg-[#DC143C]/[0.08] blur-[160px]"
      />

      <Container className="relative z-10">
        {/* Section Index & Divider */}
        <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
          <span className="font-mono-tech text-xs font-medium tracking-[0.26em] text-[#DC143C] uppercase">
            {CONTACT_CONTENT.sectionIndex}
          </span>
          <div
            data-contact-divider
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-[#DC143C]/60 via-white/10 to-transparent"
          />
        </div>

        {/* Main Contact Editorial Grid */}
        <div
          data-contact-hero
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Editorial Heading + CTAs */}
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              data-contact-stagger
              className="font-display text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
            >
              <span className="block">{CONTACT_CONTENT.headingLine1}</span>
              <span className="mt-1 block text-white/95">
                {CONTACT_CONTENT.headingLine2.replace('.', '')}
                <span className="text-[#DC143C]">.</span>
              </span>
            </h2>

            <p
              data-contact-stagger
              className="mt-6 max-w-xl text-base leading-relaxed font-light text-[#D1D5DB] sm:text-lg"
            >
              {CONTACT_CONTENT.description}
            </p>

            {/* Primary CTA Buttons */}
            <div
              data-contact-stagger
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Button
                variant="primary"
                href={CONTACT_CONTENT.resumeHref}
                download={CONTACT_CONTENT.resumeFilename}
                ariaLabel="Download Himanshu Verma Resume PDF"
                icon={<Download className="h-4 w-4" />}
              >
                DOWNLOAD RESUME
              </Button>

              <Button
                variant="secondary"
                href={CONTACT_CONTENT.emailHref}
                ariaLabel="Send email to Himanshu Verma"
                icon={<Mail className="h-4 w-4" />}
              >
                {CONTACT_CONTENT.email}
              </Button>
            </div>
          </div>

          {/* Right Column: Decorative Email & Direct Channel Card */}
          <div data-contact-visual className="lg:col-span-5">
            <a
              href={CONTACT_CONTENT.emailHref}
              aria-label={`Email ${CONTACT_CONTENT.email}`}
              className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#12131B] via-[#0B0D14] to-[#08090D] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-all duration-500 hover:border-[#DC143C]/55 hover:shadow-[0_20px_50px_-12px_rgba(220,20,60,0.3)] sm:p-9"
            >
              {/* Top Crimson Accent Line */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[1.5px] w-14 bg-[#DC143C] transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_12px_#DC143C]"
              />

              {/* Subtle Architectural Grid */}
              <div
                aria-hidden="true"
                className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-40"
              />

              <div className="relative z-10 flex flex-col justify-between gap-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#9CA3AF] uppercase">
                    DIRECT CHANNEL
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DC143C]/40 bg-[#DC143C]/10 text-[#DC143C] shadow-[0_0_24px_rgba(220,20,60,0.2)] transition-transform duration-300 group-hover:scale-105">
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div>
                  <p className="font-mono-tech text-xs tracking-[0.2em] text-[#6B7280] uppercase">
                    EMAIL ADDRESS
                  </p>
                  <p className="mt-2 break-all font-display text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#DC143C] sm:text-2xl">
                    {CONTACT_CONTENT.email}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#9CA3AF] uppercase">
                    OPEN MAIL CLIENT
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#DC143C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Social Links Grid */}
        <div
          data-socials-grid
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {CONTACT_CONTENT.socials.map((social) => {
            const Icon = SOCIAL_ICON_MAP[social.icon];
            return (
              <a
                key={social.id}
                data-social-card
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} — ${social.handle}`}
                className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E1017]/65 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#DC143C]/50 hover:bg-[#10131C]/90"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F4F4F6] transition-colors duration-300 group-hover:border-[#DC143C]/45 group-hover:bg-[#DC143C]/10 group-hover:text-[#DC143C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold tracking-wide text-white uppercase">
                      {social.label}
                    </p>
                    <p className="truncate font-mono-tech text-xs text-[#9CA3AF]">
                      {social.handle}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#6B7280] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DC143C]"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>

        {/* Footer Branding Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 sm:mt-16 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] font-display text-xs font-bold tracking-wider text-white">
              {BRAND_MONOGRAM}
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -bottom-0.5 h-1.5 w-1.5 rounded-full bg-[#DC143C]"
              />
            </span>
            <span className="font-display text-sm font-bold tracking-[0.18em] text-white uppercase">
              {CONTACT_CONTENT.footerBrand}
            </span>
          </div>

          <p className="font-mono-tech text-xs tracking-[0.22em] text-[#9CA3AF] uppercase">
            {CONTACT_CONTENT.footerText}
          </p>
        </div>
      </Container>
    </footer>
  );
}
