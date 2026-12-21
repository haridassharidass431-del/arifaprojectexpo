import { AlertTriangle, CheckCircle2, Loader2, Rocket, ShieldAlert, Users } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { RegistrationReceipt } from '../components/registration/RegistrationReceipt';
import { StudentMemberFields } from '../components/registration/StudentMemberFields';
import { TAMIL_NADU_DISTRICTS } from '../config/eventConfig';
import { useEventConfig } from '../context/EventContext';
import { useLanguage } from '../context/LanguageContext';
import { ApiError, isBackendConfigured, submitTeamRegistration } from '../services/api';
import type {
  RegistrationFormInput,
  RegistrationSubmissionResult,
  StudentMemberInput,
} from '../types/expo';
import { normalizeIndianPhone, validateRegistrationForm, type ValidationErrors } from '../utils/validation';

function createEmptyMember(): StudentMemberInput {
  return {
    fullName: '',
    studentClass: '',
    schoolName: '',
    phone: '',
    email: '',
  };
}

function createInitialForm(defaultCategory: string): RegistrationFormInput {
  return {
    teamName: '',
    projectTitle: '',
    category: defaultCategory,
    projectDescription: '',
    projectRequirements: '',
    memberCount: 1,
    members: [createEmptyMember(), createEmptyMember(), createEmptyMember()],
    teamLeaderIndex: 0,
    teacherName: '',
    teacherPhone: '',
    district: 'Nagapattinam',
    schoolVillage: '',
  };
}

const RECENT_SUBMIT_KEY = 'ait_expo27_submitted_fingerprints';

export function RegisterPage() {
  const { settings } = useEventConfig();
  const { t, formatDate } = useLanguage();
  const openActivityCategory = 'Open Project / Event Activity';

  const [form, setForm] = useState<RegistrationFormInput>(() =>
    createInitialForm(openActivityCategory),
  );
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<RegistrationSubmissionResult | null>(null);

  const backendReady = isBackendConfigured();
  const effectiveCategory = openActivityCategory;

  const handleMemberCountChange = (count: 1 | 2 | 3) => {
    setForm((prev) => ({
      ...prev,
      memberCount: count,
      teamLeaderIndex: prev.teamLeaderIndex >= count ? 0 : prev.teamLeaderIndex,
    }));
  };

  const handleMemberChange = (
    index: number,
    field: keyof StudentMemberInput,
    value: string,
  ) => {
    setForm((prev) => {
      const nextMembers = [...prev.members];
      nextMembers[index] = { ...nextMembers[index], [field]: value };
      return { ...prev, members: nextMembers };
    });
  };

  const handleCopySchoolFromFirst = (targetIndex: number) => {
    setForm((prev) => {
      const nextMembers = [...prev.members];
      nextMembers[targetIndex] = {
        ...nextMembers[targetIndex],
        schoolName: prev.members[0]?.schoolName ?? '',
      };
      return { ...prev, members: nextMembers };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setServerError(null);
    const formWithCategory: RegistrationFormInput = { ...form, category: effectiveCategory };
    const validationErrors = validateRegistrationForm(formWithCategory, []);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setServerError('Please fix the highlighted validation errors before submitting.');
      return;
    }

    // Client-side duplicate guard in sessionStorage to prevent accidental double-submit
    const leaderPhone = normalizeIndianPhone(
      formWithCategory.members[formWithCategory.teamLeaderIndex]?.phone ?? '',
    );
    const fingerprint = `${formWithCategory.teamName.trim().toLowerCase()}|${formWithCategory.projectTitle
      .trim()
      .toLowerCase()}|${leaderPhone}`;

    try {
      const recentRaw = sessionStorage.getItem(RECENT_SUBMIT_KEY);
      const recentList: string[] = recentRaw ? (JSON.parse(recentRaw) as string[]) : [];
      if (recentList.includes(fingerprint)) {
        setServerError(
          'This team registration was already submitted from this browser session. Please check your confirmation receipt or contact the coordinator.',
        );
        return;
      }
    } catch {
      // Ignore storage failures
    }

    setSubmitting(true);
    try {
      const result = await submitTeamRegistration(formWithCategory);
      try {
        const recentRaw = sessionStorage.getItem(RECENT_SUBMIT_KEY);
        const recentList: string[] = recentRaw ? (JSON.parse(recentRaw) as string[]) : [];
        sessionStorage.setItem(RECENT_SUBMIT_KEY, JSON.stringify([...recentList, fingerprint]));
      } catch {
        // Ignore storage failures
      }
      setReceipt(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('An unexpected error occurred while submitting your registration.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="animate-opening py-8 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RegistrationReceipt
            result={receipt}
            onRegisterAnother={() => {
              setReceipt(null);
              setErrors({});
              setServerError(null);
              setForm(createInitialForm(openActivityCategory));
            }}
          />
        </div>
      </div>
    );
  }

  const activeMembers = form.members.slice(0, form.memberCount);

  return (
    <div className="animate-opening py-5 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-3xl border border-[#00D9FF]/25 p-5 text-left sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#762BDF]/25 blur-3xl" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3 py-1 text-[10px] font-black tracking-[0.16em] text-[#00D9FF] uppercase">
                <Rocket className="h-3.5 w-3.5" />
                {t('Your Expo Entry')}
              </span>
              <span className="rounded-full border border-[#FFC928]/35 bg-[#FFC928]/10 px-3 py-1 text-[10px] font-black tracking-wide text-[#FFC928] uppercase">
                {t('Free Registration')}
              </span>
            </div>
            <h1 className="mt-4 max-w-xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">
              {t('Your idea deserves the')} <span className="text-[#00D9FF]">{t('spotlight.')}</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {t('Create your entry for')}{' '}
              <span className="font-semibold text-white">{settings.eventName}</span>.{' '}
              {t('Open to Classes 10–12, solo or in teams of up to 3.')}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-xl bg-white/5 px-3 py-2 text-slate-200 ring-1 ring-white/10">
                {formatDate(settings.eventDate)} · {t('Nagapattinam')}
              </span>
              <span className="rounded-xl bg-[#FFC928]/10 px-3 py-2 text-[#FFC928] ring-1 ring-[#FFC928]/20">
                {t('No registration fee')}
              </span>
            </div>
          </div>
        </div>

        <ol aria-label={t('Registration steps')} className="mt-4 grid grid-cols-3 gap-2">
          {[
            { number: '01', label: 'Project', icon: Rocket },
            { number: '02', label: 'Students', icon: Users },
            { number: '03', label: 'Optional Mentor', icon: CheckCircle2 },
          ].map(({ number, label, icon: StepIcon }) => (
            <li
              key={number}
              className="flex min-w-0 flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.035] px-1.5 py-2.5 text-center sm:flex-row sm:gap-3 sm:px-4 sm:py-3 sm:text-left"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#1746D2]/35 text-[#00D9FF] sm:h-8 sm:w-8">
                <StepIcon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="hidden text-[9px] font-bold tracking-widest text-slate-400 sm:block">{number}</span>
                <span className="block whitespace-nowrap text-[10px] font-bold text-white sm:text-sm">{t(label)}</span>
              </span>
            </li>
          ))}
        </ol>

        <aside
          aria-labelledby="registration-requirements-title"
          className="mt-4 rounded-2xl border border-[#00D9FF]/25 bg-[#00D9FF]/10 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00D9FF]/15 text-[#00D9FF]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="registration-requirements-title"
                className="font-display text-base font-bold text-white sm:text-lg"
              >
                {t('Registration Requirements')}
              </h2>
              <ul className="mt-3 grid gap-2 text-xs leading-relaxed text-slate-200 sm:grid-cols-2 sm:text-sm">
                {[
                  'Open to students in Classes 10, 11, and 12.',
                  'Teams have 1–3 students from the same school.',
                  'Bring a working project or prototype.',
                  'Bring your project, school IDs, and receipt on event day.',
                ].map((requirement) => (
                  <li key={requirement} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC928]" />
                    <span>{t(requirement)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {!backendReady && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-400/45 bg-amber-500/15 p-4 text-sm text-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC928]" />
            <div>
              <p className="font-bold text-[#FFC928]">
                {t('Google Sheets Backend Not Connected Yet')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">
                {t('VITE_APPS_SCRIPT_URL is not configured in the environment. Form validation works live, and submissions will connect directly to Google Sheets as soon as the Apps Script Web App URL is configured.')}
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
          {/* Section 1: Team Information */}
          <section className="animate-rise-in glass-card rounded-3xl p-4 [animation-delay:100ms] sm:p-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1746D2]/40 text-[#00D9FF]">
                <Rocket className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-white sm:text-xl">{t('1. Team & Project Info')}</h2>
                <p className="text-xs text-slate-300">{t('Describe your project and team size')}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="teamName" className="block text-xs font-semibold text-slate-200">
                  {t('Team Name')} <span className="text-rose-400">*</span>
                </label>
                <input
                  id="teamName"
                  type="text"
                  value={form.teamName}
                  onChange={(e) => setForm((p) => ({ ...p, teamName: e.target.value }))}
                  placeholder={t('e.g., Quantum Sparks')}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                />
                {errors.teamName && <p className="mt-1 text-xs text-rose-300">{t(errors.teamName)}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="projectTitle" className="block text-xs font-semibold text-slate-200">
                  {t('Project Title')} <span className="text-rose-400">*</span>
                </label>
                <input
                  id="projectTitle"
                  type="text"
                  value={form.projectTitle}
                  onChange={(e) => setForm((p) => ({ ...p, projectTitle: e.target.value }))}
                  placeholder={t('e.g., Solar-Powered Smart Irrigation Controller')}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                />
                {errors.projectTitle && (
                  <p className="mt-1 text-xs text-rose-300">{t(errors.projectTitle)}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="projectDescription"
                  className="block text-xs font-semibold text-slate-200"
                >
                  {t('Project Description')} <span className="text-rose-400">*</span>{' '}
                  <span className="text-slate-400">{t('(20–1200 characters)')}</span>
                </label>
                <textarea
                  id="projectDescription"
                  rows={4}
                  value={form.projectDescription}
                  onChange={(e) => setForm((p) => ({ ...p, projectDescription: e.target.value }))}
                  placeholder={t('Describe any project or event-related activity: what it is, how it works, or what you will present...')}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                />
                <div className="mt-1 flex justify-between text-xs">
                  <span className="text-rose-300">{t(errors.projectDescription || '')}</span>
                  <span className="text-slate-400">{form.projectDescription.length}/1200</span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="projectRequirements"
                  className="block text-xs font-semibold text-slate-200"
                >
                  {t('Project / Student Requirements')}{' '}
                  <span className="text-slate-400">({t('Optional')})</span>
                </label>
                <textarea
                  id="projectRequirements"
                  rows={3}
                  maxLength={600}
                  value={form.projectRequirements}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, projectRequirements: e.target.value }))
                  }
                  placeholder={t(
                    'Tell us about electricity, internet, table, equipment, or accessibility needs...',
                  )}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                />
                <div className="mt-1 flex justify-between text-xs">
                  <span className="text-rose-300">{t(errors.projectRequirements || '')}</span>
                  <span className="text-slate-400">{form.projectRequirements.length}/600</span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <span className="block text-xs font-semibold text-slate-200">
                  {t('Number of Team Members')} <span className="text-rose-400">*</span>
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:gap-3">
                  {([1, 2, 3] as const).map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => handleMemberCountChange(count)}
                      aria-label={count === 1 ? t('1 Student (Solo)') : `${count} ${t('Students')}`}
                      className={`flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl border text-xs font-bold transition sm:min-h-[48px] sm:flex-row sm:gap-2 sm:text-sm ${
                        form.memberCount === count
                          ? 'border-[#00D9FF] bg-[#00D9FF]/20 text-[#00D9FF] shadow-md shadow-[#00D9FF]/15'
                          : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <Users className="h-4 w-4" />
                      <span>{count === 1 ? t('Solo') : `${count} ${t('Students')}`}</span>
                    </button>
                  ))}
                </div>
                {errors.memberCount && (
                  <p className="mt-1 text-xs text-rose-300">{t(errors.memberCount)}</p>
                )}
              </div>
            </div>
          </section>

          {/* Section 2: Student Members */}
          <section className="animate-rise-in glass-card rounded-3xl p-4 [animation-delay:200ms] sm:p-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#762BDF]/40 text-[#FFC928]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                  {t('2. Student Information')} ({form.memberCount}{' '}
                  {form.memberCount === 1 ? t('Member') : t('Members')})
                </h2>
                <p className="text-xs text-slate-300">
                  {t('Only Classes 10, 11, and 12 students are eligible. Student details stay private.')}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {activeMembers.map((member, idx) => (
                <StudentMemberFields
                  key={idx}
                  index={idx}
                  member={member}
                  errors={errors}
                  isLeader={form.teamLeaderIndex === idx}
                  onChange={handleMemberChange}
                  onCopySchoolFromFirst={
                    idx > 0 ? () => handleCopySchoolFromFirst(idx) : undefined
                  }
                />
              ))}
            </div>
          </section>

          {/* Section 3: Team Leader & Optional Mentor */}
          <section className="animate-rise-in glass-card rounded-3xl p-4 [animation-delay:300ms] sm:p-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00D9FF]/20 text-[#00D9FF]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                  {t('3. Team Leader & Optional Mentor Details')}
                </h2>
                <p className="text-xs text-slate-300">{t('A teacher or mentor is optional; bring one if you wish.')}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="teamLeaderIndex"
                  className="block text-xs font-semibold text-slate-200"
                >
                  {t('Team Leader')} <span className="text-rose-400">*</span>
                </label>
                <select
                  id="teamLeaderIndex"
                  value={form.teamLeaderIndex}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, teamLeaderIndex: Number(e.target.value) }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                >
                  {activeMembers.map((m, idx) => (
                    <option key={idx} value={idx}>
                      {t('Member')} {idx + 1}
                      {m.fullName.trim() ? `: ${m.fullName.trim()}` : ''}
                    </option>
                  ))}
                </select>
                {errors.teamLeaderIndex && (
                  <p className="mt-1 text-xs text-rose-300">{t(errors.teamLeaderIndex)}</p>
                )}
              </div>

              <div>
                <label htmlFor="district" className="block text-xs font-semibold text-slate-200">
                  {t('School District')} <span className="text-rose-400">*</span>
                </label>
                <select
                  id="district"
                  value={form.district}
                  onChange={(e) => setForm((p) => ({ ...p, district: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                >
                  {TAMIL_NADU_DISTRICTS.map((dist) => (
                    <option key={dist} value={dist}>
                      {t(dist)}
                    </option>
                  ))}
                </select>
                {errors.district && <p className="mt-1 text-xs text-rose-300">{t(errors.district)}</p>}
              </div>

              <div>
                <label htmlFor="schoolVillage" className="block text-xs font-semibold text-slate-200">
                  {t('School Village Name')} <span className="text-rose-400">*</span>
                </label>
                <input
                  id="schoolVillage"
                  type="text"
                  value={form.schoolVillage}
                  onChange={(e) => setForm((p) => ({ ...p, schoolVillage: e.target.value }))}
                  placeholder={t('e.g., Keezhaiyur')}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                />
                {errors.schoolVillage && (
                  <p className="mt-1 text-xs text-rose-300">{t(errors.schoolVillage)}</p>
                )}
              </div>

              <div>
                <label htmlFor="teacherName" className="block text-xs font-semibold text-slate-200">
                  {t('Guiding Teacher Name')} <span className="text-slate-400">({t('Optional')})</span>
                </label>
                <input
                  id="teacherName"
                  type="text"
                  value={form.teacherName}
                  onChange={(e) => setForm((p) => ({ ...p, teacherName: e.target.value }))}
                  placeholder={t('e.g., Mr. S. Ramesh')}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                />
                {errors.teacherName && (
                  <p className="mt-1 text-xs text-rose-300">{t(errors.teacherName)}</p>
                )}
              </div>

              <div>
                <label htmlFor="teacherPhone" className="block text-xs font-semibold text-slate-200">
                  {t('Teacher Mobile Number (India)')} <span className="text-slate-400">({t('Optional')})</span>
                </label>
                <input
                  id="teacherPhone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={14}
                  value={form.teacherPhone}
                  onChange={(e) => setForm((p) => ({ ...p, teacherPhone: e.target.value }))}
                  placeholder={t('10-digit mobile number')}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
                />
                {errors.teacherPhone && (
                  <p className="mt-1 text-xs text-rose-300">{t(errors.teacherPhone)}</p>
                )}
              </div>
            </div>
          </section>

          {serverError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-rose-400/45 bg-rose-500/15 p-4 text-sm text-rose-100"
            >
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
              <div>
                <p className="font-bold text-rose-200">{t('Registration Could Not Be Completed')}</p>
                <p className="mt-1 text-xs leading-relaxed sm:text-sm">{t(serverError)}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-slate-400">
              {t('Student phone numbers and emails are kept strictly private for organizer verification only.')}
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-8 py-3.5 text-base font-extrabold text-[#080D2B] shadow-xl shadow-[#FFC928]/25 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>{t('Submitting to Google Sheets...')}</span>
                </>
              ) : (
                <>
                  <Rocket className="h-5 w-5" />
                  <span>{t('Submit Team Registration')}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
