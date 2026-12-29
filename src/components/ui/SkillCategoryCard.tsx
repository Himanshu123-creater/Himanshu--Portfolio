import { useRef, useState } from 'react';
import { BrainCircuit, Code2, Database, Layers, Wrench } from 'lucide-react';
import type { SkillCategory, SkillIconKey } from '../../types/portfolio';

const ICON_MAP: Record<SkillIconKey, typeof Code2> = {
  code: Code2,
  ai: BrainCircuit,
  layers: Layers,
  database: Database,
  wrench: Wrench,
};

interface SkillCategoryCardProps {
  category: SkillCategory;
  prefersReducedMotion: boolean;
}

export function SkillCategoryCard({
  category,
  prefersReducedMotion,
}: SkillCategoryCardProps) {
  const Icon = ICON_MAP[category.icon];
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const maxTilt = 5;
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    setTilt({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const handlePointerEnter = () => {
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const cardStyle = prefersReducedMotion
    ? undefined
    : {
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: isHovered
          ? 'transform 120ms ease-out, border-color 300ms ease, box-shadow 300ms ease'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease',
      };

  return (
    <article
      ref={cardRef}
      data-skill-card
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={cardStyle}
      className="group relative flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#10121A] to-[#090B10] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] will-change-transform hover:border-[#DC143C]/60 hover:shadow-[0_16px_44px_-12px_rgba(220,20,60,0.3)] sm:min-h-[320px] sm:p-6"
    >
      {/* Interactive Crimson Radial Glow */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(220, 20, 60, 0.12), transparent 70%)`,
          }}
        />
      )}

      {/* Top Crimson Accent Line */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[1.5px] w-10 bg-[#DC143C] transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_12px_#DC143C]"
      />

      {/* Top Section: Large Icon + Technical Index + Title */}
      <div className="relative z-10">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F4F4F6] transition-all duration-300 group-hover:border-[#DC143C]/50 group-hover:bg-[#DC143C]/10 group-hover:text-[#DC143C]">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </div>

          <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#6B7280] uppercase transition-colors duration-300 group-hover:text-[#DC143C]">
            CAT // {category.code}
          </span>
        </div>

        <h3 className="font-display text-lg leading-snug font-bold tracking-wide text-white uppercase">
          {category.title}
        </h3>
        <p className="mt-1 font-mono-tech text-[11px] tracking-[0.14em] text-[#9CA3AF] uppercase">
          {category.subtitle}
        </p>
      </div>

      {/* Bottom Section: Individual Technology Chips */}
      <ul
        aria-label={`${category.title} technologies`}
        className="relative z-10 mt-6 flex flex-wrap content-start gap-2"
      >
        {category.items.map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium tracking-wide text-[#E5E7EB] transition-colors duration-300 group-hover:border-white/[0.14] hover:!border-[#DC143C]/55 hover:bg-white/[0.07] hover:text-white"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC143C]/75 transition-colors duration-300 group-hover:bg-[#DC143C]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
