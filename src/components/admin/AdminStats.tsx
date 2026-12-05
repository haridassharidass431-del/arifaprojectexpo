import { CheckCircle2, Clock, GraduationCap, School, Users, XCircle } from 'lucide-react';
import type { AdminDashboardStats } from '../../types/expo';

export function AdminStats({ stats }: { stats: AdminDashboardStats }) {
  const maxClassCount = Math.max(1, stats.classCounts['10'], stats.classCounts['11'], stats.classCounts['12']);
  const categoryEntries = Object.entries(stats.categoryCounts).sort((a, b) => b[1] - a[1]);
  const maxCategoryCount = Math.max(1, ...categoryEntries.map(([, v]) => v));

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">Total Teams</span>
            <Users className="h-5 w-5 text-[#00D9FF]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-white">{stats.totalTeams}</p>
          <p className="mt-1 text-xs text-slate-300">
            {stats.statusCounts.Approved} approved • {stats.statusCounts.Pending} pending
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Total Students
            </span>
            <GraduationCap className="h-5 w-5 text-[#FFC928]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-white">{stats.totalStudents}</p>
          <p className="mt-1 text-xs text-slate-300">Eligible Classes 10, 11 &amp; 12</p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Total Schools
            </span>
            <School className="h-5 w-5 text-[#00D9FF]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-white">{stats.totalSchools}</p>
          <p className="mt-1 text-xs text-slate-300">Distinct participating institutions</p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
            Review Breakdown
          </span>
          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-emerald-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5" /> Approved
              </span>
              <span className="font-mono font-bold">{stats.statusCounts.Approved}</span>
            </div>
            <div className="flex items-center justify-between text-amber-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> Pending
              </span>
              <span className="font-mono font-bold">{stats.statusCounts.Pending}</span>
            </div>
            <div className="flex items-center justify-between text-rose-300">
              <span className="inline-flex items-center gap-1.5">
                <XCircle className="h-3.5 w-3.5" /> Rejected
              </span>
              <span className="font-mono font-bold">{stats.statusCounts.Rejected}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Class-wise & Category-wise Statistics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card rounded-3xl p-6">
          <h3 className="font-display text-lg font-bold text-white">
            Class-wise Student Statistics
          </h3>
          <div className="mt-5 space-y-4">
            {(['10', '11', '12'] as const).map((cls) => {
              const count = stats.classCounts[cls] || 0;
              const pct = Math.round((count / maxClassCount) * 100);
              return (
                <div key={cls}>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-200">Class {cls}th Students</span>
                    <span className="font-mono text-[#00D9FF]">{count}</span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1746D2] to-[#00D9FF]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <h3 className="font-display text-lg font-bold text-white">
            Category-wise Team Statistics
          </h3>
          {categoryEntries.length === 0 ? (
            <p className="mt-4 text-sm text-slate-400">No team registrations recorded yet.</p>
          ) : (
            <div className="mt-5 space-y-3.5">
              {categoryEntries.map(([name, count]) => {
                const pct = Math.round((count / maxCategoryCount) * 100);
                return (
                  <div key={name}>
                    <div className="flex justify-between gap-3 text-xs font-semibold">
                      <span className="truncate text-slate-200">{name}</span>
                      <span className="font-mono text-[#FFC928]">{count}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#762BDF] to-[#FFC928]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
