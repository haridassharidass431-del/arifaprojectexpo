import { describe, expect, it } from 'vitest';
import type { RegistrationFormInput } from '../types/expo';
import {
  isValidEligibleClass,
  isValidIndianPhone,
  normalizeIndianPhone,
  validateRegistrationForm,
} from './validation';

const CATEGORIES = ['Science Projects', 'Robotics and Automation'];

function buildValidForm(): RegistrationFormInput {
  return {
    teamName: 'Quantum Sparks',
    projectTitle: 'Smart Solar Microgrid Monitor',
    category: 'Science Projects',
    projectDescription:
      'A working sensor-assisted solar power telemetry kit built for rural school classrooms.',
    projectRequirements: 'One table and electrical power.',
    memberCount: 2,
    members: [
      {
        fullName: 'Ananya Krishnan',
        studentClass: '11',
        schoolName: 'Govt Higher Secondary School, Nagapattinam',
        phone: '9876543210',
        email: 'ananya@example.com',
      },
      {
        fullName: 'Karthik Sundar',
        studentClass: '12',
        schoolName: 'Govt Higher Secondary School, Nagapattinam',
        phone: '+91 9123456789',
        email: '',
      },
      {
        fullName: '',
        studentClass: '',
        schoolName: '',
        phone: '',
        email: '',
      },
    ],
    teamLeaderIndex: 0,
    teacherName: 'Mrs. Priya Mani',
    teacherPhone: '9443322110',
    district: 'Nagapattinam',
    schoolVillage: 'Keezhaiyur',
  };
}

describe('validation utilities', () => {
  it('validates Indian mobile numbers with or without +91/0 prefix', () => {
    expect(normalizeIndianPhone('+91 98765-43210')).toBe('9876543210');
    expect(isValidIndianPhone('9876543210')).toBe(true);
    expect(isValidIndianPhone('09123456789')).toBe(true);
    expect(isValidIndianPhone('5123456789')).toBe(false);
    expect(isValidIndianPhone('98765')).toBe(false);
  });

  it('allows only classes 10, 11, and 12', () => {
    expect(isValidEligibleClass('10')).toBe(true);
    expect(isValidEligibleClass('11')).toBe(true);
    expect(isValidEligibleClass('12')).toBe(true);
    expect(isValidEligibleClass('9')).toBe(false);
    expect(isValidEligibleClass('College')).toBe(false);
  });

  it('passes valid 2-member team registration', () => {
    const errors = validateRegistrationForm(buildValidForm(), CATEGORIES);
    expect(errors).toEqual({});
  });

  it('allows registration without optional mentor details', () => {
    const form = buildValidForm();
    form.teacherName = '';
    form.teacherPhone = '';
    expect(validateRegistrationForm(form, CATEGORIES)).toEqual({});
  });

  it('requires the school village name', () => {
    const form = buildValidForm();
    form.schoolVillage = '';
    expect(validateRegistrationForm(form, CATEGORIES).schoolVillage).toBe(
      'School village name is required.',
    );
  });

  it('allows blank mobile numbers for non-leader members', () => {
    const form = buildValidForm();
    form.members[1].phone = '';
    expect(validateRegistrationForm(form, CATEGORIES)).toEqual({});
  });

  it('requires a valid mobile number for the selected team leader', () => {
    const form = buildValidForm();
    form.members[0].phone = '';
    expect(validateRegistrationForm(form, CATEGORIES)['members.0.phone']).toBe(
      'Team Leader mobile number is required.',
    );

    form.members[0].phone = '12345';
    expect(validateRegistrationForm(form, CATEGORIES)['members.0.phone']).toContain(
      'valid 10-digit Indian mobile number',
    );
  });

  it('validates an optional member mobile number when one is provided', () => {
    const form = buildValidForm();
    form.members[1].phone = '12345';
    expect(validateRegistrationForm(form, CATEGORIES)['members.1.phone']).toContain(
      'valid 10-digit Indian mobile number',
    );
  });

  it('validates mentor details when they are provided', () => {
    const form = buildValidForm();
    form.teacherPhone = '';
    expect(validateRegistrationForm(form, CATEGORIES).teacherPhone).toBeDefined();
  });

  it('rejects duplicate phone numbers across team members', () => {
    const form = buildValidForm();
    form.members[1].phone = '9876543210';
    const errors = validateRegistrationForm(form, CATEGORIES);
    expect(errors['members.1.phone']).toContain('unique');
  });

  it('rejects ineligible student class and short description', () => {
    const form = buildValidForm();
    form.projectDescription = 'Too short';
    form.members[0].studentClass = '9' as unknown as '10';
    const errors = validateRegistrationForm(form, CATEGORIES);
    expect(errors.projectDescription).toBeDefined();
    expect(errors['members.0.studentClass']).toContain('10, 11, or 12');
  });
});
