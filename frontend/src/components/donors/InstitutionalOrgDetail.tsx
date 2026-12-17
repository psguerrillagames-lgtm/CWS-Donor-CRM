import type { InstitutionalDonor } from '@/types/crm';
import { cn } from '@/lib/utils';

interface InstitutionalOrgDetailProps {
  org: InstitutionalDonor;
  reviewStatus: 'pending' | 'accepted' | 'dismissed';
  onReviewAction: (action: 'accept' | 'edit' | 'dismiss', updatedText?: string) => void;
}

const DEADLINE_STYLES = {
  error: 'bg-dark-error/20 border-dark-error/40 text-dark-on-surface',
  warning: 'bg-dark-warning/20 border-dark-warning/40 text-dark-warning',
  success: 'bg-dark-success/20 border-dark-success/40 text-dark-success',
};

export function InstitutionalOrgDetail({
  org,
  reviewStatus,
  onReviewAction,
}: InstitutionalOrgDetailProps) {
  const handleEdit = () => {
    const next = window.prompt('Edit institutional next step:', org.suggestion);
    if (next && next.trim()) {
      onReviewAction('edit', next.trim());
    }
  };

  return (
    <>
      {/* ORGANIZATION PROFILE PAGE */}
      <section
        aria-label="Selected Organization Profile"
        data-liquid-cursor
        className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div
              id="org-logo"
              className="w-14 h-14 rounded bg-champagne-gold/20 border border-champagne-gold/60 text-champagne-gold flex items-center justify-center font-headline text-headline-md font-light shrink-0"
            >
              {org.logo}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h2
                  id="org-name"
                  className="font-headline text-headline-md font-normal text-dark-on-surface"
                >
                  {org.name}
                </h2>
                <span
                  id="org-tier"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-sm"
                >
                  {org.tier}
                </span>
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-white/10 text-dark-on-surface-variant font-mono text-mono-sm uppercase">
                  SIMULATED
                </span>
              </div>
              <p
                id="org-sector"
                className="font-body text-body-sm font-light text-dark-on-surface-variant"
              >
                {org.sector}
              </p>
            </div>
          </div>
          <div className="flex flex-col md:items-end">
            <span className="font-label text-label-sm font-light text-dark-on-surface-variant">
              Key Contact Person
            </span>
            <span id="org-key-contact" className="font-label text-label-lg font-normal text-dark-on-surface">
              {org.keyContact}
            </span>
          </div>
        </div>

        <div className="p-gutter-md rounded bg-white/10 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-md text-champagne-gold">
                Suggested Next Step
              </span>
              {reviewStatus === 'accepted' && (
                <span
                  id="org-review-badge"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-dark-success/20 border border-dark-success/50 text-dark-success font-label text-label-sm"
                >
                  Approved by Staff
                </span>
              )}
              {reviewStatus === 'dismissed' && (
                <span
                  id="org-review-badge"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-white/10 text-dark-on-surface-variant font-label text-label-sm"
                >
                  Dismissed
                </span>
              )}
              {reviewStatus === 'pending' && (
                <span
                  id="org-review-badge"
                  className="px-gutter-sm py-gutter-xs rounded-full bg-dark-warning/20 border border-dark-warning/50 text-dark-warning font-label text-label-sm"
                >
                  Staff Review Required
                </span>
              )}
            </div>
            <p id="org-suggestion" className="font-body text-body-md font-light text-dark-on-surface">
              {org.suggestion}
            </p>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              data-magnetic
              onClick={() => onReviewAction('accept')}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md"
            >
              Accept
            </button>
            <button
              type="button"
              data-magnetic
              onClick={handleEdit}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full glass-panel text-dark-on-surface font-label text-label-md font-light"
            >
              Edit
            </button>
            <button
              type="button"
              data-magnetic
              onClick={() => onReviewAction('dismiss')}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full glass-panel text-dark-on-surface-variant font-label text-label-md font-light"
            >
              Dismiss
            </button>
          </div>
        </div>
      </section>

      {/* RELATIONSHIP HISTORY + ENGAGEMENT TRACKER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <article data-liquid-cursor className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <h3 className="font-title text-title-lg font-normal text-dark-on-surface">
                Grant &amp; MOU Timeline
              </h3>
              <span className="font-label text-label-sm text-champagne-gold">Multi-Year Grant</span>
            </header>
            <ol className="relative border-l border-white/20 ml-3 flex flex-col gap-gutter-md pl-gutter-lg">
              {org.timeline.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    className={cn(
                      'absolute -left-[33px] top-0.5 w-6 h-6 rounded-full border flex items-center justify-center',
                      item.badgeClass
                    )}
                  >
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <div className="flex justify-between gap-gutter-xs">
                    <p className="font-label text-label-lg font-normal text-dark-on-surface">
                      {item.title}
                    </p>
                    <span className="font-body text-label-sm font-light text-dark-on-surface-variant">
                      {item.date}
                    </span>
                  </div>
                  <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </article>

          <article data-liquid-cursor className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg font-normal text-dark-on-surface">
              Multi-Contact Management
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {org.contacts.map((contact) => (
                <div
                  key={contact.email}
                  className="p-gutter-md rounded bg-white/10 border border-white/15 flex flex-col gap-gutter-xs"
                >
                  <span className="font-label text-label-sm text-champagne-gold uppercase">
                    {contact.roleLabel}
                  </span>
                  <p className="font-label text-label-lg font-normal text-dark-on-surface">
                    {contact.name}
                  </p>
                  <p className="font-body text-body-sm font-light text-dark-on-surface-variant break-all">
                    {contact.email}
                  </p>
                  <p className="font-body text-label-sm font-light text-dark-on-surface-variant">
                    {contact.preference}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <article data-liquid-cursor className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg font-normal text-dark-on-surface">
              Engagement Tracker
            </h3>
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-label text-label-md font-light text-dark-on-surface-variant">
                Upcoming Deadlines
              </p>
              {org.deadlines.map((deadline) => (
                <div
                  key={deadline.title}
                  className={cn(
                    'p-gutter-sm rounded border flex items-center justify-between',
                    DEADLINE_STYLES[deadline.severity]
                  )}
                >
                  <div>
                    <p className="font-label text-label-md">{deadline.title}</p>
                    <p className="font-body text-label-sm font-light">{deadline.dueText}</p>
                  </div>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {deadline.icon}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-gutter-sm border-t border-white/15 flex flex-col gap-gutter-xs">
              <p className="font-label text-label-md font-light text-dark-on-surface-variant">
                Impact Metrics Achieved
              </p>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {org.impactMetrics.map((metric) => (
                  <div key={metric.label} className="p-gutter-sm rounded bg-white/10">
                    <p className="font-headline text-headline-md font-light text-champagne-gold tabular-nums">
                      {metric.value}
                    </p>
                    <p className="font-body text-label-sm font-light text-dark-on-surface-variant">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-white/15 flex flex-col gap-gutter-xs">
              <p className="font-label text-label-md font-light text-dark-on-surface-variant">
                Documents (Proposals &amp; Reports)
              </p>
              <ul className="flex flex-col gap-gutter-xs text-body-sm font-light">
                {org.documents.map((doc) => (
                  <li
                    key={doc.name}
                    className="flex items-center justify-between p-gutter-sm rounded bg-white/10"
                  >
                    <span className="flex items-center gap-gutter-xs">
                      <span
                        className="material-symbols-outlined text-[18px] text-champagne-gold"
                        aria-hidden="true"
                      >
                        {doc.icon}
                      </span>
                      {doc.name}
                    </span>
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                      {doc.size}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
