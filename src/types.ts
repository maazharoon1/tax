export type PageId =
  | 'home'
  | 'services'
  | 'tax-solutions'
  | 'business'
  | 'accounting'
  | 'bookkeeping'
  | 'pricing'
  | 'calculator'
  | 'resources'
  | 'blog'
  | 'about'
  | 'team'
  | 'case-studies'
  | 'faq'
  | 'contact'
  | 'portal'
  | 'booking';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'tax' | 'accounting' | 'advisory';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  targetAudience: string[];
  deliverables: string[];
  startingPrice?: string;
  badge?: string;
}

export interface BookkeepingPackage {
  id: string;
  name: string;
  price: number;
  cadence: string;
  description: string;
  popular?: boolean;
  features: string[];
  idealFor: string;
  transactionLimit: string;
}

export interface PricingItem {
  id: string;
  title: string;
  category: string;
  price: string;
  cadence?: string;
  badge?: string;
  description: string;
  features: string[];
  buttonText: string;
  serviceId: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  specialization: string;
  experience: string;
  bio: string;
  image: string;
  email: string;
  linkedIn: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  companyType: string;
  rating: number;
  serviceReceived: string;
  avatar: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientType: string;
  industry: string;
  challenge: string;
  approach: string[];
  outcome: string;
  illustrativeMetrics: { label: string; value: string }[];
  tag: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Tax Strategy' | 'Business Advisory' | 'Accounting' | 'Compliance';
  excerpt: string;
  content: string[];
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  tags: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'Checklist' | 'Guide' | 'Template' | 'Whitepaper';
  category: string;
  description: string;
  estimatedTime: string;
  downloadFormat: string;
  checklistItems?: { id: string; text: string; category: string }[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Tax Services' | 'Business & Accounting' | 'Pricing & Plans' | 'Process & Portal';
}

export interface ConsultationBooking {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  clientType: 'Individual' | 'Business';
  serviceNeeded: string;
  preferredAdvisor?: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  contactPreference: 'email' | 'phone' | 'video';
  annualRevenueOrIncome?: string;
}

export interface UploadedDoc {
  id: string;
  name: string;
  category: 'Tax Documents' | 'Receipts' | 'Business Records' | 'Payroll Documents' | 'Other';
  size: string;
  uploadDate: string;
  status: 'Reviewed' | 'Pending Review' | 'Processing';
  fileType: string;
}
