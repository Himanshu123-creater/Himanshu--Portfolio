import { Layers } from 'lucide-react';
import type { TechnicalMilestone } from '../../types/portfolio';

interface MilestoneCardProps {
  milestone: TechnicalMilestone;
}

export function MilestoneCard({ milestone }: MilestoneCardProps) {
  return (
    <article
      data-milestone-card
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E1017]/65 p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#DC143C]/45 hover:bg-[#10131C]/90"
    >
      {/* Top Crimson Accent Line */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[1.5px] w-10 bg-[#DC143C]/80 transition-all duration-500 group-hover:w-full"
      />

      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9CA3AF] transition-colors duration-300 group-hover:border-[#DC143C]/40 group-hover:text-[#DC143C]">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </div>

          <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#6B7280] uppercase">
            PROJECT // {milestone.code}
          </span>
        </div>

        <h4 className="font-display text-lg font-bold tracking-wide text-white uppercase">
          {milestone.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed font-light text-[#9CA3AF]">
          {milestone.subtitle}
        </p>
      </div>
    </article>
  );
}
