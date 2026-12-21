import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitTeamRegistration } from './api';
import type { RegistrationFormInput } from '../types/expo';

vi.mock('../config/eventConfig', () => ({
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/test/exec',
}));

const form: RegistrationFormInput = {
  teamName: 'Test Team',
  projectTitle: 'Water Monitor',
  category: 'Open Project / Event Activity',
  projectDescription: 'A sample project description that is long enough.',
  projectRequirements: 'One table and a standard electrical socket.',
  memberCount: 1,
  members: [
    {
      fullName: 'Test Student',
      studentClass: '10',
      schoolName: 'Test School',
      phone: '9876543210',
      email: '',
    },
  ],
  teamLeaderIndex: 0,
  teacherName: '',
  teacherPhone: '',
  district: 'Nagapattinam',
  schoolVillage: 'Keezhaiyur',
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('submitTeamRegistration', () => {
  it('sends the Apps Script registration contract and accepts its success envelope', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        ok: true,
        data: {
          registrationId: 'AIT-TEST-123',
          tokenNumber: '001',
          submissionDate: '2026-12-18T12:00:00.000Z',
          status: 'Pending',
        },
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await submitTeamRegistration(form);
    const [, request] = fetchMock.mock.calls[0] as [string, RequestInit];
    const body = JSON.parse(String(request.body));

    expect(body).toEqual({
      action: 'registerTeam',
      payload: {
        Team_Name: 'Test Team',
        Project_Title: 'Water Monitor',
        Category: 'Open Project / Event Activity',
        Project_Description: 'A sample project description that is long enough.',
        Project_Requirements: 'One table and a standard electrical socket.',
        Team_Size: 1,
        Team_Leader: 'Member 1',
        Guiding_Teacher_Name: '',
        Teacher_Mobile_Number: '',
        School_District: 'Nagapattinam',
        School_Village_Name: 'Keezhaiyur',
        Members: [
          {
            Full_Name: 'Test Student',
            Class: '10',
            School_Name: 'Test School',
            Student_Mobile: '9876543210',
            Email: '',
          },
        ],
      },
    });
    expect(request.headers).toEqual({ 'Content-Type': 'text/plain;charset=utf-8' });
    expect(result.registrationId).toBe('AIT-TEST-123');
    expect(result.tokenNumber).toBe('001');
  });

  it('rejects an Apps Script error envelope instead of treating it as success', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          ok: false,
          message: 'Registration validation failed.',
          code: 'VALIDATION_ERROR',
        }),
      }),
    );

    await expect(submitTeamRegistration(form)).rejects.toMatchObject({
      name: 'ApiError',
      message: 'Registration validation failed.',
      code: 'VALIDATION_ERROR',
    });
  });
});
