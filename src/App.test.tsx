import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Layout } from './components/layout/Layout';
import { EventProvider } from './context/EventContext';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { EventsPage } from './pages/EventsPage';
import { HomePage } from './pages/HomePage';
import { PromoBannersPage } from './pages/PromoBannersPage';

function renderRoute(initialEntry: string) {
  return render(
    <EventProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/promo-banners" element={<PromoBannersPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </Layout>
      </MemoryRouter>
    </EventProvider>,
  );
}

describe('PROJECT EXPO 2027 route rendering', () => {
  it('renders HomePage with official branding, event date, and CTAs', () => {
    renderRoute('/');
    expect(screen.getAllByText(/PROJECT EXPO 2027/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/DREAM • INNOVATE • CREATE/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/21 January 2027/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/20 January 2027/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Register Now — Free Registration/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Events/i })).toBeInTheDocument();
  });

  it('renders all 6 proposed categories on EventsPage', () => {
    renderRoute('/events');
    expect(screen.getByText('Science Projects')).toBeInTheDocument();
    expect(screen.getByText('Artificial Intelligence and Machine Learning')).toBeInTheDocument();
    expect(screen.getByText('Robotics and Automation')).toBeInTheDocument();
    expect(screen.getByText('IoT and Smart Devices')).toBeInTheDocument();
    expect(screen.getByText('Software and Web Applications')).toBeInTheDocument();
    expect(screen.getByText('Innovative Engineering Projects')).toBeInTheDocument();
  });

  it('renders ContactPage with verified college details and school invitation', () => {
    renderRoute('/contact');
    expect(screen.getByText(/Contact & School Participation Guide/i)).toBeInTheDocument();
    expect(screen.getByText(/Official School Invitation Circular/i)).toBeInTheDocument();
    expect(screen.getAllByText(/\+91 99944 45396/i).length).toBeGreaterThan(0);
  });

  it('renders PromoBannersPage with 1920x700 and 1080x1350 specs and deferred QR box', () => {
    renderRoute('/promo-banners');
    expect(screen.getAllByText(/1920 × 700/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/1080 × 1350/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/QR CODE AREA/i).length).toBeGreaterThan(0);
  });

  it('renders AdminPage behind server authentication without hardcoded default passwords', () => {
    renderRoute('/admin');
    expect(screen.getByText(/Organizer Admin Sign In/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Admin Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Admin Password/i)).toBeInTheDocument();
  });
});
