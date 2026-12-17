interface AiCallSimulationProps {
  callNotes: string;
  onCallNotesChange: (value: string) => void;
  onGenerateAiNotes: () => void;
}

export function AiCallSimulation({
  callNotes,
  onCallNotesChange,
  onGenerateAiNotes,
}: AiCallSimulationProps) {
  return (
    <section
      aria-label="Active Call Simulation"
      data-liquid-cursor
      className="lg:col-span-6 glass-panel rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md reveal-stagger"
      style={{ animationDelay: '0.2s' }}
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="p-gutter-md rounded bg-white/10 border border-white/15 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <img
              src="/images/image_7.png"
              alt="Priya Sharma"
              className="w-11 h-11 rounded-full object-cover border border-champagne-gold/60"
            />
            <div>
              <p className="font-title text-title-md font-normal text-dark-on-surface">
                Priya Sharma - Individual Donor
              </p>
              <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
                Wild Shaale Supporter · Bengaluru
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-success/20 border border-dark-success/40 text-dark-on-surface font-label text-label-sm">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              call
            </span>
            <span>Call Active</span>
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <p className="font-label text-label-md font-light text-dark-on-surface-variant">
            Real-time Transcription (Simulated)
          </p>
          <div className="p-gutter-md rounded bg-white/5 border border-white/15 flex flex-col gap-gutter-sm">
            <div className="p-gutter-sm rounded glass-panel">
              <p className="font-label text-label-sm text-dark-on-surface">Ananya (CWS Staff)</p>
              <p className="font-body text-body-sm font-light text-dark-on-surface">
                &ldquo;Thank you so much for your ₹1,25,000 contribution to Wild Shaale, Priya!
                Would you like to see the Bandipur school report?&rdquo;
              </p>
            </div>
            <div className="p-gutter-sm rounded bg-champagne-gold/15 border border-champagne-gold/30 text-dark-on-surface">
              <p className="font-label text-label-sm text-dark-on-surface">
                Priya Sharma (Donor)
              </p>
              <p className="font-body text-body-sm font-light">
                &ldquo;Yes! I&apos;m very interested in the Wild Shaale program expansion. Also, my
                employer has a corporate matching gift program—and could you switch me to quarterly
                updates instead of monthly?&rdquo;
              </p>
            </div>
          </div>
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md font-light text-dark-on-surface">
            Call Script / Staff Scratchpad
          </span>
          <textarea
            id="call-notes-input"
            rows={3}
            value={callNotes}
            onChange={(e) => onCallNotesChange(e.target.value)}
            className="w-full rounded border-white/20 bg-white/10 text-dark-on-surface text-body-md focus:border-champagne-gold focus:ring-champagne-gold"
          />
        </label>
      </div>

      <button
        type="button"
        data-magnetic
        onClick={onGenerateAiNotes}
        className="liquid-btn w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-dark-ai-accent text-dark-on-ai-accent font-label text-label-lg uppercase tracking-wider"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          auto_awesome
        </span>
        <span>End Call &amp; Generate Notes</span>
      </button>
    </section>
  );
}
