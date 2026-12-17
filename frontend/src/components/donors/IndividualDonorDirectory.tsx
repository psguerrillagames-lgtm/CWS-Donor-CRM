import type { IndividualDonor } from '@/types/crm';
import { cn } from '@/lib/utils';

interface IndividualDonorDirectoryProps {
  donors: IndividualDonor[];
  selectedDonorId: string;
  searchQuery: string;
  interestFilter: string;
  sourceFilter: string;
  statusFilter: string;
  onSearchChange: (val: string) => void;
  onInterestChange: (val: string) => void;
  onSourceChange: (val: string) => void;
  onStatusChange: (val: string) => void;
  onSelectDonor: (id: string) => void;
}

const STATUS_BADGE_MAP: Record<IndividualDonor['status'], string> = {
  Active: 'bg-dark-success/20 text-dark-success',
  Dormant: 'bg-dark-warning/20 text-dark-warning',
  New: 'bg-dark-ai-accent/20 text-dark-ai-accent',
};

export function IndividualDonorDirectory({
  donors,
  selectedDonorId,
  searchQuery,
  interestFilter,
  sourceFilter,
  statusFilter,
  onSearchChange,
  onInterestChange,
  onSourceChange,
  onStatusChange,
  onSelectDonor,
}: IndividualDonorDirectoryProps) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = donors.filter((donor) => {
    const matchQ =
      !q ||
      donor.name.toLowerCase().includes(q) ||
      donor.location.toLowerCase().includes(q) ||
      donor.source.toLowerCase().includes(q);
    const matchI = interestFilter === 'all' || donor.interests.includes(interestFilter);
    const matchSo = sourceFilter === 'all' || donor.source === sourceFilter;
    const matchSt = statusFilter === 'all' || donor.status === statusFilter;
    return matchQ && matchI && matchSo && matchSt;
  });

  return (
    <section
      aria-label="Individual Donor Directory"
      data-liquid-cursor
      className="glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md reveal-stagger"
      style={{ animationDelay: '0.1s' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-center">
        <label className="md:col-span-5 relative flex items-center">
          <span
            className="material-symbols-outlined absolute left-3 text-dark-on-surface-variant text-[18px]"
            aria-hidden="true"
          >
            search
          </span>
          <input
            id="donor-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by donor name or location..."
            className="w-full pl-10 pr-gutter-md py-gutter-sm rounded border-white/20 bg-white/10 text-dark-on-surface text-body-md placeholder:text-dark-on-surface-variant focus:border-champagne-gold focus:ring-champagne-gold"
          />
        </label>
        <select
          id="filter-interest"
          value={interestFilter}
          onChange={(e) => onInterestChange(e.target.value)}
          aria-label="Filter by interest"
          className="md:col-span-3 rounded border-white/20 bg-forest-deep text-dark-on-surface text-body-md focus:border-champagne-gold focus:ring-champagne-gold"
        >
          <option value="all">All Interests</option>
          <option value="Wildlife Education">Wildlife Education</option>
          <option value="Human-Wildlife Conflict">Human-Wildlife Conflict</option>
          <option value="Habitat Corridors">Habitat Corridors</option>
        </select>
        <select
          id="filter-source"
          value={sourceFilter}
          onChange={(e) => onSourceChange(e.target.value)}
          aria-label="Filter by acquisition source"
          className="md:col-span-2 rounded border-white/20 bg-forest-deep text-dark-on-surface text-body-md focus:border-champagne-gold focus:ring-champagne-gold"
        >
          <option value="all">All Sources</option>
          <option value="Wild Shaale">Wild Shaale</option>
          <option value="Wild Seve">Wild Seve</option>
          <option value="Event">Event</option>
          <option value="Website">Website</option>
        </select>
        <select
          id="filter-status"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Filter by engagement level"
          className="md:col-span-2 rounded border-white/20 bg-forest-deep text-dark-on-surface text-body-md focus:border-champagne-gold focus:ring-champagne-gold"
        >
          <option value="all">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Dormant">Dormant</option>
          <option value="New">New</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="border-b border-white/15">
            <tr>
              <th
                scope="col"
                className="px-gutter-md py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant"
              >
                Donor Name
              </th>
              <th
                scope="col"
                className="px-gutter-md py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant"
              >
                Acquisition Source
              </th>
              <th
                scope="col"
                className="px-gutter-md py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant text-right"
              >
                Total Contributions
              </th>
              <th
                scope="col"
                className="px-gutter-md py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant"
              >
                Last Interaction
              </th>
              <th
                scope="col"
                className="px-gutter-md py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant"
              >
                Engagement
              </th>
              <th
                scope="col"
                className="px-gutter-md py-gutter-sm font-label text-label-md font-light text-dark-on-surface-variant text-right"
              >
                Quick Action
              </th>
            </tr>
          </thead>
          <tbody id="donor-table-body" className="divide-y divide-white/10">
            {filtered.map((donor) => {
              const isSelected = donor.id === selectedDonorId;
              return (
                <tr
                  key={donor.id}
                  onClick={() => onSelectDonor(donor.id)}
                  className={cn(
                    'cursor-pointer',
                    isSelected ? 'bg-white/10 hover:bg-white/15' : 'hover:bg-white/10'
                  )}
                >
                  <td className="px-gutter-md py-gutter-sm">
                    <p className="font-body text-body-md text-dark-on-surface">{donor.name}</p>
                    <p className="font-body text-label-sm font-light text-dark-on-surface-variant">
                      {donor.location}
                    </p>
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-sm font-light text-dark-on-surface">
                    {donor.source}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-champagne-gold text-right tabular-nums">
                    {donor.totalFormatted}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-sm font-light text-dark-on-surface-variant">
                    {donor.lastInteraction}
                  </td>
                  <td className="px-gutter-md py-gutter-sm">
                    <span
                      className={cn(
                        'px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm',
                        STATUS_BADGE_MAP[donor.status]
                      )}
                    >
                      {donor.status}
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-sm text-right">
                    <button
                      type="button"
                      data-magnetic
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectDonor(donor.id);
                      }}
                      className={cn(
                        'liquid-btn px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm',
                        isSelected
                          ? 'bg-champagne-gold/20 border border-champagne-gold/60 text-champagne-gold'
                          : 'glass-panel text-dark-on-surface'
                      )}
                    >
                      {isSelected ? 'Selected' : 'View Profile'}
                    </button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-gutter-md py-gutter-lg text-center font-body text-body-md text-dark-on-surface-variant"
                >
                  No matching donors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
