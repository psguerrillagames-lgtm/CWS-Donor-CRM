export type MetricCategory = 'all' | 'donors' | 'campaigns' | 'contributions' | 'followups';

export interface ActivityItem {
  id: string;
  category: Exclude<MetricCategory, 'all'>;
  icon: string;
  iconBgClass: string;
  leadName: string;
  messagePrefix?: string;
  amountText?: string;
  messageSuffix: string;
  timestampLine: string;
}

export interface TopDonorRow {
  id: string;
  category: Exclude<MetricCategory, 'all'>;
  name: string;
  program: string;
  ytdFormatted: string;
  route: string;
}

export interface TimelineEntry {
  id: string;
  icon: string;
  badgeClass: string;
  title: string;
  date: string;
  description: string;
}

export interface IndividualDonor {
  id: string;
  name: string;
  location: string;
  meta: string;
  source: 'Wild Shaale' | 'Wild Seve' | 'Event' | 'Website';
  totalFormatted: string;
  lastInteraction: string;
  status: 'Active' | 'Dormant' | 'New';
  interests: string[];
  avatar: string;
  email: string;
  phone: string;
  city: string;
  suggestion: string;
  commFrequency: string;
  commChannels: string;
  familyMembers: Array<{ name: string; relation: string; badge: string }>;
  timeline: TimelineEntry[];
}

export interface InstitutionalContact {
  roleLabel: string;
  name: string;
  email: string;
  preference: string;
}

export interface InstitutionalDeadline {
  title: string;
  dueText: string;
  severity: 'error' | 'warning' | 'success';
  icon: string;
}

export interface InstitutionalDonor {
  id: string;
  logo: string;
  name: string;
  categoryBadge: string;
  categoryBadgeClass: string;
  programsSummary: string;
  fundingCommittedFormatted: string;
  rmName: string;
  lastDate: string;
  tier: string;
  sector: string;
  keyContact: string;
  suggestion: string;
  timeline: TimelineEntry[];
  contacts: InstitutionalContact[];
  deadlines: InstitutionalDeadline[];
  impactMetrics: Array<{ value: string; label: string }>;
  documents: Array<{ name: string; size: string; icon: string }>;
}

export type AiReviewFlow = 'pending' | 'accept' | 'edit' | 'reject';
