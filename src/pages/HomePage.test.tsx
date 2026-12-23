import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { EventProvider } from '../context/EventContext';
import { LanguageProvider } from '../context/LanguageContext';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('renders the official poster, AIIC photo, and requested hero controls', () => {
    const { container } = render(
      <EventProvider>
        <LanguageProvider>
          <MemoryRouter>
            <HomePage />
          </MemoryRouter>
        </LanguageProvider>
      </EventProvider>,
    );

    expect(
      screen.getByRole('img', { name: 'Project Expo 2K27 official poster' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'PROJECT EXPO 2027 — Annual School Level Project Exhibition & Competition',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Arifa Innovation and Incubation Council Workspace' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('Event Highlights')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'How to Join' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'How to Participate' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Ready to Present Your Idea at/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Register Team Now' })).not.toBeInTheDocument();
    expect(screen.getByRole('alert', { name: /Registration Deadline/i })).toBeInTheDocument();
    expect(container.querySelector('.countdown-unique')).toBeInTheDocument();

    const whatsappLinks = screen.getAllByRole('link', { name: 'Join WhatsApp Help Group' });
    expect(whatsappLinks.some((link) => link.getAttribute('href') === 'https://chat.whatsapp.com/EEpyw7dYB1dGdzJ03jU1LQ')).toBe(true);
  });
});
