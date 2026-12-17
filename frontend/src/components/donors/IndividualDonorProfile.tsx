import { useState } from 'react';
import type { IndividualDonor } from '@/types/crm';
import { cn } from '@/lib/utils';

interface IndividualDonorProfileProps {
  donor: IndividualDonor;
  reviewStatus: 'pending' | 'accepted' | 'dismissed';
  onSuggestionAction: (action: 'accept' | 'edit' | 'dismiss', updatedText?: string) => void;
  onAddQuickNote: (noteText: string) => void;
}

export function IndividualDonorProfile({
  donor,
  reviewStatus,
  onSuggestionAction,
  onAddQuickNote,
}: IndividualDonorProfileProps) {
  const [quickNote, setQuickNote] = useState('');

  const handleEditSuggestion = () => {
    const updated = window.prompt('Edit suggested next step:', donor.suggestion);
    if (updated && updated.trim()) {
      onSuggestionAction('edit', updated.trim());
    }
  };

  const handleSaveNote = () => {
    const trimmed = quickNote.trim();
    if (!trimmed) return;
    onAddQuickNote(trimmed);
    setQuickNote('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
        {/* Profile Header Card */}
        <article
          data-tilt
          data-liquid-cursor
          className="glass-panel glass-card-hover rounded-lg p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md reveal-stagger"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="flex items-center gap-gutter-md">
            <img
              id="profile-avatar"
              src={donor.avatar}
              alt={`${donor.name} portrait`}
              className="w-16 h-16 rounded-full object-cover border border-champagne-gold/60 shrink-0"
            />
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h2
                  id="profile-name"
                  className="font-headline text-headline-md font-normal text-dark-on-surface"
                >
                  {donor.name}
                </h2>
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-champagne-gold/20 border border-champagne-gold/60 text-champagne-gold font-mono text-mono-sm uppercase">
                  SIMULATED DATA
                </span>
              </div>
              <p
                id="profile-meta"
                className="font-body text-body-sm font-light text-dark-on-surface-variant"
              >
                {donor.meta}
              </p>
              <div id="profile-tags" className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
                {donor.interests.map((tag) => (
                  <span
                    key={tag}
                    className="px-gutter-sm py-gutter-xs rounded bg-white/10 text-dark-on-surface font-label text-label-sm font-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:items-end shrink-0">
            <span className="font-label text-label-sm font-light text-dark-on-surface-variant">
              Lifetime Giving
            </span>
            <span
              id="profile-total"
              className="font-headline text-headline-lg font-light text-champagne-gold tabular-nums"
            >
              {donor.totalFormatted}
            </span>
          </div>
        </article>

        {/* Suggested Next Step Card */}
        <article
          data-liquid-cursor
          className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md reveal-stagger"
          style={{ animationDelay: '0.3s' }}
        >
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-champagne-gold text-[20px]"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <h3 className="font-title text-title-md font-normal text-dark-on-surface">
                Suggested Next Step
              </h3>
            </div>
            {reviewStatus === 'accepted' && (
              <span
                id="review-status-badge"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-success/20 border border-dark-success/50 text-dark-success font-label text-label-sm"
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  check_circle
                </span>
                <span>Approved &amp; Scheduled</span>
              </span>
            )}
            {reviewStatus === 'dismissed' && (
              <span
                id="review-status-badge"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-white/10 text-dark-on-surface-variant font-label text-label-sm"
              >
                <span>Dismissed by Staff</span>
              </span>
            )}
            {reviewStatus === 'pending' && (
              <span
                id="review-status-badge"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-warning/20 border border-dark-warning/50 text-dark-on-surface font-label text-label-sm"
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  pending_actions
                </span>
                <span>Staff Review Required</span>
              </span>
            )}
          </header>
          <p id="suggested-step-text" className="font-body text-body-md font-light text-dark-on-surface">
            {donor.suggestion}
          </p>
          <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-white/15">
            <button
              type="button"
              data-magnetic
              onClick={() => onSuggestionAction('accept')}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md uppercase tracking-wider"
            >
              Accept
            </button>
            <button
              type="button"
              data-magnetic
              onClick={handleEditSuggestion}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full glass-panel text-dark-on-surface font-label text-label-md font-light uppercase tracking-wider"
            >
              Edit
            </button>
            <button
              type="button"
              data-magnetic
              onClick={() => onSuggestionAction('dismiss')}
              className="liquid-btn px-gutter-md py-gutter-xs rounded-full glass-panel text-dark-on-surface-variant font-label text-label-md font-light uppercase tracking-wider"
            >
              Dismiss
            </button>
          </footer>
        </article>

        {/* Relationship History Timeline */}
        <article data-liquid-cursor className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between">
            <h3 className="font-title text-title-lg font-normal text-dark-on-surface">
              Relationship History Timeline
            </h3>
            <span className="font-label text-label-sm font-light text-dark-on-surface-variant">
              Chronological
            </span>
          </header>
          <ol
            id="donor-timeline"
            className="relative border-l border-white/20 ml-3 flex flex-col gap-gutter-md pl-gutter-lg"
          >
            {donor.timeline.map((item) => (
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
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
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
      </div>

      {/* Right Sidebar */}
      <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
        <article
          data-tilt
          data-liquid-cursor
          className="glass-panel glass-card-hover rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h3 className="font-title text-title-md font-normal text-dark-on-surface">
            Contact Information
          </h3>
          <dl className="flex flex-col gap-gutter-sm text-body-sm font-light">
            <div>
              <dt className="font-label text-label-sm text-dark-on-surface-variant">Email</dt>
              <dd id="contact-email" className="font-body text-body-md text-dark-on-surface">
                {donor.email}
              </dd>
            </div>
            <div>
              <dt className="font-label text-label-sm text-dark-on-surface-variant">Phone</dt>
              <dd
                id="contact-phone"
                className="font-body text-body-md text-dark-on-surface tabular-nums"
              >
                {donor.phone}
              </dd>
            </div>
            <div>
              <dt className="font-label text-label-sm text-dark-on-surface-variant">City</dt>
              <dd id="contact-city" className="font-body text-body-md text-dark-on-surface">
                {donor.city}
              </dd>
            </div>
          </dl>
        </article>

        <article
          data-tilt
          data-liquid-cursor
          className="glass-panel glass-card-hover rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h3 className="font-title text-title-md font-normal text-dark-on-surface">
            Communication Preferences
          </h3>
          <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
            Frequency: <span className="text-champagne-gold">{donor.commFrequency}</span>
          </p>
          <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
            Channels: <span className="text-dark-on-surface">{donor.commChannels}</span>
          </p>
        </article>

        <article
          data-tilt
          data-liquid-cursor
          className="glass-panel glass-card-hover rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h3 className="font-title text-title-md font-normal text-dark-on-surface">
            Related Family Members
          </h3>
          {donor.familyMembers.length > 0 ? (
            donor.familyMembers.map((member) => (
              <div
                key={member.name}
                className="flex items-center justify-between py-gutter-xs border-b border-white/15"
              >
                <div>
                  <p className="font-label text-label-md text-dark-on-surface">{member.name}</p>
                  <p className="font-body text-label-sm font-light text-dark-on-surface-variant">
                    {member.relation}
                  </p>
                </div>
                <span className="px-gutter-sm py-gutter-xs rounded bg-champagne-gold/20 text-champagne-gold font-label text-label-sm">
                  {member.badge}
                </span>
              </div>
            ))
          ) : (
            <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
              No linked household members recorded.
            </p>
          )}
        </article>

        <article data-liquid-cursor className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md font-normal text-dark-on-surface">Quick Note</h3>
          <textarea
            id="quick-note-input"
            rows={3}
            value={quickNote}
            onChange={(e) => setQuickNote(e.target.value)}
            placeholder="Log a call summary or donor preference..."
            className="w-full rounded border-white/20 bg-white/10 text-dark-on-surface text-body-md placeholder:text-dark-on-surface-variant focus:border-champagne-gold focus:ring-champagne-gold"
          />
          <button
            type="button"
            data-magnetic
            onClick={handleSaveNote}
            className="liquid-btn w-full px-gutter-md py-gutter-sm rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md uppercase tracking-wider"
          >
            Save Note to Timeline
          </button>
        </article>
      </aside>
    </div>
  );
}
