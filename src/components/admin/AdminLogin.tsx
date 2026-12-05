import { AlertTriangle, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ApiError, adminLogin, isBackendConfigured, type AdminLoginResponse } from '../../services/api';

interface AdminLoginProps {
  onSuccess: (session: AdminLoginResponse) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const backendConfigured = isBackendConfigured();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError('Enter both your server-configured admin username and password.');
      return;
    }

    setLoading(true);
    try {
      const session = await adminLogin(username, password);
      onSuccess(session);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to authenticate with the server.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-10">
      <div className="glass-card rounded-3xl p-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1746D2] to-[#762BDF] text-[#00D9FF] shadow-lg">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-white">
          Organizer Admin Sign In
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Protected route. Credentials are verified exclusively on the Google Apps Script server—no
          default password exists in frontend code.
        </p>

        {!backendConfigured && (
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-400/40 bg-amber-500/15 p-3.5 text-xs text-amber-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC928]" />
            <span>
              <code>VITE_APPS_SCRIPT_URL</code> is not set yet. Connect your Google Apps Script
              Web App and initialize <code>setupAdminCredentials()</code> first.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-username" className="block text-xs font-semibold text-slate-200">
              Admin Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Configured ADMIN_USERNAME"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-200">
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/30"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-xs text-rose-100"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#1746D2] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verifying on Server...</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                <span>Sign In to Admin Dashboard</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
