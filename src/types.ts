export type CategoryName =
  | 'Business Hub'
  | 'Money-Making'
  | 'Student Earning'
  | 'Tech & Tricks'
  | 'Future Tech';

export interface ComparisonRow {
  option: string;
  bestFor: string;
  costOrRequirement: string;
  keyConsideration: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CategoryMeta {
  name: CategoryName;
  slug: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  directAnswer: string;
  whoItIsFor: string[];
  howToChoose: string[];
  comparisonRows: ComparisonRow[];
  faqs: FaqItem[];
  updatedAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  seoDescription: string;
  directAnswer: string;
  category: CategoryName;
  categorySlug: string;
  publishedAt: string;
  publishedIso: string;
  updatedIso: string;
  readTime: string;
  featured?: boolean;
  author: {
    name: string;
    role: string;
  };
  whoItIsFor: string;
  content: string;
  tags: string[];
  faqs?: FaqItem[];
}

export interface Service {
  id: string;
  title: string;
  seoTitle: string;
  tagline: string;
  description: string;
  seoDescription: string;
  directAnswer: string;
  whoItIsFor: string[];
  highlights: string[];
  deliverables: string[];
  pricingHint: string;
  badge?: string;
  whatsappPreset: string;
  updatedIso: string;
  faqs: FaqItem[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'Planned Project' | 'Planned Upgrade' | 'Live Foundation' | 'Live Portal';
  statusColor: 'amber' | 'emerald' | 'blue' | 'indigo';
  keyFeatures: string[];
  externalUrl?: string;
  ctaText: string;
  isWaitlist?: boolean;
}

export interface CommentItem {
  id: string;
  articleId: string;
  authorUid: string;
  authorName: string;
  text: string;
  createdAt: number;
}

export type ReviewServiceCategory =
  | 'Remote IT Support'
  | 'Virtual Assistance & Admin'
  | 'Professional CV Design'
  | 'Blogspot & WordPress Management'
  | 'Student Earning Guidance'
  | 'General Consultation';

export interface ReviewItem {
  id: string;
  authorUid: string;
  authorName: string;
  roleOrCompany: string;
  serviceUsed: ReviewServiceCategory;
  rating: number;
  title: string;
  comment: string;
  createdAt: number;
  updatedAt: number;
}

export interface InquiryItem {
  id: string;
  senderUid: string;
  senderName: string;
  senderEmail: string;
  serviceCategory: string;
  urgency: string;
  message: string;
  status: 'new' | 'reviewed' | 'archived';
  createdAt: number;
}
