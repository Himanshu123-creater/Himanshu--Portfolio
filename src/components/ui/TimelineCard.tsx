import { Compass, GraduationCap, Terminal } from 'lucide-react';
import type { JourneyEntry, JourneyIconKey } from '../../types/portfolio';

const ICON_MAP: Record<JourneyIconKey, typeof Compass> = {
  compass: Compass,
  graduation: GraduationCap,
  code: Terminal,
};

interface TimelineCardProps {
  entry: JourneyEntry;
  index: number;
}

export function TimelineCard({ entry, index }: TimelineCardProps) {
  const Icon = ICON_MAP[entry.icon];
  const isRightAligned = index % 2 === 1;

  const cardElement = (
    <article
      data-timeline-card
      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E1017]/75 p-6 backdrop-blur-xl transition-all duration-500 hover:border-[#DC143C]/45 hover:bg-[#10131C]/90 hover:shadow-[0_16px_44px_-12px_rgba(220,20,60,0.22)] sm:p-8"
    >
      {/* Top Crimson Accent Line */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[1.5px] w-12 bg-[#DC143C] transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_12px_#DC143C]"
      />

      {/* Subtle Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[#DC143C]/0 blur-3xl transition-all duration-500 group-hover:bg-[#DC143C]/12"
      />

      {/* Header Row: Icon + Period + Index */}
      <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F4F4F6] transition-colors duration-300 group-hover:border-[#DC143C]/45 group-hover:bg-[#DC143C]/10 group-hover:text-[#DC143C]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="rounded-full border border-[#DC143C]/35 bg-[#DC143C]/10 px-3 py-1 font-mono-tech text-[11px] font-medium tracking-[0.18em] text-[#F4F4F6] uppercase">
            {entry.period}
          </span>
        </div>

        <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#6B7280] uppercase transition-colors duration-300 group-hover:text-[#DC143C]">
          ENTRY // {entry.index}
        </span>
      </div>

      {/* Category / Institution Label */}
      {(entry.category || entry.institution) && (
        <div className="relative z-10 mb-2 flex flex-wrap items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#DC143C]"
          />
          <p className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[#DC143C] uppercase">
            {entry.institution ? entry.institution : entry.category}
          </p>
        </div>
      )}

      {/* Title */}
      <h3 className="relative z-10 break-words font-display text-lg leading-snug font-bold tracking-tight text-white uppercase sm:text-2xl">
        {entry.title}
      </h3>

      {/* Description */}
      <p className="relative z-10 mt-3 text-base leading-relaxed font-light text-[#D1D5DB]">
        {entry.description}
      </p>

      {/* Verified Project Highlights */}
      {entry.highlights && entry.highlights.length > 0 && (
        <ul
          aria-label="Verified projects built"
          className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5"
        >
          {entry.highlights.map((projectName) => (
            <li
              key={projectName}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.12em] text-[#E5E7EB] uppercase transition-colors duration-300 group-hover:border-white/[0.14]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#DC143C]/80"
              />
              <span>{projectName}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );

  const yearLabelElement = (
    <div
      data-timeline-year
      className={`hidden lg:flex lg:items-center ${
        isRightAligned ? 'lg:justify-end lg:pr-14' : 'lg:justify-start lg:pl-14'
      }`}
    >
      <div className={isRightAligned ? 'text-right' : 'text-left'}>
        <span className="block font-mono-tech text-xs tracking-[0.26em] text-[#6B7280] uppercase">
          MILESTONE // {entry.index}
        </span>
        <span className="mt-1 block font-display text-6xl leading-none font-extrabold tracking-tight text-white/10 transition-colors duration-500 xl:text-7xl">
          {entry.yearLabel}
        </span>
      </div>
    </div>
  );

  return (
    <div className="relative grid grid-cols-1 items-center gap-6 pl-9 sm:pl-12 lg:grid-cols-2 lg:gap-0 lg:pl-0">
      {/* Glowing Crimson Timeline Node */}
      <div
        data-timeline-node
        aria-hidden="true"
        className="absolute top-8 left-3 z-20 flex -translate-x-1/2 items-center justify-center sm:left-4 lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2"
      >
        <span className="h-4 w-4 rounded-full border-2 border-[#DC143C] bg-[#08090D] shadow-[0_0_16px_#DC143C]" />
        <span className="absolute h-1.5 w-1.5 rounded-full bg-[#DC143C]" />
      </div>

      {/* Subtle Horizontal Connecting Line (Desktop) */}
      <div
        data-timeline-connector
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 hidden h-px w-10 -translate-y-1/2 lg:block ${
          isRightAligned
            ? 'left-1/2 bg-gradient-to-r from-[#DC143C]/70 to-transparent'
            : 'right-1/2 bg-gradient-to-l from-[#DC143C]/70 to-transparent'
        }`}
      />

      {/* Mobile Connecting Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-3 h-px w-6 bg-gradient-to-r from-[#DC143C]/70 to-transparent sm:left-4 sm:w-8 lg:hidden"
      />

      {isRightAligned ? (
        <>
          <div className="lg:col-start-1">{yearLabelElement}</div>
          <div className="lg:col-start-2 lg:pl-14">{cardElement}</div>
        </>
      ) : (
        <>
          <div className="lg:col-start-1 lg:pr-14">{cardElement}</div>
          <div className="lg:col-start-2">{yearLabelElement}</div>
        </>
      )}
    </div>
  );
}
