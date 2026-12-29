import {
  ArrowUpRight,
  Code2,
  Layers,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Waypoints,
} from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { Button } from './Button';

interface ProjectShowcasePanelProps {
  project: ProjectItem;
  index: number;
}

function AbstractProjectVisual({ project }: { project: ProjectItem }) {
  const Icon =
    project.accentVariant === 'orbital'
      ? ShieldAlert
      : project.accentVariant === 'horizon'
        ? Waypoints
        : project.accentVariant === 'shield'
          ? ShieldCheck
          : Layers;

  return (
    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#12141F] via-[#0B0D14] to-[#08090D] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-colors duration-500 group-hover:border-[#DC143C]/45 sm:p-8">
      {/* Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="bg-cinematic-grid pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Abstract Geometric Accent Artwork by Variant */}
      {project.accentVariant === 'orbital' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-56 w-56 rounded-full border border-[#DC143C]/25 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute h-40 w-40 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute h-28 w-28 rounded-full bg-[#DC143C]/12 blur-2xl" />
        </div>
      )}

      {project.accentVariant === 'horizon' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute top-1/2 -left-10 h-px w-[120%] -rotate-12 bg-gradient-to-r from-transparent via-[#DC143C]/50 to-transparent transition-transform duration-700 group-hover:translate-x-4" />
          <div className="absolute top-[58%] -left-10 h-px w-[120%] -rotate-12 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="absolute right-8 bottom-8 h-36 w-36 rounded-full bg-[#DC143C]/12 blur-3xl" />
        </div>
      )}

      {project.accentVariant === 'shield' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-44 w-44 rotate-45 rounded-3xl border border-[#DC143C]/25 transition-transform duration-700 group-hover:rotate-[52deg]" />
          <div className="absolute h-32 w-32 rotate-45 rounded-2xl border border-white/10" />
          <div className="absolute h-28 w-28 rounded-full bg-[#DC143C]/12 blur-2xl" />
        </div>
      )}

      {project.accentVariant === 'club' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-48 w-64 rounded-2xl border border-[#DC143C]/25 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute h-36 w-52 rounded-xl border border-white/10" />
          <div className="absolute h-28 w-28 rounded-full bg-[#DC143C]/12 blur-2xl" />
        </div>
      )}

      {/* Parallax Inner Layer */}
      <div
        data-project-parallax
        className="relative z-10 flex h-full flex-col justify-between"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#08090D]/80 px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#9CA3AF] uppercase backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#DC143C]"
            />
            PROJECT // {project.number}
          </span>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#DC143C] transition-colors duration-300 group-hover:border-[#DC143C]/50 group-hover:bg-[#DC143C]/10">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        {/* Abstract Branded Lockup */}
        <div className="my-auto py-4 text-center">
          <p className="font-mono-tech text-[10px] tracking-[0.28em] text-[#DC143C] uppercase">
            {project.category}
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
            {project.title}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#6B7280] uppercase">
            ABSTRACT BRANDED PREVIEW
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9CA3AF] uppercase">
            HV // ARCHIVE
          </span>
        </div>
      </div>

      {/* Corner Crimson Accent */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[1.5px] w-16 bg-[#DC143C] transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_12px_#DC143C]"
      />
    </div>
  );
}

export function ProjectShowcasePanel({
  project,
  index,
}: ProjectShowcasePanelProps) {
  const isReversed = index % 2 === 1;
  const hasLiveDemo = Boolean(project.links.liveDemo);
  const hasGithub = Boolean(project.links.github);
  const isPrivateSource = Boolean(project.links.privateSource) && !hasGithub;
  const hasLinks = hasLiveDemo || hasGithub || isPrivateSource;

  return (
    <article
      data-project-panel
      className="group relative rounded-3xl border border-white/[0.08] bg-[#0B0D13]/75 p-5 backdrop-blur-xl transition-all duration-500 hover:border-[#DC143C]/40 hover:bg-[#0D1018]/90 sm:p-7 lg:p-9"
    >
      <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Visual Preview Column */}
        <div
          className={`min-w-0 lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <AbstractProjectVisual project={project} />
        </div>

        {/* Editorial Details Column */}
        <div
          className={`flex min-w-0 flex-col justify-between lg:col-span-6 ${
            isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
          }`}
        >
          {/* Large Editorial Number & Category */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-5">
            <span className="font-display text-5xl leading-none font-extrabold tracking-tight text-white/15 transition-colors duration-500 group-hover:text-[#DC143C]/80 sm:text-6xl">
              {project.number}
            </span>
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.22em] text-[#DC143C] uppercase">
              {project.category}
            </span>
          </div>

          {/* Title & Description */}
          <div className="mt-5">
            <h3 className="break-words font-display text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl lg:text-4xl">
              {project.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed font-light text-[#D1D5DB] sm:text-lg">
              {project.description}
            </p>
          </div>

          {/* Technology Stack Chips */}
          {project.technologies.length > 0 && (
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-6 flex flex-wrap gap-2"
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono-tech text-xs text-[#E5E7EB] transition-colors duration-300 group-hover:border-white/[0.14]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#DC143C]/75"
                  />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Action Links (Only Rendered When Valid URLs Exist) */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {hasLiveDemo && project.links.liveDemo && (
              <Button
                variant="primary"
                href={project.links.liveDemo}
                external
                ariaLabel={`Open ${project.title} live demo`}
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Live Demo
              </Button>
            )}

            {hasGithub && project.links.github && (
              <Button
                variant={hasLiveDemo ? 'secondary' : 'primary'}
                href={project.links.github}
                external
                ariaLabel={`View ${project.title} on GitHub`}
                icon={<Code2 className="h-4 w-4" />}
              >
                GitHub
              </Button>
            )}

            {isPrivateSource && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-3 font-mono-tech text-xs tracking-[0.18em] text-[#9CA3AF] uppercase">
                <Lock className="h-3.5 w-3.5 text-[#DC143C]" aria-hidden="true" />
                PRIVATE SOURCE CODE
              </span>
            )}

            {!hasLinks && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono-tech text-xs tracking-[0.18em] text-[#9CA3AF] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#DC143C]"
                />
                Details &amp; Repository Pending
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
