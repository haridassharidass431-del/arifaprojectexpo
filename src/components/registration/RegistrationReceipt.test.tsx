import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RegistrationReceipt } from './RegistrationReceipt';
import { EventProvider } from '../../context/EventContext';
import { LanguageProvider } from '../../context/LanguageContext';
import type { RegistrationSubmissionResult } from '../../types/expo';

const result: RegistrationSubmissionResult = {
  registrationId: 'EXPO-2027-001',
  submissionDate: '2027-01-01T10:00:00.000Z',
  teamName: 'Test Team',
  projectTitle: 'Clean Water Model',
  category: 'Science Projects',
  projectDescription: 'A project demonstrating clean water filtration.',
  teamLeader: 'A Student',
  memberCount: 1,
  schoolName: 'Example School',
  district: 'Nagapattinam',
  teacherName: '',
  teacherPhone: '',
  status: 'Pending',
  members: [
    {
      fullName: 'A Student',
      studentClass: '10',
      schoolName: 'Example School',
      phone: '9876543210',
      email: '',
    },
  ],
};

describe('RegistrationReceipt', () => {
  it('shows the registration token and print controls before the detailed receipt', () => {
    render(
      <EventProvider>
        <LanguageProvider>
          <RegistrationReceipt result={result} onRegisterAnother={() => {}} />
        </LanguageProvider>
      </EventProvider>,
    );

    const token = screen.getAllByText('EXPO-2027-001')[0];
    const printButton = screen.getByRole('button', { name: 'Print Registration Receipt' });
    const receiptDetails = screen.getByText('Team & Project Information');

    expect(screen.getByText('Successful')).toBeInTheDocument();
    expect(token.compareDocumentPosition(printButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(printButton.compareDocumentPosition(receiptDetails) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
