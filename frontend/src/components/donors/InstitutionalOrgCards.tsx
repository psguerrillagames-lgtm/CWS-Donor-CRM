import type { InstitutionalDonor } from '@/types/crm';
import { cn } from '@/lib/utils';

interface InstitutionalOrgCardsProps {
  orgs: InstitutionalDonor[];
  selectedOrgId: string;
  onSelectOrg: (id: string) => void;
}

export function InstitutionalOrgCards({
  orgs,
  selectedOrgId,
  onSelectOrg,
}: InstitutionalOrgCardsProps) {
  return (
    <section
      aria-label="Institutional Partners"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md items-stretch"
    >
      {orgs.map((org, idx) => {
        const isSelected = org.id === selectedOrgId;
        return (
          <article
            key={org.id}
            data-tilt
            data-liquid-cursor
            onClick={() => onSelectOrg(org.id)}
            className={cn(
              'glass-panel glass-card-hover rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md cursor-pointer h-full reveal-stagger',
              isSelected && 'border-champagne-gold/60'
            )}
            style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-start justify-between gap-gutter-sm">
                <h2 className="font-title text-title-lg font-normal text-dark-on-surface">
                  {org.name}
                </h2>
                <span
                  className={cn(
                    'px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm',
                    org.categoryBadgeClass
                  )}
                >
                  {org.categoryBadge}
                </span>
              </div>
              <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
                {org.programsSummary}
              </p>
            </div>
            <div className="pt-gutter-sm border-t border-white/15 flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm font-light text-dark-on-surface-variant">
                  Total Funding Committed
                </span>
                <span className="font-title text-title-md font-light text-champagne-gold tabular-nums">
                  {org.fundingCommittedFormatted}
                </span>
              </div>
              <div className="flex items-center justify-between text-label-sm font-light text-dark-on-surface-variant">
                <span>RM: {org.rmName}</span>
                <span>Last: {org.lastDate}</span>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
