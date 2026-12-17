import { useState } from 'react';
import { SidebarLayout } from '@/components/ui/SidebarLayout';
import { EdgeBlurMarqueeHero } from '@/components/ui/EdgeBlurMarqueeHero';
import { InstitutionalOrgCards } from '@/components/donors/InstitutionalOrgCards';
import { InstitutionalOrgDetail } from '@/components/donors/InstitutionalOrgDetail';
import { INITIAL_INSTITUTIONAL_DONORS } from '@/data/mockCrmData';
import { useLiquidEffects } from '@/hooks/useLiquidEffects';
import type { InstitutionalDonor } from '@/types/crm';

export function InstitutionalDonorsPage() {
  const [orgs, setOrgs] = useState<InstitutionalDonor[]>(INITIAL_INSTITUTIONAL_DONORS);
  const [selectedOrgId, setSelectedOrgId] = useState('tata');
  const [reviewStates, setReviewStates] = useState<
    Record<string, 'pending' | 'accepted' | 'dismissed'>
  >({});

  useLiquidEffects(`institutional-${selectedOrgId}`);

  const selectedOrg = orgs.find((o) => o.id === selectedOrgId) ?? orgs[0];
  const reviewStatus = reviewStates[selectedOrg.id] ?? 'pending';

  const handleReviewAction = (
    action: 'accept' | 'edit' | 'dismiss',
    updatedText?: string
  ) => {
    if (action === 'edit' && updatedText) {
      setOrgs((prev) =>
        prev.map((o) => (o.id === selectedOrg.id ? { ...o, suggestion: updatedText } : o))
      );
      return;
    }
    setReviewStates((prev) => ({
      ...prev,
      [selectedOrg.id]: action === 'accept' ? 'accepted' : 'dismissed',
    }));
  };

  return (
    <SidebarLayout badgeLabel="SIMULATED - PROTOTYPE">
      <header className="glass-panel border-b border-white/15 px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <h1 className="font-headline text-headline-lg font-light tracking-wide text-dark-on-surface">
              Institutional Donors &amp; Grants
            </h1>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-champagne-gold/20 border border-champagne-gold/50 text-champagne-gold font-mono text-mono-sm uppercase">
              SIMULATED - For Prototype Only
            </span>
          </div>
          <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
            Foundations, Corporate CSR partners, MOU milestones, and compliance reporting
          </p>
        </div>
        <button
          type="button"
          data-magnetic
          className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            post_add
          </span>
          <span>Log Grant Milestone</span>
        </button>
      </header>

      <EdgeBlurMarqueeHero
        ariaLabel="Institutional Conservation Hero"
        heightClass="h-[260px]"
        compactImages
        animationDelay="0.08s"
        cardPaddingClass="py-gutter-md gap-gutter-xs"
        cardStyle={{ background: 'rgba(10, 31, 18, 0.82)' }}
      >
        <span className="px-gutter-sm py-gutter-xs rounded-full bg-forest-deep border border-champagne-gold/50 text-champagne-gold font-mono text-mono-sm uppercase tracking-widest">
          Institutional Alliances
        </span>
        <h2 className="font-headline text-headline-md font-light tracking-wide text-dark-on-surface text-balance">
          Foundations &amp; <span className="text-champagne-gold font-normal">CSR Grants</span>
        </h2>
        <p className="font-body text-body-sm font-light text-dark-on-surface-variant text-balance">
          Multi-year conservation MOUs, utilization milestones, and multi-contact stewardship.
        </p>
      </EdgeBlurMarqueeHero>

      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-7xl w-full mx-auto">
        <InstitutionalOrgCards
          orgs={orgs}
          selectedOrgId={selectedOrg.id}
          onSelectOrg={setSelectedOrgId}
        />
        <InstitutionalOrgDetail
          org={selectedOrg}
          reviewStatus={reviewStatus}
          onReviewAction={handleReviewAction}
        />
      </main>
    </SidebarLayout>
  );
}
