import { Award, CheckCircle2, Crown, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEventConfig } from '../../context/EventContext';

export function CertificatesPrizes() {
  const { settings } = useEventConfig();

  return (
    <section className="relative py-16 sm:py-20" id="prizes-certificates">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Cash Prizes Card */}
          <div className="relative overflow-hidden rounded-3xl border border-[#FFC928]/40 bg-gradient-to-br from-[#FFC928]/15 via-[#1746D2]/20 to-[#080D2B] p-8 shadow-2xl">
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#FFC928]/20 blur-3xl" />
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC928]/20 px-3.5 py-1 text-xs font-bold tracking-wider text-[#FFC928] uppercase">
              <Crown className="h-4 w-4" />
              Winner Rewards
            </div>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFC928] to-[#f59e0b] text-[#080D2B] shadow-lg shadow-[#FFC928]/30">
                <Trophy className="h-8 w-8" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Cash Prizes for Winners
                </h2>
                <p className="mt-1 text-sm font-medium text-[#FFC928]">
                  Top Innovators Take Home Cash Awards &amp; Trophies
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {settings.prizeDetails}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <span>Cash prizes awarded to standout winning teams by an expert jury</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <span>Special recognition for originality, live working demos, and social impact</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <span>Winning schools &amp; mentor teachers honored during the valedictory ceremony</span>
              </li>
            </ul>
          </div>

          {/* Participation Certificates Card */}
          <div className="relative overflow-hidden rounded-3xl border border-[#00D9FF]/40 bg-gradient-to-br from-[#00D9FF]/15 via-[#762BDF]/20 to-[#080D2B] p-8 shadow-2xl">
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#00D9FF]/20 blur-3xl" />
            <div className="inline-flex items-center gap-2 rounded-full bg-[#00D9FF]/20 px-3.5 py-1 text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
              <Sparkles className="h-4 w-4" />
              Guaranteed Recognition
            </div>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#1746D2] text-white shadow-lg shadow-[#00D9FF]/30">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Certificates for Every Participant
                </h2>
                <p className="mt-1 text-sm font-medium text-[#00D9FF]">
                  Individual Recognition for Every Eligible Student
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {settings.certificateNote}. Every student in Classes 10, 11, and 12 who presents an approved
              project at the campus receives an official Participation Certificate from{' '}
              {settings.collegeName}.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Registration Deadline
                </p>
                <p className="font-display text-base font-bold text-white">
                  {settings.registrationDeadline}
                </p>
              </div>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#00D9FF] px-5 py-2.5 text-sm font-extrabold text-[#080D2B] transition hover:bg-white"
              >
                Register Team Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
