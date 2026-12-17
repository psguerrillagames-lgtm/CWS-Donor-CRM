import type { MetricCategory } from '@/types/crm';
import { cn } from '@/lib/utils';

interface DashboardMetricsProps {
  activeCategory: MetricCategory;
  onSelectCategory: (category: MetricCategory) => void;
}

const METRICS = [
  {
    key: 'donors' as const,
    title: 'Total Donors',
    icon: 'group',
    iconClass: 'text-champagne-gold',
    value: '147',
    subtitle: '+14 new this quarter',
    subtitleClass: 'text-dark-success',
    delay: '0.2s',
  },
  {
    key: 'campaigns' as const,
    title: 'Active Campaigns',
    icon: 'eco',
    iconClass: 'text-champagne-gold',
    value: '8',
    subtitle: 'Wild Shaale, Wild Seve & 6 more',
    subtitleClass: 'text-dark-on-surface-variant text-balance',
    delay: '0.3s',
  },
  {
    key: 'contributions' as const,
    title: 'Contributions YTD',
    icon: 'payments',
    iconClass: 'text-champagne-gold',
    value: '₹45.2L',
    subtitle: '82% of FY26 goal reached',
    subtitleClass: 'text-champagne-gold',
    delay: '0.4s',
  },
  {
    key: 'followups' as const,
    title: 'Pending Follow-ups',
    icon: 'event_upcoming',
    iconClass: 'text-dark-warning',
    value: '12',
    subtitle: '4 due this week',
    subtitleClass: 'text-dark-warning',
    delay: '0.5s',
  },
];

export function DashboardMetrics({ activeCategory, onSelectCategory }: DashboardMetricsProps) {
  return (
    <section
      aria-label="Key Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
    >
      {METRICS.map((metric) => {
        const isActive = activeCategory === metric.key;
        return (
          <div
            key={metric.key}
            role="button"
            tabIndex={0}
            data-tilt
            data-liquid-cursor
            data-metric-card={metric.key}
            onClick={() => onSelectCategory(isActive ? 'all' : metric.key)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCategory(isActive ? 'all' : metric.key);
              }
            }}
            className={cn(
              'glass-panel glass-card-hover rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm cursor-pointer h-full reveal-stagger',
              isActive && 'ring-2 ring-champagne-gold'
            )}
            style={{ animationDelay: metric.delay }}
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md font-light uppercase tracking-wider text-dark-on-surface-variant">
                {metric.title}
              </h2>
              <span
                className={cn('material-symbols-outlined text-[20px]', metric.iconClass)}
                aria-hidden="true"
              >
                {metric.icon}
              </span>
            </header>
            <div>
              <p className="font-headline text-display-lg font-light text-dark-on-surface tabular-nums">
                {metric.value}
              </p>
              <p className={cn('font-body text-body-sm font-light', metric.subtitleClass)}>
                {metric.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
