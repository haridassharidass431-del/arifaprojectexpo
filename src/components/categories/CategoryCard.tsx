import { ArrowRight, Atom, Bot, BrainCircuit, CheckCircle2, Code2, Cog, Cpu, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { EventCategory } from '../../types/expo';

const ICON_MAP = {
  Atom,
  BrainCircuit,
  Bot,
  Cpu,
  Code2,
  Cog,
} as const;

export function CategoryCard({ category }: { category: EventCategory }) {
  const Icon =
    (category.iconName && ICON_MAP[category.iconName as keyof typeof ICON_MAP]) || Sparkles;

  return (
    <article className="glass-card glass-card-hover flex h-full flex-col rounded-3xl p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1746D2] to-[#762BDF] text-[#00D9FF] shadow-lg">
          <Icon className="h-6 w-6" />
        </div>
        {category.isProposed && (
          <span className="rounded-full border border-[#FFC928]/40 bg-[#FFC928]/10 px-3 py-1 text-[11px] font-bold tracking-wide text-[#FFC928]">
            Proposed Category
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-xl font-bold text-white">{category.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{category.description}</p>

      <div className="mt-5 space-y-4 border-t border-white/10 pt-4">
        <div>
          <h4 className="text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
            Project Guidelines
          </h4>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
            {category.guidelines.map((g) => (
              <li key={g} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-wider text-[#FFC928] uppercase">
            Evaluation Criteria
          </h4>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
            {category.evaluationCriteria.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFC928]" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <Link
          to={`/register?category=${encodeURIComponent(category.name)}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00D9FF]/35 bg-[#1746D2]/25 px-4 py-2.5 text-sm font-bold text-white transition hover:border-[#00D9FF] hover:bg-[#1746D2]/45"
        >
          <span>Register in This Track</span>
          <ArrowRight className="h-4 w-4 text-[#00D9FF]" />
        </Link>
      </div>
    </article>
  );
}
