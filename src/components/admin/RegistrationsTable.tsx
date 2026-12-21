import { Check, Download, Eye, Printer, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { AdminRegistrationRecord, RegistrationStatus } from '../../types/expo';
import { buildRegistrationsCsv, downloadCsvFile } from '../../utils/csvExport';

interface RegistrationsTableProps {
  registrations: AdminRegistrationRecord[];
  updatingId: string | null;
  onUpdateStatus: (registrationId: string, status: RegistrationStatus) => Promise<void>;
}

export function RegistrationsTable({
  registrations,
  updatingId,
  onUpdateStatus,
}: RegistrationsTableProps) {
  const [search, setSearch] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('ALL');
  const [classFilter, setClassFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedTeam, setSelectedTeam] = useState<AdminRegistrationRecord | null>(null);

  const uniqueSchools = useMemo(
    () => Array.from(new Set(registrations.map((r) => r.schoolName).filter(Boolean))).sort(),
    [registrations],
  );
  const uniqueCategories = useMemo(
    () => Array.from(new Set(registrations.map((r) => r.category).filter(Boolean))).sort(),
    [registrations],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return registrations.filter((rec) => {
      if (schoolFilter !== 'ALL' && rec.schoolName !== schoolFilter) return false;
      if (categoryFilter !== 'ALL' && rec.category !== categoryFilter) return false;
      if (statusFilter !== 'ALL' && rec.status !== statusFilter) return false;
      if (
        classFilter !== 'ALL' &&
        !rec.members.some((m) => String(m.studentClass) === classFilter)
      ) {
        return false;
      }
      if (!q) return true;
      const hay = [
        rec.registrationId,
        rec.teamName,
        rec.projectTitle,
        rec.schoolName,
        rec.district,
        rec.teacherName,
        ...rec.members.map((m) => `${m.studentName} ${m.phone}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [registrations, search, schoolFilter, classFilter, categoryFilter, statusFilter]);

  const handleExportCsv = () => {
    const csv = buildRegistrationsCsv(filtered);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsvFile(`project-expo-2027-registrations-${stamp}.csv`, csv);
  };

  const statusBadge = (status: RegistrationStatus) => {
    if (status === 'Approved') {
      return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40';
    }
    if (status === 'Rejected') {
      return 'bg-rose-500/20 text-rose-300 border-rose-400/40';
    }
    return 'bg-amber-500/20 text-amber-300 border-amber-400/40';
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="no-print glass-card rounded-3xl p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, team, project, student, phone..."
              className="w-full rounded-xl border border-white/15 bg-[#080D2B]/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#00D9FF]"
            />
          </div>

          <select
            aria-label="Filter by School"
            value={schoolFilter}
            onChange={(e) => setSchoolFilter(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2.5 text-xs text-white outline-none focus:border-[#00D9FF]"
          >
            <option value="ALL">All Schools</option>
            {uniqueSchools.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Class"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2.5 text-xs text-white outline-none focus:border-[#00D9FF]"
          >
            <option value="ALL">All Classes (10–12)</option>
            <option value="10">Class 10th</option>
            <option value="11">Class 11th</option>
            <option value="12">Class 12th</option>
          </select>

          <select
            aria-label="Filter by Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2.5 text-xs text-white outline-none focus:border-[#00D9FF]"
          >
            <option value="ALL">All Categories</option>
            {uniqueCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2.5 text-xs text-white outline-none focus:border-[#00D9FF]"
          >
            <option value="ALL">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <p className="text-xs text-slate-300">
            Showing <span className="font-bold text-white">{filtered.length}</span> of{' '}
            <span className="font-bold text-white">{registrations.length}</span> registrations
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00D9FF] px-4 py-2 text-xs font-extrabold text-[#080D2B] transition hover:bg-white disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
            >
              <Printer className="h-4 w-4" />
              Print List
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="print-card glass-card overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/10 text-[11px] font-bold tracking-wider text-slate-200 uppercase">
              <tr>
                <th className="px-4 py-3.5">Reg ID</th>
                <th className="px-4 py-3.5">Team &amp; Project</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">School &amp; District</th>
                <th className="px-4 py-3.5">Members</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="no-print px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-sm text-slate-400">
                    No matching registrations found.
                  </td>
                </tr>
              ) : (
                filtered.map((rec) => (
                  <tr key={rec.registrationId} className="hover:bg-white/[0.03]">
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#00D9FF]">
                      {rec.registrationId}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">{rec.teamName}</p>
                      <p className="max-w-xs truncate text-xs text-slate-300">{rec.projectTitle}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-200">{rec.category}</td>
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-semibold text-white">{rec.schoolName}</p>
                      <p className="text-[11px] text-slate-400">{rec.district}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-xs">{rec.memberCount}</span>
                      <p className="text-[11px] text-slate-400">Lead: {rec.teamLeader}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusBadge(
                          rec.status,
                        )}`}
                      >
                        {rec.status}
                      </span>
                    </td>
                    <td className="no-print px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedTeam(rec)}
                          title="View complete team details"
                          className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200 hover:bg-white/15"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === rec.registrationId || rec.status === 'Approved'}
                          onClick={() => onUpdateStatus(rec.registrationId, 'Approved')}
                          title="Approve registration"
                          className="rounded-lg border border-emerald-400/35 bg-emerald-500/15 p-2 text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-40"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === rec.registrationId || rec.status === 'Rejected'}
                          onClick={() => onUpdateStatus(rec.registrationId, 'Rejected')}
                          title="Reject registration"
                          className="rounded-lg border border-rose-400/35 bg-rose-500/15 p-2 text-rose-300 hover:bg-rose-500/30 disabled:opacity-40"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team Details Modal */}
      {selectedTeam && (
        <div
          role="dialog"
          aria-modal="true"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="glass-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs font-bold text-[#00D9FF]">
                  {selectedTeam.registrationId}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {selectedTeam.teamName}
                </h3>
                <p className="text-sm text-slate-300">{selectedTeam.projectTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTeam(null)}
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-300 hover:bg-white/10"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs font-bold text-[#FFC928] uppercase">Project Description</p>
                <p className="mt-1.5 leading-relaxed text-slate-200">
                  {selectedTeam.projectDescription}
                </p>
              </div>

              {selectedTeam.projectRequirements && (
                <div className="rounded-2xl border border-[#00D9FF]/20 bg-[#00D9FF]/10 p-4">
                  <p className="text-xs font-bold text-[#00D9FF] uppercase">
                    Project / Student Requirements
                  </p>
                  <p className="mt-1.5 leading-relaxed text-slate-200">
                    {selectedTeam.projectRequirements}
                  </p>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4 text-xs">
                  <p className="font-bold text-[#00D9FF] uppercase">School &amp; Category</p>
                  <p className="mt-1.5 text-white">School: {selectedTeam.schoolName}</p>
                  <p className="text-slate-300">District: {selectedTeam.district}</p>
                  <p className="text-slate-300">Category: {selectedTeam.category}</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 text-xs">
                  <p className="font-bold text-[#00D9FF] uppercase">Teacher Mentor &amp; Lead</p>
                  <p className="mt-1.5 text-white">Leader: {selectedTeam.teamLeader}</p>
                  <p className="text-slate-300">Teacher: {selectedTeam.teacherName}</p>
                  <p className="text-slate-300">Teacher Phone: {selectedTeam.teacherPhone}</p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold text-[#00D9FF] uppercase">
                  Team Members ({selectedTeam.members.length})
                </p>
                <div className="space-y-2">
                  {selectedTeam.members.map((m, i) => (
                    <div
                      key={`${m.phone}-${i}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-bold text-white">{m.studentName}</span>{' '}
                        <span className="text-[#00D9FF]">(Class {m.studentClass}th)</span>
                        <p className="text-slate-400">{m.schoolName}</p>
                      </div>
                      <div className="text-right font-mono">
                        <p className="text-white">{m.phone}</p>
                        {m.email && <p className="text-slate-400">{m.email}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
