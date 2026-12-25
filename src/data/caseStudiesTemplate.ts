/**
 * Real Job Case Study Template (Addis Ababa)
 *
 * Keep PUBLISHED_CASE_STUDIES empty until real completed job details
 * (area, problem, work done, time taken, cost in ETB, and authentic photos)
 * are supplied and approved by Boldfix.
 *
 * Do NOT add invented projects, prices, durations, or stock photos here.
 */

export interface JobCaseStudy {
  /** Unique URL-safe identifier */
  id: string;
  /** Matching slug from SERVICE_CATEGORIES (e.g. 'plumbing', 'doors-windows') */
  serviceSlug: string;
  /** Neighborhood & sub-city in Addis Ababa (e.g. 'Bole, Bole Sub-City') */
  area: string;
  /** Concise English title describing the completed job */
  titleEn: string;
  /** Optional Amharic title */
  titleAm?: string;
  /** What problem the customer reported */
  problemEn: string;
  problemAm?: string;
  /** Step-by-step summary of work completed */
  workDoneEn: string;
  workDoneAm?: string;
  /** Real duration taken on site (e.g. '2 hours 30 minutes') */
  timeTaken: string;
  /** Real total charged in Ethiopian Birr (null if customer prefers private pricing) */
  costEtb: number | null;
  /** Optional breakdown note (e.g. 'Labor + materials') */
  costNote?: string;
  /** Real before photo paths (local WebP/JPG only) */
  beforePhotos: string[];
  /** Real after photo paths (local WebP/JPG only) */
  afterPhotos: string[];
  /** Completion date (YYYY-MM-DD) */
  completedDate: string;
  /** Must be explicitly true before displaying on public pages */
  published: boolean;
}

/**
 * Example shape (commented out — never published):
 *
 * {
 *   id: 'bole-kitchen-mixer-2026-12',
 *   serviceSlug: 'plumbing',
 *   area: 'Bole, Addis Ababa',
 *   titleEn: 'Kitchen Mixer Replacement & Under-Sink Leak Repair',
 *   problemEn: 'Constant dripping from worn kitchen mixer and loose trap seal under sink.',
 *   workDoneEn: 'Isolated shutoff valve, installed replacement mixer, sealed trap joint, pressure-tested for leaks.',
 *   timeTaken: '1 hour 15 minutes',
 *   costEtb: null,
 *   costNote: 'Verified labor + customer-supplied mixer',
 *   beforePhotos: ['/assets/case-studies/example-before.webp'],
 *   afterPhotos: ['/assets/case-studies/example-after.webp'],
 *   completedDate: '2026-12-01',
 *   published: false,
 * }
 */
export const PUBLISHED_CASE_STUDIES: JobCaseStudy[] = [];
