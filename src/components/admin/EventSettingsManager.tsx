import { Save } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { DEFAULT_EVENT_SETTINGS, EVENT_REGISTRATION_DEADLINE } from '../../config/eventConfig';
import type { EventSettings } from '../../types/expo';

interface EventSettingsManagerProps {
  settings: EventSettings;
  saving: boolean;
  onSave: (settings: EventSettings) => Promise<void>;
}

export function EventSettingsManager({ settings, saving, onSave }: EventSettingsManagerProps) {
  const [form, setForm] = useState<EventSettings>({
    ...settings,
    eventDate: DEFAULT_EVENT_SETTINGS.eventDate,
    eventIsoDate: DEFAULT_EVENT_SETTINGS.eventIsoDate,
    registrationDeadline: EVENT_REGISTRATION_DEADLINE,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      ...form,
      eventDate: DEFAULT_EVENT_SETTINGS.eventDate,
      eventIsoDate: DEFAULT_EVENT_SETTINGS.eventIsoDate,
      registrationDeadline: EVENT_REGISTRATION_DEADLINE,
    });
  };

  const fields: Array<{ key: keyof EventSettings; label: string; fullWidth?: boolean; fixed?: boolean }> = [
    { key: 'eventName', label: 'Event Name' },
    { key: 'tagline', label: 'Event Tagline' },
    { key: 'eventDate', label: 'Display Event Date', fixed: true },
    { key: 'registrationDeadline', label: 'Registration Deadline', fixed: true },
    { key: 'collegeName', label: 'College Name' },
    { key: 'venue', label: 'Event Venue' },
    { key: 'address', label: 'Campus Address', fullWidth: true },
    { key: 'contactNumber', label: 'Contact Number' },
    { key: 'whatsappNumber', label: 'WhatsApp Number (digits with 91)' },
    { key: 'email', label: 'Official Email' },
    { key: 'websiteUrl', label: 'Official College URL' },
    { key: 'prizeDetails', label: 'Prize Details', fullWidth: true },
    { key: 'certificateNote', label: 'Certificate Note', fullWidth: true },
  ];

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Manage Event Information</h2>
          <p className="text-xs text-slate-300">
            Updates event information. Event date and registration deadline are fixed.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-5 py-2.5 text-xs font-extrabold text-[#080D2B] shadow-lg transition hover:brightness-105 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Event Settings'}
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className={field.fullWidth ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-semibold text-slate-200">{field.label}</label>
            <input
              type="text"
              value={form[field.key]}
              readOnly={field.fixed}
              onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: e.target.value }))}
              className={`mt-1.5 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-4 py-2.5 text-sm text-white outline-none focus:border-[#00D9FF] ${field.fixed ? 'cursor-not-allowed opacity-75' : ''}`}
            />
          </div>
        ))}
      </div>
    </form>
  );
}
