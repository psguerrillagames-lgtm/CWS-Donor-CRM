import { Link } from 'react-router-dom';
import type { ActivityItem, MetricCategory, TopDonorRow } from '@/types/crm';
import { cn } from '@/lib/utils';

interface DashboardActivityAndTopDonorsProps {
  activities: ActivityItem[];
  topDonors: TopDonorRow[];
  activeCategory: MetricCategory;
}

export function DashboardActivityAndTopDonors({
  activities,
  topDonors,
  activeCategory,
}: DashboardActivityAndTopDonorsProps) {
  const isVisible = (cat: string) =>
    activeCategory === 'all' || activeCategory === 'contributions' || cat === activeCategory;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
      <article
        data-liquid-cursor
        className="lg:col-span-6 glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
      >
        <header className="flex items-center justify-between">
          <div>
            <h2 className="font-title text-title-lg font-normal text-dark-on-surface">
              Recent Activity Feed
            </h2>
            <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
              Last 5 stewardship interactions
            </p>
          </div>
          <span className="font-mono text-mono-sm text-champagne-gold">SIMULATED</span>
        </header>
        <ul id="activity-feed" className="divide-y divide-white/10">
          {activities.map((item) => (
            <li
              key={item.id}
              hidden={!isVisible(item.category)}
              className="py-gutter-sm flex items-start gap-gutter-sm"
            >
              <span
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
                  item.iconBgClass
                )}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div>
                <p className="font-body text-body-md font-light text-dark-on-surface">
                  {item.messagePrefix && item.category === 'donors' ? (
                    <>
                      {item.messagePrefix}
                      <span className="font-normal">{item.leadName}</span>
                      {item.messageSuffix}
                    </>
                  ) : (
                    <>
                      <span className="font-normal">{item.leadName}</span>
                      {item.messagePrefix}
                      {item.amountText && (
                        <span className="text-champagne-gold tabular-nums">{item.amountText}</span>
                      )}
                      {item.messageSuffix}
                    </>
                  )}
                </p>
                <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
                  {item.timestampLine}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </article>

      <article
        data-liquid-cursor
        className="lg:col-span-6 glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
      >
        <header className="flex items-center justify-between">
          <div>
            <h2 className="font-title text-title-lg font-normal text-dark-on-surface">
              Top 5 Donors (YTD)
            </h2>
            <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
              Highest cumulative conservation support
            </p>
          </div>
          <Link
            to="/donors/individual"
            className="font-label text-label-md text-champagne-gold hover:underline"
          >
            View All
          </Link>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="border-b border-white/15">
              <tr>
                <th
                  scope="col"
                  className="px-gutter-sm py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant"
                >
                  Donor
                </th>
                <th
                  scope="col"
                  className="px-gutter-sm py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant"
                >
                  Program
                </th>
                <th
                  scope="col"
                  className="px-gutter-sm py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant text-right"
                >
                  YTD
                </th>
                <th
                  scope="col"
                  className="px-gutter-sm py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant text-right"
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody id="top-donors-body" className="divide-y divide-white/10">
              {topDonors.map((row) => (
                <tr key={row.id} hidden={!isVisible(row.category)}>
                  <td className="px-gutter-sm py-gutter-sm font-body text-body-md text-dark-on-surface">
                    {row.name}
                  </td>
                  <td className="px-gutter-sm py-gutter-sm font-body text-body-sm font-light text-dark-on-surface-variant">
                    {row.program}
                  </td>
                  <td className="px-gutter-sm py-gutter-sm font-body text-body-md text-champagne-gold text-right tabular-nums">
                    {row.ytdFormatted}
                  </td>
                  <td className="px-gutter-sm py-gutter-sm text-right">
                    <Link
                      to={row.route}
                      data-magnetic
                      className="liquid-btn inline-block whitespace-nowrap px-gutter-sm py-gutter-xs rounded-full glass-panel text-dark-on-surface font-label text-label-sm"
                    >
                      Quick View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}
