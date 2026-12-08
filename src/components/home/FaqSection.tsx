import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export interface FaqItem {
  question: string;
  answer: string;
}

const EXPO_FAQS: FaqItem[] = [
  {
    question: 'Who can join PROJECT EXPO 2K27?',
    answer:
      'Students currently studying in Class 10, Class 11, or Class 12 in any recognized school are eligible to participate.',
  },
  {
    question: 'Can I participate individually or do I need a team?',
    answer:
      'Both are welcome! You can participate solo (1 member) or in a team of 2 or 3 students maximum.',
  },
  {
    question: 'Will every participant receive a certificate?',
    answer:
      'Yes. Every eligible participating student who exhibits their project at the campus on 21 January 2027 will receive an official Participation Certificate.',
  },
  {
    question: 'Are the listed event categories final?',
    answer:
      'The six categories currently displayed (Science Projects, AI & ML, Robotics & Automation, IoT & Smart Devices, Software & Web Apps, and Innovative Engineering) are proposed tracks and may be refined or expanded by the organizing committee.',
  },
  {
    question: 'Is a teacher mentor compulsory?',
    answer:
      'No. A teacher mentor is optional. Teams may bring one if they wish, but registration is accepted without mentor details.',
  },
  {
    question: 'What should teams bring on Event Day (21 January 2027)?',
    answer:
      'Bring your printed Registration Receipt (with Registration ID), valid School ID cards for all team members, your project prototype/laptop, and any required extension cords or backup batteries.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section className="relative py-16 sm:py-20" id="faq">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
            {t('Questions & Answers')}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            {t('Frequently Asked Questions')}
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {EXPO_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="glass-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/5"
                >
                  <span className="font-display text-base font-semibold text-white">
                    {t(faq.question)}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#00D9FF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                    {t(faq.answer)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
