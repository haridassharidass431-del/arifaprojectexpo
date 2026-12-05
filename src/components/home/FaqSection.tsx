import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export interface FaqItem {
  question: string;
  answer: string;
}

const EXPO_FAQS: FaqItem[] = [
  {
    question: 'Who is eligible to participate in PROJECT EXPO 2027?',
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
      'Yes. Every eligible participating student who exhibits their project at the campus on 2 January 2027 will receive an official Participation Certificate.',
  },
  {
    question: 'Are the listed event categories final?',
    answer:
      'The six categories currently displayed (Science Projects, AI & ML, Robotics & Automation, IoT & Smart Devices, Software & Web Apps, and Innovative Engineering) are proposed tracks and may be refined or expanded by the organizing committee.',
  },
  {
    question: 'Is a teacher mentor required for registration?',
    answer:
      'Yes, each team must enter the name and valid mobile number of a guiding teacher/faculty member from their school so our coordinator team can verify school participation.',
  },
  {
    question: 'What should teams bring on Event Day (2 January 2027)?',
    answer:
      'Bring your printed Registration Receipt (with Registration ID), valid School ID cards for all team members, your project prototype/laptop, and any required extension cords or backup batteries.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-16 sm:py-20" id="faq">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
            Questions &amp; Answers
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Frequently Asked Questions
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
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#00D9FF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                    {faq.answer}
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
