import { Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { EventCategory } from '../../types/expo';

interface CategoryManagerProps {
  categories: EventCategory[];
  saving: boolean;
  onSave: (categories: EventCategory[]) => Promise<void>;
}

export function CategoryManager({ categories, saving, onSave }: CategoryManagerProps) {
  const [draft, setDraft] = useState<EventCategory[]>(categories);

  const updateField = (index: number, patch: Partial<EventCategory>) => {
    setDraft((prev) => prev.map((cat, idx) => (idx === index ? { ...cat, ...patch } : cat)));
  };

  const addCategory = () => {
    setDraft((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: 'New Proposed Track',
        description: 'Describe what projects belong in this track.',
        guidelines: ['Bring a safe working prototype or live demo.'],
        evaluationCriteria: ['Innovation & impact (50%)', 'Technical execution (50%)'],
        iconName: 'Sparkles',
        isProposed: true,
      },
    ]);
  };

  const removeCategory = (index: number) => {
    if (draft.length <= 1) return;
    setDraft((prev) => prev.filter((_, idx) => idx !== index));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Manage Event Categories ({draft.length})
          </h2>
          <p className="text-xs text-slate-300">
            Add, edit, or remove proposed competition tracks. Changes sync immediately to Google
            Sheets and the public registration form.
          </p>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={addCategory}
            className="inline-flex items-center gap-2 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-4 py-2.5 text-xs font-bold text-[#00D9FF] transition hover:bg-[#00D9FF]/25"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => onSave(draft)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFC928] to-[#ffb300] px-5 py-2.5 text-xs font-extrabold text-[#080D2B] shadow-lg transition hover:brightness-105 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Categories'}
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {draft.map((cat, idx) => (
          <div key={cat.id} className="glass-card space-y-3 rounded-3xl p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#00D9FF]">Track #{idx + 1}</span>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={cat.isProposed}
                    onChange={(e) => updateField(idx, { isProposed: e.target.checked })}
                    className="accent-[#FFC928]"
                  />
                  Mark as Proposed
                </label>
                <button
                  type="button"
                  disabled={draft.length <= 1}
                  onClick={() => removeCategory(idx)}
                  className="rounded-lg border border-rose-400/35 bg-rose-500/15 p-1.5 text-rose-300 hover:bg-rose-500/30 disabled:opacity-40"
                  aria-label={`Delete ${cat.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300">Category Name</label>
              <input
                type="text"
                value={cat.name}
                onChange={(e) => updateField(idx, { name: e.target.value })}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2 text-sm text-white outline-none focus:border-[#00D9FF]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300">Description</label>
              <textarea
                rows={2}
                value={cat.description}
                onChange={(e) => updateField(idx, { description: e.target.value })}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2 text-xs text-white outline-none focus:border-[#00D9FF]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300">
                Project Guidelines (one per line)
              </label>
              <textarea
                rows={3}
                value={cat.guidelines.join('\n')}
                onChange={(e) =>
                  updateField(idx, {
                    guidelines: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                  })
                }
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2 text-xs text-white outline-none focus:border-[#00D9FF]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300">
                Evaluation Criteria (one per line)
              </label>
              <textarea
                rows={3}
                value={cat.evaluationCriteria.join('\n')}
                onChange={(e) =>
                  updateField(idx, {
                    evaluationCriteria: e.target.value
                      .split('\n')
                      .filter((line) => line.trim() !== ''),
                  })
                }
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#080D2B]/80 px-3 py-2 text-xs text-white outline-none focus:border-[#00D9FF]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
