import { APPS_SCRIPT_URL } from '../config/eventConfig';
import type {
  AdminDashboardStats,
  AdminRegistrationRecord,
  EligibleClass,
  EventCategory,
  EventSettings,
  RegistrationFormInput,
  RegistrationStatus,
  RegistrationSubmissionResult,
} from '../types/expo';
import { normalizeIndianPhone } from '../utils/validation';

interface ApiEnvelope<T> {
  ok: boolean;
  data?: T;
  error?: string;
  message?: string;
  code?: string;
}

export class ApiError extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
  }
}

export function isBackendConfigured(): boolean {
  return Boolean(APPS_SCRIPT_URL && /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/i.test(APPS_SCRIPT_URL));
}

async function postToAppsScript<T>(payload: Record<string, unknown>): Promise<T> {
  if (!APPS_SCRIPT_URL) {
    throw new ApiError(
      'Registration backend is not connected yet. Please configure VITE_APPS_SCRIPT_URL with your deployed Google Apps Script Web App URL.',
      'BACKEND_NOT_CONFIGURED',
    );
  }

  let response: Response;
  try {
    // Use text/plain to keep this a CORS simple request (Google Apps Script does not handle OPTIONS preflight)
    response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
      redirect: 'follow',
    });
  } catch {
    throw new ApiError(
      'Unable to reach the registration server. Please check your internet connection or Apps Script deployment.',
      'NETWORK_ERROR',
    );
  }

  if (!response.ok) {
    throw new ApiError(`Server responded with HTTP ${response.status}.`, 'HTTP_ERROR');
  }

  let json: ApiEnvelope<T>;
  try {
    json = (await response.json()) as ApiEnvelope<T>;
  } catch {
    throw new ApiError(
      'Received an invalid response from the registration backend. Ensure the Apps Script Web App is deployed with "Anyone" access.',
      'INVALID_JSON',
    );
  }

  if (!json.ok || json.data === undefined) {
    throw new ApiError(json.error || json.message || 'Request failed on server.', json.code);
  }

  return json.data;
}

export interface PublicConfigPayload {
  settings: Partial<EventSettings>;
  categories: EventCategory[];
}

export async function fetchPublicConfig(): Promise<PublicConfigPayload | null> {
  if (!APPS_SCRIPT_URL) {
    return null;
  }
  const url = `${APPS_SCRIPT_URL}?action=getPublicConfig`;
  const response = await fetch(url, { method: 'GET', redirect: 'follow' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const json = (await response.json()) as ApiEnvelope<PublicConfigPayload>;
  if (!json.ok || !json.data) {
    throw new Error(json.error || json.message || 'Failed to load public configuration.');
  }
  return json.data;
}

interface SubmitRegistrationResponse {
  registrationId?: string;
  tokenNumber?: string;
  submissionDate?: string;
  status?: RegistrationStatus;
}

export async function submitTeamRegistration(
  form: RegistrationFormInput,
): Promise<RegistrationSubmissionResult> {
  if (!APPS_SCRIPT_URL) {
    throw new ApiError(
      'Registration backend is not connected yet. Please configure VITE_APPS_SCRIPT_URL with your deployed Google Apps Script Web App URL.',
      'BACKEND_NOT_CONFIGURED',
    );
  }

  const activeMembers = form.members.slice(0, form.memberCount);
  const normalizedMembers = activeMembers.map((m) => ({
    fullName: m.fullName.trim(),
    studentClass: (m.studentClass || '10') as EligibleClass,
    schoolName: m.schoolName.trim(),
    phone: normalizeIndianPhone(m.phone),
    email: m.email.trim(),
  }));

  const requestBody = {
    action: 'registerTeam',
    payload: {
      Team_Name: form.teamName.trim(),
      Project_Title: form.projectTitle.trim(),
      Category: form.category.trim(),
      Project_Description: form.projectDescription.trim(),
      Project_Requirements: form.projectRequirements.trim(),
      Team_Size: activeMembers.length,
      Team_Leader: `Member ${form.teamLeaderIndex + 1}`,
      Guiding_Teacher_Name: form.teacherName.trim(),
      Teacher_Mobile_Number: normalizeIndianPhone(form.teacherPhone),
      School_District: form.district.trim(),
      School_Village_Name: form.schoolVillage.trim(),
      Members: normalizedMembers.map((member) => ({
        Full_Name: member.fullName,
        Class: member.studentClass,
        School_Name: member.schoolName,
        Student_Mobile: member.phone,
        Email: member.email,
      })),
    },
  };

  let response: Response;
  try {
    // Use text/plain to keep this a CORS simple request (Google Apps Script does not handle OPTIONS preflight)
    response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(requestBody),
      redirect: 'follow',
    });
  } catch {
    throw new ApiError(
      'Unable to reach the registration server. Please check your internet connection or Apps Script deployment.',
      'NETWORK_ERROR',
    );
  }

  if (!response.ok) {
    throw new ApiError(`Server responded with HTTP ${response.status}.`, 'HTTP_ERROR');
  }

  let json: ApiEnvelope<SubmitRegistrationResponse> & SubmitRegistrationResponse;
  try {
    json = (await response.json()) as ApiEnvelope<SubmitRegistrationResponse> &
      SubmitRegistrationResponse;
  } catch {
    throw new ApiError(
      'Received an invalid response from the registration backend. Ensure the Apps Script Web App is deployed with "Anyone" access.',
      'INVALID_JSON',
    );
  }

  if (!json.ok) {
    throw new ApiError(json.error || json.message || 'Request failed on server.', json.code);
  }
  const registration = json.data ?? json;
  if (!registration.registrationId) {
    throw new ApiError('Received an incomplete registration response from the backend.', 'INVALID_RESPONSE');
  }

  const leaderMember = normalizedMembers[form.teamLeaderIndex] ?? normalizedMembers[0];

  return {
    registrationId: registration.registrationId,
    tokenNumber: registration.tokenNumber || registration.registrationId,
    submissionDate: registration.submissionDate || new Date().toISOString(),
    teamName: form.teamName.trim(),
    projectTitle: form.projectTitle.trim(),
    category: form.category.trim(),
    projectDescription: form.projectDescription.trim(),
    projectRequirements: form.projectRequirements.trim(),
    teamLeader: leaderMember?.fullName ?? '',
    memberCount: normalizedMembers.length,
    schoolName: normalizedMembers[0]?.schoolName ?? '',
    district: form.district.trim(),
    teacherName: form.teacherName.trim(),
    teacherPhone: normalizeIndianPhone(form.teacherPhone),
    status: registration.status || 'Pending',
    members: normalizedMembers,
  };
}

export interface AdminLoginResponse {
  token: string;
  expiresAt: string;
  username: string;
}

export async function adminLogin(username: string, password: string): Promise<AdminLoginResponse> {
  return postToAppsScript<AdminLoginResponse>({
    action: 'adminLogin',
    username: username.trim(),
    password,
  });
}

export interface AdminDashboardPayload {
  stats: AdminDashboardStats;
  registrations: AdminRegistrationRecord[];
  categories: EventCategory[];
  settings: EventSettings;
}

export async function fetchAdminDashboard(token: string): Promise<AdminDashboardPayload> {
  return postToAppsScript<AdminDashboardPayload>({
    action: 'adminGetDashboard',
    token,
  });
}

export async function updateRegistrationStatus(
  token: string,
  registrationId: string,
  status: RegistrationStatus,
): Promise<{ registrationId: string; status: RegistrationStatus }> {
  return postToAppsScript<{ registrationId: string; status: RegistrationStatus }>({
    action: 'adminUpdateStatus',
    token,
    registrationId,
    status,
  });
}

export async function saveAdminCategories(
  token: string,
  categories: EventCategory[],
): Promise<{ categories: EventCategory[] }> {
  return postToAppsScript<{ categories: EventCategory[] }>({
    action: 'adminSaveCategories',
    token,
    categories,
  });
}

export async function saveAdminSettings(
  token: string,
  settings: EventSettings,
): Promise<{ settings: EventSettings }> {
  return postToAppsScript<{ settings: EventSettings }>({
    action: 'adminSaveSettings',
    token,
    settings,
  });
}
