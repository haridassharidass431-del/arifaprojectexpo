import type { EventSettings } from '../types/expo';

export const COLLEGE_ASSETS = {
  officialLogo: '/images/college/arifa-logo-round.png',
  campusMain: '/images/college/campus-block1.jpg',
  campusAiic: '/images/college/campus-aiic.png',
  campusEvents: '/images/college/campus-events.png',
  projectExpoPoster: '/images/college/project-expo-poster.jpg',
  projectExpoHero: '/images/college/project-expo-hero.png',
  incubationPhoto: '/images/college/incubation-photo.jpeg',
} as const;

export const APPS_SCRIPT_URL = (import.meta.env.VITE_APPS_SCRIPT_URL ?? '').trim();
const DEFAULT_PUBLIC_SITE_URL = 'https://arifaprojectexpo.vercel.app/';
const configuredPublicSiteUrl = (import.meta.env.VITE_PUBLIC_SITE_URL ?? '').trim();

function isValidPublicSiteUrl(raw: string): boolean {
  try {
    const url = new URL(raw);
    return (
      (url.protocol === 'https:' || url.protocol === 'http:') &&
      !['localhost', '127.0.0.1', '::1'].includes(url.hostname)
    );
  } catch {
    return false;
  }
}

export const PUBLIC_SITE_URL = isValidPublicSiteUrl(configuredPublicSiteUrl)
  ? configuredPublicSiteUrl
  : DEFAULT_PUBLIC_SITE_URL;
export const EVENT_HELP_PHONE = '7339635485';
export const EVENT_HELP_PHONE_INTERNATIONAL = `91${EVENT_HELP_PHONE}`;
export const CAMPUS_CONTACT_NUMBERS = ['+91 87606 23975', '+91 80721 77580'] as const;
export const WHATSAPP_HELP_GROUP_URL = 'https://chat.whatsapp.com/EEpyw7dYB1dGdzJ03jU1LQ';
export const EVENT_REGISTRATION_DEADLINE = '20 January 2027';

export const DEFAULT_EVENT_SETTINGS: EventSettings = {
  eventName: 'PROJECT EXPO 2K27',
  tagline: 'DREAM • INNOVATE • CREATE',
  eventDate: '21 January 2027',
  eventIsoDate: '2027-01-21T09:00:00+05:30',
  collegeName: 'Arifa Institute of Technology',
  venue: 'Arifa Institute of Technology Campus, Block-1 & AIIC Arena',
  address: 'Esanoor, Keezhaiyur (PO), Nagapattinam (DT), Tamil Nadu, South India - 611103',
  registrationDeadline: EVENT_REGISTRATION_DEADLINE,
  contactNumber: CAMPUS_CONTACT_NUMBERS[0],
  whatsappNumber: EVENT_HELP_PHONE_INTERNATIONAL,
  email: 'contact@aitech.org.in',
  websiteUrl: 'https://arifatech.edu.in/',
  prizeDetails: 'Exciting Cash Prizes for Winning Teams + Merit Trophies & Certificates for All Eligible Participants',
  certificateNote: 'Official Participation Certificate for Every Eligible Student (Classes 10, 11 & 12)',
};

export const ELIGIBLE_CLASSES = ['10', '11', '12'] as const;

export const TAMIL_NADU_DISTRICTS = [
  'Nagapattinam',
  'Mayiladuthurai',
  'Tiruvarur',
  'Thanjavur',
  'Karaikal',
  'Cuddalore',
  'Ariyalur',
  'Pudukkottai',
  'Tiruchirappalli',
  'Other District',
] as const;

export function buildWhatsAppUrl(_whatsappNumber: string, message: string): string {
  void message;
  return WHATSAPP_HELP_GROUP_URL;
}
