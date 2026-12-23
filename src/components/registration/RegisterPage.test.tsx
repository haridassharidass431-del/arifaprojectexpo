import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { EventProvider } from '../../context/EventContext';
import { LanguageProvider } from '../../context/LanguageContext';
import { RegisterPage } from '../../pages/RegisterPage';

describe('RegisterPage validation & honest backend warning', () => {
  it('renders registration portal, lets user toggle 1-3 members, and shows validation errors without faking success', async () => {
    render(
      <EventProvider>
        <LanguageProvider>
          <MemoryRouter>
            <RegisterPage />
          </MemoryRouter>
        </LanguageProvider>
      </EventProvider>,
    );

    expect(screen.getByText('Your Expo Entry')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Registration Requirements' })).toBeInTheDocument();
    expect(screen.getByText('Teams have 1–3 students from the same school.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /School Village Name/i })).toHaveValue('');
    expect(screen.getByRole('textbox', { name: /Project \/ Student Requirements/i })).toHaveValue('');

    // Switch to 3 students and verify Member 3 fields render
    fireEvent.click(screen.getByRole('button', { name: /3 Students/i }));
    expect(screen.getByText(/Student Member 3/i)).toBeInTheDocument();

    // Submit empty form -> must display validation errors and never fake success
    fireEvent.click(screen.getByRole('button', { name: /Submit Team Registration/i }));

    expect(await screen.findByText(/Project title is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/School village name is required/i)).toBeInTheDocument();
    expect(screen.queryByRole('textbox', { name: /Team Name/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('combobox', { name: /Team Leader/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Registration Confirmed/i)).not.toBeInTheDocument();
  });
});
