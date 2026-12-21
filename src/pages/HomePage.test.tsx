import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { EventProvider } from '../context/EventContext';
import { LanguageProvider } from '../context/LanguageContext';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('renders the official poster banner inside the website', () => {
    render(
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
  });
});
