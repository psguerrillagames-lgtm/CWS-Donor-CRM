import { useState } from 'react';
import { SidebarLayout } from '@/components/ui/SidebarLayout';
import { EdgeBlurMarqueeHero } from '@/components/ui/EdgeBlurMarqueeHero';
import { DashboardMetrics } from '@/components/dashboard/DashboardMetrics';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { DashboardActivityAndTopDonors } from '@/components/dashboard/DashboardActivityAndTopDonors';
import { DASHBOARD_ACTIVITIES, TOP_DONORS_YTD } from '@/data/mockCrmData';
import { useLiquidEffects } from '@/hooks/useLiquidEffects';
import type { MetricCategory } from '@/types/crm';

const FILTER_LABELS: Record<Exclude<MetricCategory, 'all'>, string> = {
  donors: 'Filtering by Donor Records',
  campaigns: 'Filtering by Active Campaigns',
  contributions: 'Filtering by YTD Contributions',
  followups: 'Filtering by Pending Follow-ups',
};

export function DashboardHomePage() {
  const [activeCategory, setActiveCategory] = useState<MetricCategory>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useLiquidEffects('dashboard');

  return (
    <SidebarLayout
      badgeLabel="SIMULATED DATA"
      onSettingsClick={() => setToastMessage('Settings panel is simulated for this prototype.')}
    >
      {/* Top Glass Header */}
      <header className="glass-panel border-b border-white/15 px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg font-light tracking-wide text-dark-on-surface">
            Conservation Stewardship Dashboard
          </h1>
          <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
            Centre for Wildlife Studies · FY 2026–27 Liquid Glass Sanctuary
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            data-magnetic
            onClick={() => setToastMessage('Quick Note composer opened for donor record.')}
            className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-md uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              note_add
            </span>
            <span>Add Note</span>
          </button>
          <button
            type="button"
            data-magnetic
            onClick={() => setToastMessage('Call scheduler opened for stewardship follow-up.')}
            className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full glass-panel text-dark-on-surface font-label text-label-md font-light uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              call
            </span>
            <span>Schedule Call</span>
          </button>
          <button
            type="button"
            data-magnetic
            onClick={() => setToastMessage('Campaign impact update draft prepared.')}
            className="liquid-btn inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full glass-panel text-dark-on-surface font-label text-label-md font-light uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              mail
            </span>
            <span>Send Update</span>
          </button>
        </div>
      </header>

      <EdgeBlurMarqueeHero
        ariaLabel="Wildlife Conservation Hero"
        heightClass="h-[380px]"
        compactImages={false}
        animationDelay="0.1s"
        cardPaddingClass="py-gutter-lg gap-gutter-sm"
        cardStyle={{ background: 'rgba(10, 31, 18, 0.82)' }}
      >
        <span className="px-gutter-sm py-gutter-xs rounded-full bg-forest-deep border border-champagne-gold/50 text-champagne-gold font-mono text-mono-sm uppercase tracking-widest">
          Patronage Overview
        </span>
        <h2 className="font-headline text-headline-lg font-light tracking-wide text-dark-on-surface text-balance">
          Preserving Wild India Through{' '}
          <span className="text-champagne-gold font-normal">Luminous</span> Stewardship
        </h2>
        <p className="font-body text-body-sm font-light text-dark-on-surface-variant text-balance">
          Drag any wildlife stream to explore field milestones, or click a metric card to filter.
        </p>
      </EdgeBlurMarqueeHero>

      {toastMessage && (
        <div
          id="action-toast"
          className="mx-gutter-lg mt-gutter-md px-gutter-md py-gutter-sm rounded glass-panel border-champagne-gold/50 text-champagne-gold flex items-center justify-between gap-gutter-sm"
        >
          <span id="action-toast-text" className="font-label text-label-md">
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="font-label text-label-md underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-7xl w-full mx-auto">
        {activeCategory !== 'all' && (
          <div
            id="filter-status"
            className="flex items-center justify-between px-gutter-md py-gutter-sm rounded glass-panel border-champagne-gold/50 text-champagne-gold"
          >
            <span id="filter-status-text" className="font-label text-label-md">
              {FILTER_LABELS[activeCategory]}
            </span>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="font-label text-label-md underline"
            >
              Clear Filter
            </button>
          </div>
        )}

        <DashboardMetrics
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <DashboardCharts />
        <DashboardActivityAndTopDonors
          activities={DASHBOARD_ACTIVITIES}
          topDonors={TOP_DONORS_YTD}
          activeCategory={activeCategory}
        />
      </main>
    </SidebarLayout>
  );
}
