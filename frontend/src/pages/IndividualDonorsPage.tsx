import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SidebarLayout } from '@/components/ui/SidebarLayout';
import { EdgeBlurMarqueeHero } from '@/components/ui/EdgeBlurMarqueeHero';
import { IndividualDonorDirectory } from '@/components/donors/IndividualDonorDirectory';
import { IndividualDonorProfile } from '@/components/donors/IndividualDonorProfile';
import { INITIAL_INDIVIDUAL_DONORS } from '@/data/mockCrmData';
import { useLiquidEffects } from '@/hooks/useLiquidEffects';
import type { IndividualDonor } from '@/types/crm';

export function IndividualDonorsPage() {
  const [donors, setDonors] = useState<IndividualDonor[]>(INITIAL_INDIVIDUAL_DONORS);
  const [selectedId, setSelectedId] = useState<string>('priya');
  const [searchQuery, setSearchQuery] = useState('');
  const [interestFilter, setInterestFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reviewStates, setReviewStates] = useState<
    Record<string, 'pending' | 'accepted' | 'dismissed'>
  >({});

  useLiquidEffects(`individual-${selectedId}`);

  const selectedDonor = donors.find((d) => d.id === selectedId) ?? donors[0];
  const reviewStatus = reviewStates[selectedDonor.id] ?? 'pending';

  const handleSuggestionAction = (
    action: 'accept' | 'edit' | 'dismiss',
    updatedText?: string
  ) => {
    if (action === 'edit' && updatedText) {
      setDonors((prev) =>
        prev.map((d) => (d.id === selectedDonor.id ? { ...d, suggestion: updatedText } : d))
      );
      return;
    }
    setReviewStates((prev) => ({
      ...prev,
      [selectedDonor.id]: action === 'accept' ? 'accepted' : 'dismissed',
    }));
  };

  const handleAddQuickNote = (noteText: string) => {
    setDonors((prev) =>
      prev.map((d) =>
        d.id === selectedDonor.id
          ? {
              ...d,
              timeline: [
                {
                  id: `note-${Date.now()}`,
                  icon: 'sticky_note_2',
                  badgeClass: 'bg-dark-success/20 border-dark-success/50 text-dark-success',
                  title: 'Staff Note — Ananya Rao',
                  date: 'Just now',
                  description: noteText,
                },
                ...d.timeline,
              ],
            }
          : d
      )
    );
  };

  return (
    <SidebarLayout badgeLabel="SIMULATED DATA">
      <header className="glass-panel border-b border-white/15 px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <h1 className="font-headline text-headline-lg font-light tracking-wide text-dark-on-surface">
              Individual Donors
            </h1>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-champagne-gold/20 border border-champagne-gold/50 text-champagne-gold font-mono text-mono-sm uppercase">
              SIMULATED DATA
            </span>
          </div>
          <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
            Search, filter, and steward individual wildlife conservation patrons
          </p>
        </div>
        <Link
          to="/ai-assistant"
          data-magnetic
          className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            smart_toy
          </span>
          <span>Open AI Call Assistant</span>
        </Link>
      </header>

      <EdgeBlurMarqueeHero
        ariaLabel="Individual Donors Conservation Hero"
        heightClass="h-[260px]"
        compactImages
        animationDelay="0.08s"
        cardPaddingClass="py-gutter-md gap-gutter-xs"
        cardStyle={{ background: 'rgba(10, 31, 18, 0.78)' }}
      >
        <span className="px-gutter-sm py-gutter-xs rounded-full bg-champagne-gold/20 border border-champagne-gold/50 text-champagne-gold font-mono text-mono-sm uppercase tracking-widest">
          Individual Stewardship
        </span>
        <h2 className="font-headline text-headline-md font-light tracking-wide text-dark-on-surface text-balance">
          147 Conservation <span className="text-champagne-gold font-normal">Patrons</span>
        </h2>
        <p className="font-body text-body-sm font-light text-dark-on-surface-variant text-balance">
          Select any patron below to inspect timelines and staff-reviewed next steps.
        </p>
      </EdgeBlurMarqueeHero>

      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-7xl w-full mx-auto">
        <IndividualDonorDirectory
          donors={donors}
          selectedDonorId={selectedDonor.id}
          searchQuery={searchQuery}
          interestFilter={interestFilter}
          sourceFilter={sourceFilter}
          statusFilter={statusFilter}
          onSearchChange={setSearchQuery}
          onInterestChange={setInterestFilter}
          onSourceChange={setSourceFilter}
          onStatusChange={setStatusFilter}
          onSelectDonor={setSelectedId}
        />

        <IndividualDonorProfile
          donor={selectedDonor}
          reviewStatus={reviewStatus}
          onSuggestionAction={handleSuggestionAction}
          onAddQuickNote={handleAddQuickNote}
        />
      </main>
    </SidebarLayout>
  );
}
