import type { AdminRegistrationRecord } from '../types/expo';

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  // Guard against spreadsheet formula injection (=, +, -, @, tab, CR)
  const sanitized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(sanitized)) {
    return `"${sanitized.replace(/"/g, '""')}"`;
  }
  return sanitized;
}

export function buildRegistrationsCsv(records: AdminRegistrationRecord[]): string {
  const headers = [
    'Registration ID',
    'Submission Date',
    'Team Name',
    'Project Title',
    'Category',
    'Project Description',
    'Team Leader',
    'Member Count',
    'School Name',
    'District',
    'Teacher Name',
    'Teacher Phone',
    'Registration Status',
    'Members (Name | Class | Phone | Email)',
  ];

  const rows = records.map((rec) => {
    const memberSummary = rec.members
      .map((m) => `${m.studentName} (Class ${m.studentClass} | ${m.phone}${m.email ? ` | ${m.email}` : ''})`)
      .join('; ');

    return [
      rec.registrationId,
      rec.submissionDate,
      rec.teamName,
      rec.projectTitle,
      rec.category,
      rec.projectDescription,
      rec.teamLeader,
      rec.memberCount,
      rec.schoolName,
      rec.district,
      rec.teacherName,
      rec.teacherPhone,
      rec.status,
      memberSummary,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
}

export function downloadCsvFile(filename: string, csvContent: string): void {
  const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
