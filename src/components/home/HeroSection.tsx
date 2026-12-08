import { ArrowRight, Award, Calendar, Clock3, Compass, MapPin, Sparkles, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COLLEGE_ASSETS } from '../../config/eventConfig';
import { useEventConfig } from '../../context/EventContext';
import { CountdownTimer } from './CountdownTimer';

export function HeroSection() {
  const { settings } = useEventConfig();

  return (
    <section className="animate-opening relative overflow-hidden pb-10 pt-7 sm:pb-24 sm:pt-16">
      {/* Animated futuristic background */}
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="animate-pulse-glow pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#1746D2]/35 blur-[110px]" />
      <div className="animate-pulse-glow pointer-events-none absolute -right-24 top-28 h-96 w-96 rounded-full bg-[#762BDF]/35 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#00D9FF]/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-4 py-1.5 text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#FFC928]" />
              <span>{settings.collegeName} • Nagapattinam</span>
            </div>

            <h1 className="animate-rise-in mt-4 break-words font-display text-[2.15rem] font-bold leading-[1.02] tracking-tight text-white sm:mt-5 sm:text-6xl lg:text-[64px]">
              <span className="bg-gradient-to-r from-white via-[#00D9FF] to-[#FFC928] bg-clip-text text-transparent">
                {settings.eventName}
              </span>
            </h1>

            <p className="mt-3 font-display text-base font-bold tracking-wide text-white sm:text-lg">
              Welcome Students — Arifa Project Expo 2K27
            </p>

            <p className="mt-4 font-display text-lg font-bold tracking-[0.22em] text-[#FFC928] uppercase sm:text-xl">
              {settings.tagline}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:max-w-xl sm:gap-3">
              <div className="animate-prize-pop flex min-h-[68px] items-center gap-2.5 rounded-2xl border border-[#FFC928]/60 bg-gradient-to-r from-[#FFC928]/25 to-amber-500/10 px-3 py-2.5 shadow-lg shadow-[#FFC928]/10 sm:min-h-[76px] sm:gap-3 sm:px-4">
                <Trophy className="h-7 w-7 shrink-0 text-[#FFC928] sm:h-8 sm:w-8" />
                <div>
                  <p className="font-display text-sm font-black leading-tight text-[#FFC928] sm:text-lg">WIN CASH PRIZES!</p>
                  <p className="mt-0.5 text-[10px] font-semibold leading-tight text-slate-100 sm:text-xs">Show your best project</p>
                </div>
              </div>
              <div className="flex min-h-[68px] items-center gap-2.5 rounded-2xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-3 py-2.5 sm:min-h-[76px] sm:gap-3 sm:px-4">
                <Clock3 className="h-6 w-6 shrink-0 text-[#00D9FF] sm:h-7 sm:w-7" />
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wide text-slate-300 sm:text-[10px]">Register by</p>
                  <p className="font-display text-xs font-extrabold leading-tight text-white sm:text-sm">{settings.registrationDeadline}</p>
                </div>
              </div>
            </div>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">
              Got an idea? Build it, show it, and have fun! Open to school students in{' '}
              <span className="font-bold text-white">Classes 10, 11 &amp; 12</span>. Win prizes and get a certificate.
            </p>

            {/* Key Event Metadata Pills */}
            <div className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3">
              <div className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1746D2]/40 text-[#00D9FF]">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Event Date
                  </p>
                  <p className="font-display text-sm font-bold text-white sm:text-base">
                    {settings.eventDate}
                  </p>
                </div>
              </div>

              <div className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#762BDF]/40 text-[#FFC928]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Venue
                  </p>
                  <p className="font-display text-sm font-bold text-white">
                    {settings.collegeName} Campus
                  </p>
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="mt-5 sm:mt-7">
              <p className="mb-2.5 text-xs font-bold tracking-widest text-slate-300 uppercase">
                Countdown to Innovation Day
              </p>
              <CountdownTimer targetIso={settings.eventIsoDate} />
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <Link
                to="/register"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FFC928] via-[#ffd754] to-[#ffb300] px-7 py-3.5 text-base font-extrabold text-[#080D2B] shadow-xl shadow-[#FFC928]/30 transition-all hover:scale-[1.03] hover:shadow-[#FFC928]/50 active:scale-[0.98]"
              >
                <span>Register Now — Free Registration</span>
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                to="/events"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-[#00D9FF]/45 bg-[#1746D2]/25 px-6 py-3.5 text-base font-bold text-white backdrop-blur-md transition hover:border-[#00D9FF] hover:bg-[#1746D2]/45"
              >
                <Compass className="h-5 w-5 text-[#00D9FF]" />
                <span>Explore Events</span>
              </Link>
            </div>
          </div>

          {/* Right Campus Visual Card */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#1746D2] via-[#00D9FF] to-[#762BDF] opacity-50 blur-lg" />
              <div className="glass-card relative overflow-hidden rounded-3xl p-3">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={COLLEGE_ASSETS.campusMain}
                    alt={`${settings.collegeName} Block-1 Campus`}
                    className="h-64 w-full object-cover sm:h-80 lg:h-[360px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D2B] via-[#080D2B]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-lg bg-[#080D2B]/80 px-2.5 py-1 text-[11px] font-bold text-[#00D9FF] backdrop-blur-md">
                        Official Host Campus
                      </span>
                      <p className="mt-1 font-display text-base font-bold text-white">
                        {settings.collegeName}, Block-1
                      </p>
                      <p className="text-xs text-slate-200">Esanoor, Nagapattinam, Tamil Nadu</p>
                    </div>
                  </div>
                </div>

                {/* Quick Highlight Badges below campus photo */}
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-white/5 p-3 text-center ring-1 ring-white/10">
                    <Users className="mx-auto h-5 w-5 text-[#00D9FF]" />
                    <p className="mt-1 font-display text-sm font-bold text-white">1–3 Students</p>
                    <p className="text-[11px] text-slate-300">Classes 10, 11, 12</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 text-center ring-1 ring-white/10">
                    <Trophy className="mx-auto h-5 w-5 text-[#FFC928]" />
                    <p className="mt-1 font-display text-sm font-bold text-white">Cash Prizes</p>
                    <p className="text-[11px] text-slate-300">Top Innovators</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 text-center ring-1 ring-white/10">
                    <Award className="mx-auto h-5 w-5 text-[#00D9FF]" />
                    <p className="mt-1 font-display text-sm font-bold text-white">Certificates</p>
                    <p className="text-[11px] text-slate-300">All Participants</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
