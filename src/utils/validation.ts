import type { RegistrationFormInput, StudentMemberInput } from '../types/expo';

export type ValidationErrors = Record<string, string>;

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianPhone(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return INDIAN_MOBILE_REGEX.test(normalized);
}

export function isValidEligibleClass(value: string): value is '10' | '11' | '12' {
  return value === '10' || value === '11' || value === '12';
}

export function validateRegistrationForm(
  form: RegistrationFormInput,
  _availableCategories: string[],
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!form.teamName.trim() || form.teamName.trim().length < 2) {
    errors.teamName = 'Team name is required (minimum 2 characters).';
  }
  if (!form.projectTitle.trim() || form.projectTitle.trim().length < 4) {
    errors.projectTitle = 'Project title is required (minimum 4 characters).';
  }
  // Registration is open to any project or event-related activity; no fixed track is required.

  const descLen = form.projectDescription.trim().length;
  if (descLen < 20) {
    errors.projectDescription = 'Please provide a brief project description (minimum 20 characters).';
  } else if (descLen > 1200) {
    errors.projectDescription = 'Project description cannot exceed 1200 characters.';
  }

  if (form.projectRequirements.length > 600) {
    errors.projectRequirements = 'Project / student requirements cannot exceed 600 characters.';
  }

  if (![1, 2, 3].includes(form.memberCount)) {
    errors.memberCount = 'Team size must be between 1 and 3 students.';
  }

  const activeMembers: StudentMemberInput[] = form.members.slice(0, form.memberCount);
  if (activeMembers.length !== form.memberCount) {
    errors.memberCount = 'Please fill details for all selected team members.';
  }

  const seenPhones = new Set<string>();
  activeMembers.forEach((member, idx) => {
    const prefix = `members.${idx}`;
    if (!member.fullName.trim() || member.fullName.trim().length < 2) {
      errors[`${prefix}.fullName`] = `Member ${idx + 1} full name is required.`;
    }
    if (!isValidEligibleClass(member.studentClass)) {
      errors[`${prefix}.studentClass`] = 'Only Class 10, 11, or 12 students are eligible.';
    }
    if (!member.schoolName.trim() || member.schoolName.trim().length < 3) {
      errors[`${prefix}.schoolName`] = `Member ${idx + 1} school name is required.`;
    }
    const cleanPhone = normalizeIndianPhone(member.phone);
    const isTeamLeader = idx === form.teamLeaderIndex;
    if (isTeamLeader && !member.phone.trim()) {
      errors[`${prefix}.phone`] = 'Team Leader mobile number is required.';
    } else if (member.phone.trim() && !isValidIndianPhone(member.phone)) {
      errors[`${prefix}.phone`] = 'Enter a valid 10-digit Indian mobile number (starts with 6–9).';
    } else if (member.phone.trim() && seenPhones.has(cleanPhone)) {
      errors[`${prefix}.phone`] = 'Each provided mobile number must be unique.';
    } else if (member.phone.trim()) {
      seenPhones.add(cleanPhone);
    }
    if (member.email.trim() && !EMAIL_REGEX.test(member.email.trim())) {
      errors[`${prefix}.email`] = 'Enter a valid email address or leave blank.';
    }
  });

  if (
    form.teamLeaderIndex < 0 ||
    form.teamLeaderIndex >= form.memberCount ||
    !activeMembers[form.teamLeaderIndex]?.fullName.trim()
  ) {
    errors.teamLeaderIndex = 'Please select a valid Team Leader from your members.';
  }

  if (form.teacherName.trim() || form.teacherPhone.trim()) {
    if (form.teacherName.trim().length < 2) {
      errors.teacherName = 'Mentor / Teacher name is required when mentor details are provided.';
    }
    if (!isValidIndianPhone(form.teacherPhone)) {
      errors.teacherPhone = 'Enter a valid 10-digit Indian mobile number for the Teacher.';
    }
  }
  if (!form.district.trim()) {
    errors.district = 'School district is required.';
  }
  if (!form.schoolVillage.trim()) {
    errors.schoolVillage = 'School village name is required.';
  }

  return errors;
}
