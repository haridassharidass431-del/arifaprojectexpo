import { BarChart3, Layers, ListChecks, LogOut, RefreshCw, Settings } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminStats } from '../components/admin/AdminStats';
import { CategoryManager } from '../components/admin/CategoryManager';
import { EventSettingsManager } from '../components/admin/EventSettingsManager';
import { RegistrationsTable } from '../components/admin/RegistrationsTable';
import { useEventConfig } from '../context/EventContext';
import {
  ApiError,
  fetchAdminDashboard,
  saveAdminCategories,
  saveAdminSettings,
  updateRegistrationStatus,
  type AdminDashboardPayload,
  type AdminLoginResponse,
} from '../services/api';
import type { EventCategory, EventSettings, RegistrationStatus } from '../types/expo';

const SESSION_KEY = 'ait_expo27_admin_session';

type AdminTab = 'overview' | 'registrations' | 'categories' | 'settings';

export function AdminPage() {
  const { setLocalCategories, setLocalSettings } = useEventConfig();

  const [session, setSession] = useState<AdminLoginResponse | null>(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as AdminLoginResponse;
      if (Date.parse(parsed.expiresAt) > Date.now()) {
        return parsed;
      }
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      return null;
    }
    return null;
  });

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [dashboard, setDashboard] = useState<AdminDashboardPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const loadDashboard = useCallback(async (token: string) => {
    setLoading(true);
    setFeedback(null);
    try {
      const data = await fetchAdminDashboard(token);
      setDashboard(data);
    } catch (err) {
      if (err instanceof ApiError && err.code === 'UNAUTHORIZED') {
        sessionStorage.removeItem(SESSION_KEY);
        setSession(null);
      }
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to load dashboard data.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (session?.token) {
      void loadDashboard(session.token);
    }
  }, [session, loadDashboard]);

  const handleLoginSuccess = (nextSession: AdminLoginResponse) => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    } catch {
      // Ignore storage errors
    }
    setSession(nextSession);
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setSession(null);
    setDashboard(null);
  };

  const handleUpdateStatus = async (registrationId: string, status: RegistrationStatus) => {
    if (!session) return;
    setUpdatingId(registrationId);
    setFeedback(null);
    try {
      await updateRegistrationStatus(session.token, registrationId, status);
      await loadDashboard(session.token);
      setFeedback({ type: 'ok', text: `Registration ${registrationId} marked as ${status}.` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to update registration status.',
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSaveCategories = async (nextCategories: EventCategory[]) => {
    if (!session) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await saveAdminCategories(session.token, nextCategories);
      setLocalCategories(res.categories);
      setDashboard((prev) => (prev ? { ...prev, categories: res.categories } : prev));
      setFeedback({ type: 'ok', text: 'Event categories updated and synced to Google Sheets.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to save categories.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSettings = async (nextSettings: EventSettings) => {
    if (!session) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await saveAdminSettings(session.token, nextSettings);
      setLocalSettings(res.settings);
      setDashboard((prev) => (prev ? { ...prev, settings: res.settings } : prev));
      setFeedback({ type: 'ok', text: 'Event settings updated in Google Sheets.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to save event settings.',
      });
    } finally {
      setSaving(false);
    }
  };

  if (!session) {
    return (
      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <AdminLogin onSuccess={handleLoginSuccess} />
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: typeof BarChart3 }> = [
    { id: 'overview', label: 'Overview & Stats', icon: BarChart3 },
    { id: 'registrations', label: 'Registrations', icon: ListChecks },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'settings', label: 'Event Settings', icon: Settings },
  ];

  return (
    <div className="py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="no-print flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#00D9FF] uppercase">
              Authenticated Organizer Session ({session.username})
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              PROJECT EXPO 2027 — Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(session.token)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh Data
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/15 px-4 py-2.5 text-xs font-bold text-rose-200 transition hover:bg-rose-500/25"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="no-print mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-[#1746D2] to-[#762BDF] text-white shadow-lg'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            role="status"
            className={`no-print mt-5 rounded-2xl border px-4 py-3 text-xs font-medium sm:text-sm ${
              feedback.type === 'ok'
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                : 'border-rose-400/40 bg-rose-500/15 text-rose-200'
            }`}
          >
            {feedback.text}
          </div>
        )}

        <div className="mt-6">
          {loading && !dashboard ? (
            <div className="glass-card rounded-3xl p-12 text-center text-sm text-slate-300">
              Loading live registrations and statistics from Google Sheets...
            </div>
          ) : dashboard ? (
            <>
              {activeTab === 'overview' && <AdminStats stats={dashboard.stats} />}
              {activeTab === 'registrations' && (
                <RegistrationsTable
                  registrations={dashboard.registrations}
                  updatingId={updatingId}
                  onUpdateStatus={handleUpdateStatus}
                />
              )}
              {activeTab === 'categories' && (
                <CategoryManager
                  categories={dashboard.categories}
                  saving={saving}
                  onSave={handleSaveCategories}
                />
              )}
              {activeTab === 'settings' && (
                <EventSettingsManager
                  settings={dashboard.settings}
                  saving={saving}
                  onSave={handleSaveSettings}
                />
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
