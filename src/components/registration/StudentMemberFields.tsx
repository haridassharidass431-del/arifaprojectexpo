import { User } from 'lucide-react';
import { ELIGIBLE_CLASSES } from '../../config/eventConfig';
import { useLanguage } from '../../context/LanguageContext';
import type { EligibleClass, StudentMemberInput } from '../../types/expo';
import type { ValidationErrors } from '../../utils/validation';

interface StudentMemberFieldsProps {
  index: number;
  member: StudentMemberInput;
  errors: ValidationErrors;
  isLeader: boolean;
  onChange: (index: number, field: keyof StudentMemberInput, value: string) => void;
  onCopySchoolFromFirst?: () => void;
}

export function StudentMemberFields({
  index,
  member,
  errors,
  isLeader,
  onChange,
  onCopySchoolFromFirst,
}: StudentMemberFieldsProps) {
  const prefix = `members.${index}`;
  const { t } = useLanguage();

  const inputClass = (field: string) =>
    `mt-1.5 w-full rounded-xl border bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:ring-2 ${
      errors[`${prefix}.${field}`]
        ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-400/30'
        : 'border-white/15 focus:border-[#00D9FF] focus:ring-[#00D9FF]/30'
    }`;

  return (
    <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1746D2]/40 text-[#00D9FF]">
            <User className="h-4 w-4" />
          </div>
          <h3 className="font-display text-base font-bold text-white">
            {t('Student Member')} {index + 1}
          </h3>
          {isLeader && (
            <span className="rounded-full bg-[#FFC928]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#FFC928]">
              {t('Team Leader')}
            </span>
          )}
        </div>

        {index > 0 && onCopySchoolFromFirst && (
          <button
            type="button"
            onClick={onCopySchoolFromFirst}
            className="rounded-lg border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3 py-1 text-xs font-semibold text-[#00D9FF] transition hover:bg-[#00D9FF]/20"
          >
            {t('Same School as Member 1')}
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${prefix}-fullName`} className="block text-xs font-semibold text-slate-200">
            {t('Student Name')} <span className="text-rose-400">*</span>
          </label>
          <input
            id={`${prefix}-fullName`}
            type="text"
            value={member.fullName}
            onChange={(e) => onChange(index, 'fullName', e.target.value)}
            placeholder={t('e.g., Kavya Narayanan')}
            className={inputClass('fullName')}
          />
          {errors[`${prefix}.fullName`] && (
            <p className="mt-1 text-xs text-rose-300">{t(errors[`${prefix}.fullName`])}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${prefix}-studentClass`}
            className="block text-xs font-semibold text-slate-200"
          >
            {t('Class (10, 11 or 12 only)')} <span className="text-rose-400">*</span>
          </label>
          <select
            id={`${prefix}-studentClass`}
            value={member.studentClass}
            onChange={(e) => onChange(index, 'studentClass', e.target.value as EligibleClass | '')}
            className={inputClass('studentClass')}
          >
            <option value="">{t('Select Class')}</option>
            {ELIGIBLE_CLASSES.map((cls) => (
              <option key={cls} value={cls}>
                {t('Class')} {cls}
              </option>
            ))}
          </select>
          {errors[`${prefix}.studentClass`] && (
            <p className="mt-1 text-xs text-rose-300">{t(errors[`${prefix}.studentClass`])}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${prefix}-schoolName`} className="block text-xs font-semibold text-slate-200">
            {t('School Name')} <span className="text-rose-400">*</span>
          </label>
          <input
            id={`${prefix}-schoolName`}
            type="text"
            value={member.schoolName}
            onChange={(e) => onChange(index, 'schoolName', e.target.value)}
            placeholder={t('e.g., Govt. Higher Secondary School, Nagapattinam')}
            className={inputClass('schoolName')}
          />
          {errors[`${prefix}.schoolName`] && (
            <p className="mt-1 text-xs text-rose-300">{t(errors[`${prefix}.schoolName`])}</p>
          )}
        </div>

        {isLeader && (
          <>
            <div>
              <label htmlFor={`${prefix}-phone`} className="block text-xs font-semibold text-slate-200">
                {t('Mobile Number (India)')} <span className="text-rose-400">*</span>
              </label>
              <input
                id={`${prefix}-phone`}
                type="tel"
                inputMode="numeric"
                maxLength={14}
                value={member.phone}
                onChange={(e) => onChange(index, 'phone', e.target.value)}
                placeholder={t('10-digit mobile (e.g., 9876543210)')}
                className={inputClass('phone')}
              />
              {errors[`${prefix}.phone`] && (
                <p className="mt-1 text-xs text-rose-300">{t(errors[`${prefix}.phone`])}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${prefix}-email`} className="block text-xs font-semibold text-slate-200">
                {t('Email Address')} <span className="text-slate-400">({t('Optional')})</span>
              </label>
              <input
                id={`${prefix}-email`}
                type="email"
                value={member.email}
                onChange={(e) => onChange(index, 'email', e.target.value)}
                placeholder="student@example.com"
                className={inputClass('email')}
              />
              {errors[`${prefix}.email`] && (
                <p className="mt-1 text-xs text-rose-300">{t(errors[`${prefix}.email`])}</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
