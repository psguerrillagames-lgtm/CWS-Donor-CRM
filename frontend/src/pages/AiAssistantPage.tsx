import { useState } from 'react';
import { SidebarLayout } from '@/components/ui/SidebarLayout';
import { EdgeBlurMarqueeHero } from '@/components/ui/EdgeBlurMarqueeHero';
import { AiCallSimulation } from '@/components/assistant/AiCallSimulation';
import { AiSuggestionsPanel } from '@/components/assistant/AiSuggestionsPanel';
import { useLiquidEffects } from '@/hooks/useLiquidEffects';
import type { AiReviewFlow } from '@/types/crm';

const DEFAULT_NOTES =
  'Discussed Wild Shaale Bandipur workshops. Donor asked about corporate matching gift eligibility and requested quarterly email cadence.';
const DEFAULT_SUMMARY =
  'Priya Sharma expressed strong enthusiasm for expanding Wild Shaale workshops, noted potential corporate gift matching through her employer, and requested switching communications from monthly to quarterly.';
const DEFAULT_REMINDERS = [
  'Send Wild Shaale impact report by Dec 20',
  'Check if employer has matching gift program',
  'Update communication preference to quarterly',
];

export function AiAssistantPage() {
  const [callNotes, setCallNotes] = useState(DEFAULT_NOTES);
  const [summaryText, setSummaryText] = useState(DEFAULT_SUMMARY);
  const [reminders, setReminders] = useState<string[]>(DEFAULT_REMINDERS);
  const [draftReminders, setDraftReminders] = useState<string[]>(DEFAULT_REMINDERS);
  const [flow, setFlow] = useState<AiReviewFlow>('pending');

  useLiquidEffects(`assistant-${flow}`);

  const handleGenerateAiNotes = () => {
    const trimmed = callNotes.trim();
    if (trimmed) {
      setSummaryText(`AI Summary: ${trimmed}`);
    }
    setFlow('pending');
  };

  const handleRunScenario = (nextFlow: Exclude<AiReviewFlow, 'pending'>) => {
    if (nextFlow === 'edit') {
      setDraftReminders(reminders);
    }
    setFlow(nextFlow);
  };

  const handleSaveInlineEdits = () => {
    setReminders(draftReminders);
    setFlow('accept');
  };

  return (
    <SidebarLayout badgeLabel="DEMONSTRATION">
      <header className="glass-panel border-b border-white/15 px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded bg-dark-ai-accent/20 border border-dark-ai-accent/50 text-dark-ai-accent flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                auto_awesome
              </span>
            </span>
            <h1 className="font-headline text-headline-lg font-light tracking-wide text-dark-on-surface">
              AI Assistant - Call Notes &amp; Reminders
            </h1>
          </div>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-dark-ai-accent/20 border border-dark-ai-accent/40 text-dark-ai-accent font-mono text-mono-sm">
            Human-in-the-Loop Workflow
          </span>
        </div>
        <div
          role="alert"
          className="px-gutter-md py-gutter-sm rounded bg-dark-warning/15 border border-dark-warning/40 text-dark-warning flex items-center gap-gutter-sm"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            warning
          </span>
          <span className="font-label text-label-md font-normal">
            DEMONSTRATION - All interactions simulated with dummy data
          </span>
        </div>
      </header>

      <EdgeBlurMarqueeHero
        ariaLabel="AI Assistant Conservation Hero"
        heightClass="h-[260px]"
        compactImages
        animationDelay="0.08s"
        cardPaddingClass="py-gutter-md gap-gutter-xs"
        cardStyle={{ background: 'rgba(10, 31, 18, 0.82)' }}
      >
        <span className="px-gutter-sm py-gutter-xs rounded-full bg-forest-deep border border-dark-ai-accent/50 text-dark-ai-accent font-mono text-mono-sm uppercase tracking-widest">
          Human-in-the-Loop AI
        </span>
        <h2 className="font-headline text-headline-md font-light tracking-wide text-dark-on-surface text-balance">
          Conservation <span className="text-champagne-gold font-normal">Call Intelligence</span>
        </h2>
        <p className="font-body text-body-sm font-light text-dark-on-surface-variant text-balance">
          AI-extracted call summaries and stewardship reminders—every update requires staff
          sign-off.
        </p>
      </EdgeBlurMarqueeHero>

      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-7xl w-full mx-auto">
        {/* TEST SCENARIOS SECTION */}
        <section
          aria-label="Test Scenarios"
          data-liquid-cursor
          className="glass-panel rounded-lg p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md reveal-stagger"
          style={{ animationDelay: '0.1s' }}
        >
          <div>
            <h2 className="font-title text-title-md font-normal text-dark-on-surface">
              Interactive Test Scenarios
            </h2>
            <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
              Preview how staff approval, inline editing, or rejection updates the donor record
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              data-magnetic
              onClick={() => handleRunScenario('accept')}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full bg-dark-success/20 border border-dark-success/50 text-dark-on-surface font-label text-label-md"
            >
              Test: Accept Flow
            </button>
            <button
              type="button"
              data-magnetic
              onClick={() => handleRunScenario('edit')}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full bg-dark-ai-accent/20 border border-dark-ai-accent/50 text-dark-on-surface font-label text-label-md"
            >
              Test: Edit Flow
            </button>
            <button
              type="button"
              data-magnetic
              onClick={() => handleRunScenario('reject')}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full bg-dark-error/20 border border-dark-error/50 text-dark-on-surface font-label text-label-md"
            >
              Test: Reject Flow
            </button>
          </div>
        </section>

        {/* MAIN INTERFACE - Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <AiCallSimulation
            callNotes={callNotes}
            onCallNotesChange={setCallNotes}
            onGenerateAiNotes={handleGenerateAiNotes}
          />
          <AiSuggestionsPanel
            flow={flow}
            summaryText={summaryText}
            reminders={reminders}
            draftReminders={draftReminders}
            onDraftReminderChange={(idx, val) =>
              setDraftReminders((prev) => prev.map((item, i) => (i === idx ? val : item)))
            }
            onRunScenario={handleRunScenario}
            onSaveInlineEdits={handleSaveInlineEdits}
          />
        </div>

        {/* HISTORY SECTION */}
        <section
          aria-label="Approval History and Task Sync"
          data-liquid-cursor
          className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-title text-title-lg font-normal text-dark-on-surface">
                Donor Timeline &amp; Task Sync
              </h2>
              <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
                Accepted notes and reminders appear in Priya Sharma&apos;s record only after staff
                review
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-sm font-light text-dark-on-surface-variant">
                Workflow Status:
              </span>
              {flow === 'accept' && (
                <span
                  id="history-status-badge"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-dark-success/20 border border-dark-success/50 text-dark-success font-label text-label-sm"
                >
                  Pending Review → Scheduled
                </span>
              )}
              {flow === 'edit' && (
                <span
                  id="history-status-badge"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-dark-warning/20 border border-dark-warning/50 text-dark-warning font-label text-label-sm"
                >
                  Editing Before Approval
                </span>
              )}
              {flow === 'reject' && (
                <span
                  id="history-status-badge"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-dark-error/20 border border-dark-error/50 text-dark-error font-label text-label-sm"
                >
                  Discarded — Not Logged
                </span>
              )}
              {flow === 'pending' && (
                <span
                  id="history-status-badge"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-dark-warning/20 border border-dark-warning/40 text-dark-warning font-label text-label-sm"
                >
                  Pending Review
                </span>
              )}
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="p-gutter-md rounded bg-white/10 border border-white/15 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-champagne-gold uppercase">
                Donor Timeline Entry
              </span>
              <p id="timeline-sync-text" className="font-body text-body-md font-light text-dark-on-surface">
                {flow === 'accept'
                  ? 'Approved call note added to Priya Sharma’s Relationship History Timeline (Dec 17, 2026).'
                  : flow === 'reject'
                    ? 'AI draft rejected. No note was written to Priya Sharma’s timeline.'
                    : 'Awaiting staff approval before posting call summary to Priya Sharma’s timeline.'}
              </p>
            </div>
            <div className="p-gutter-md rounded bg-white/10 border border-white/15 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-champagne-gold uppercase">
                Task List Reminder
              </span>
              <p id="task-sync-text" className="font-body text-body-md font-light text-dark-on-surface">
                {flow === 'accept'
                  ? `Scheduled: "${reminders[0]}" + ${Math.max(0, reminders.length - 1)} follow-up tasks.`
                  : flow === 'reject'
                    ? '0 reminders scheduled. Rejection logged in audit trail.'
                    : '3 suggested reminders queued (not yet scheduled).'}
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="glass-panel rounded px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md text-body-sm font-light text-dark-on-surface-variant">
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <span className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-[16px] text-champagne-gold"
                aria-hidden="true"
              >
                shield
              </span>
              No real donor data used
            </span>
            <span className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-[16px] text-champagne-gold"
                aria-hidden="true"
              >
                mark_email_unread
              </span>
              No automatic messages sent to donors
            </span>
            <span className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-[16px] text-champagne-gold"
                aria-hidden="true"
              >
                history
              </span>
              All actions logged for review
            </span>
          </div>
          <span className="font-mono text-mono-sm text-champagne-gold">CWS AI Prototype v1.0</span>
        </footer>
      </main>
    </SidebarLayout>
  );
}
