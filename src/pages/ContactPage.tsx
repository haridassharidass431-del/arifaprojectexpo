import {
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  School,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaqSection } from '../components/home/FaqSection';
import { buildWhatsAppUrl, COLLEGE_ASSETS } from '../config/eventConfig';
import { useEventConfig } from '../context/EventContext';

export function ContactPage() {
  const { settings, categories } = useEventConfig();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello! We are contacting from a school regarding ${settings.eventName} (${settings.eventDate}) at ${settings.collegeName}.`,
  );

  const handleDownloadInvitationTxt = () => {
    const content = [
      '====================================================================',
      `OFFICIAL SCHOOL INVITATION — ${settings.eventName}`,
      `HOSTED BY: ${settings.collegeName.toUpperCase()}, NAGAPATTINAM`,
      '====================================================================',
      '',
      `Tagline        : ${settings.tagline}`,
      `Event Date     : ${settings.eventDate}`,
      `Venue          : ${settings.venue}`,
      `Address        : ${settings.address}`,
      `Deadline       : ${settings.registrationDeadline}`,
      '',
      'ELIGIBILITY & TEAM RULES:',
      '- Open to School Students in Classes 10th, 11th, and 12th.',
      '- Participation: Individual (1 student) or Team (maximum 3 students).',
      '- Each team must include a guiding Teacher/Mentor name & mobile number.',
      '- All eligible participating students receive Participation Certificates.',
      '- Cash Prizes & Merit Trophies awarded to winning teams.',
      '',
      'PROPOSED PROJECT CATEGORIES:',
      ...categories.map((c, i) => `  ${i + 1}. ${c.name}`),
      '',
      'SCHOOL COORDINATION & HELPDESK:',
      `- Phone / WhatsApp : ${settings.contactNumber}`,
      `- Email            : ${settings.email}`,
      `- Official Website : ${settings.websiteUrl}`,
      '',
      'We warmly invite your school teams to participate and showcase their',
      'scientific and technological creativity at Arifa Institute of Technology!',
      '====================================================================',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AIT-Project-Expo-2027-School-Invitation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="no-print max-w-3xl">
          <span className="inline-block rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-4 py-1 text-xs font-bold tracking-widest text-[#00D9FF] uppercase">
            School Outreach &amp; Helpdesk
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            Contact &amp; School Participation Guide
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Principals, Science/Computer Teachers, and Students can reach our coordination desk
            directly or download the official school invitation letter below.
          </p>
        </div>

        {/* Contact Cards + Campus Image */}
        <div className="no-print mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-card rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-white">College Contact Details</h2>
              <div className="mt-5 space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                  <div>
                    <p className="font-semibold text-white">{settings.collegeName}</p>
                    <p className="text-slate-300">{settings.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#FFC928]" />
                  <a
                    href={`tel:${settings.contactNumber.replace(/\s+/g, '')}`}
                    className="font-semibold hover:text-[#00D9FF]"
                  >
                    {settings.contactNumber}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#00D9FF]" />
                  <a href={`mailto:${settings.email}`} className="font-semibold hover:text-[#00D9FF]">
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={settings.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  College Site
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="glass-card overflow-hidden rounded-3xl p-2">
              <img
                src={COLLEGE_ASSETS.campusMain}
                alt={`${settings.collegeName} Campus`}
                className="h-48 w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* School Participation Instructions */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1746D2]/40 text-[#00D9FF]">
                <School className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Instructions for Participating Schools
                </h2>
                <p className="text-xs text-slate-300">
                  For Principals, Science Teachers, Computer Science Faculty &amp; Student Coordinators
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {[
                'Nominate interested students from Classes 10th, 11th, and 12th (individual or teams up to 3 members).',
                'Multiple teams from the same school are welcome across any of the proposed categories.',
                'Assign a guiding teacher mentor whose name and phone number are entered in the registration portal.',
                'Ensure each team saves or prints their Registration Receipt containing their unique Registration ID.',
                'Students must carry their School ID card and Registration Receipt when reporting at campus on 21 January 2027.',
                'All eligible participating students will receive official Participation Certificates, and top teams win Cash Prizes.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#1746D2] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                <Printer className="h-4 w-4" />
                Print Official School Invitation Letter
              </button>
              <button
                type="button"
                onClick={handleDownloadInvitationTxt}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Download Invitation Summary (.txt)
              </button>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-3 text-sm font-extrabold text-[#080D2B] transition hover:bg-[#ffd54f]"
              >
                Register School Team
              </Link>
            </div>
          </div>
        </div>

        {/* Printable School Invitation Circular */}
        <section className="mt-12">
          <div className="print-card glass-card rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-center">
              <div className="rounded-xl bg-white p-2 shadow">
                <img
                  src={COLLEGE_ASSETS.officialLogo}
                  alt={settings.collegeName}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
                  Official School Invitation Circular
                </p>
                <h2 className="font-display text-2xl font-bold text-white">{settings.eventName}</h2>
                <p className="text-xs text-slate-300">
                  {settings.eventDate} • {settings.collegeName}, Nagapattinam
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-200">
              <p className="font-semibold">
                To: The Principal / Headmaster &amp; Faculty Coordinators,
              </p>
              <p>
                Greetings from <strong className="text-white">{settings.collegeName}</strong>,
                Esanoor, Nagapattinam! We are delighted to invite your school&apos;s bright young
                innovators from <strong className="text-white">Classes 10th, 11th, and 12th</strong>{' '}
                to participate in <strong className="text-[#00D9FF]">{settings.eventName}</strong>{' '}
                ({settings.tagline}) scheduled for{' '}
                <strong className="text-[#FFC928]">{settings.eventDate}</strong> at our campus.
              </p>
              <div className="grid gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
                    Key Participation Details
                  </p>
                  <ul className="mt-2 space-y-1 text-xs sm:text-sm">
                    <li>• Eligible Classes: 10th, 11th &amp; 12th</li>
                    <li>• Team Size: Individual (1) or Team up to 3 Students</li>
                    <li>• Certificates: All eligible participating students</li>
                    <li>• Awards: Cash Prizes for Winning Teams</li>
                    <li>• Registration Deadline: {settings.registrationDeadline}</li>
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#FFC928] uppercase">
                    Proposed Categories
                  </p>
                  <ul className="mt-2 space-y-1 text-xs sm:text-sm">
                    {categories.map((cat) => (
                      <li key={cat.id}>• {cat.name}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-xs text-slate-300">
                Campus Venue: {settings.address} | Contact: {settings.contactNumber} | Email:{' '}
                {settings.email}
              </p>
            </div>
          </div>
        </section>

        <div className="no-print">
          <FaqSection />
        </div>
      </div>
    </div>
  );
}
