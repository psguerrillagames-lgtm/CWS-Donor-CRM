import type { AiReviewFlow } from '@/types/crm';
import { cn } from '@/lib/utils';

interface AiSuggestionsPanelProps {
  flow: AiReviewFlow;
  summaryText: string;
  reminders: string[];
  draftReminders: string[];
  onDraftReminderChange: (index: number, value: string) => void;
  onRunScenario: (flow: Exclude<AiReviewFlow, 'pending'>) => void;
  onSaveInlineEdits: () => void;
}

const PANEL_BORDER_CLASS: Record<AiReviewFlow, string> = {
  pending: 'border-dark-ai-accent/60',
  accept: 'border-dark-success/60',
  edit: 'border-dark-ai-accent/60',
  reject: 'border-dark-error/60',
};

export function AiSuggestionsPanel({
  flow,
  summaryText,
  reminders,
  draftReminders,
  onDraftReminderChange,
  onRunScenario,
  onSaveInlineEdits,
}: AiSuggestionsPanelProps) {
  return (
    <section
      id="ai-panel"
      aria-label="AI Suggestions Panel"
      data-liquid-cursor
      className={cn(
        'lg:col-span-6 glass-panel rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md reveal-stagger',
        PANEL_BORDER_CLASS[flow]
      )}
      style={{ animationDelay: '0.3s' }}
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-white/15">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-dark-ai-accent text-[22px]"
              aria-hidden="true"
            >
              psychology
            </span>
            <h2 className="font-title text-title-lg font-normal text-dark-on-surface">
              AI Suggestions Panel
            </h2>
          </div>

          {flow === 'pending' && (
            <span
              id="ai-approval-pill"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-warning/20 border border-dark-warning/50 text-dark-warning font-label text-label-sm"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                warning
              </span>
              <span>Unapproved AI Draft</span>
            </span>
          )}
          {flow === 'accept' && (
            <span
              id="ai-approval-pill"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-success/20 border border-dark-success/50 text-dark-success font-label text-label-sm"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                check_circle
              </span>
              <span>Staff Approved</span>
            </span>
          )}
          {flow === 'edit' && (
            <span
              id="ai-approval-pill"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-ai-accent/20 border border-dark-ai-accent/50 text-dark-ai-accent font-label text-label-sm"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                edit
              </span>
              <span>Inline Editing Active</span>
            </span>
          )}
          {flow === 'reject' && (
            <span
              id="ai-approval-pill"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-error/20 border border-dark-error/50 text-dark-error font-label text-label-sm"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                cancel
              </span>
              <span>Rejected by Staff</span>
            </span>
          )}
        </header>

        <div className="p-gutter-md rounded bg-dark-ai-accent/15 border border-dark-ai-accent/40 text-dark-on-surface flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm uppercase text-dark-ai-accent">
              AI-Generated Call Summary
            </span>
            <div className="flex items-center gap-1" aria-label="AI typing indicator">
              <span className="w-1.5 h-1.5 rounded-full bg-dark-ai-accent typing-dot" />
              <span className="w-1.5 h-1.5 rounded-full bg-dark-ai-accent typing-dot" />
              <span className="w-1.5 h-1.5 rounded-full bg-dark-ai-accent typing-dot" />
            </div>
          </div>
          <p id="ai-summary-text" className="font-body text-body-md font-light">
            {summaryText}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-label text-label-md font-light text-dark-on-surface-variant">
            Key Points Extracted
          </h3>
          <ul className="list-disc pl-5 flex flex-col gap-gutter-xs font-body text-body-sm font-light text-dark-on-surface">
            <li>Interested in Wild Shaale program expansion</li>
            <li>Mentioned corporate matching gift program</li>
            <li>Wants quarterly updates instead of monthly</li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-label text-label-md font-light text-dark-on-surface-variant">
            Suggested Follow-up Reminders
          </h3>

          {flow !== 'edit' ? (
            <div id="reminders-view" className="flex flex-col gap-gutter-xs">
              {reminders.map((reminder, idx) => (
                <div
                  key={`${idx}-${reminder}`}
                  className="p-gutter-sm rounded bg-white/10 border border-white/15 font-body text-body-sm font-light text-dark-on-surface"
                >
                  {reminder}
                </div>
              ))}
            </div>
          ) : (
            <div id="reminders-edit" className="flex flex-col gap-gutter-xs">
              {draftReminders.map((val, idx) => (
                <input
                  key={idx}
                  id={`edit-rem-${idx + 1}`}
                  type="text"
                  value={val}
                  onChange={(e) => onDraftReminderChange(idx, e.target.value)}
                  className="w-full rounded border-dark-ai-accent bg-white/10 text-dark-on-surface text-body-sm"
                />
              ))}
              <button
                type="button"
                data-magnetic
                onClick={onSaveInlineEdits}
                className="liquid-btn self-start px-gutter-md py-gutter-xs rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md"
              >
                Save &amp; Approve Edits
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="pt-gutter-md border-t border-white/15 flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            data-magnetic
            onClick={() => onRunScenario('accept')}
            className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              check
            </span>
            <span>Accept All</span>
          </button>
          <button
            type="button"
            data-magnetic
            onClick={() => onRunScenario('edit')}
            className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full glass-panel text-dark-on-surface font-label text-label-md font-light uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              edit
            </span>
            <span>Edit</span>
          </button>
          <button
            type="button"
            data-magnetic
            onClick={() => onRunScenario('reject')}
            className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-dark-error/20 border border-dark-error/50 text-dark-error font-label text-label-md uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
            <span>Reject</span>
          </button>
        </div>
        <p className="font-mono text-mono-sm text-dark-on-surface-variant flex items-center gap-gutter-xs">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            verified_user
          </span>
          <span>All AI suggestions require staff approval</span>
        </p>
      </div>
    </section>
  );
}
