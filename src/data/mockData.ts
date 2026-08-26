import {
  ServiceItem,
  BookkeepingPackage,
  PricingItem,
  TeamMember,
  Testimonial,
  CaseStudy,
  BlogArticle,
  ResourceItem,
  FAQItem,
  UploadedDoc,
} from '../types';

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'tax-preparation',
    title: 'Tax Preparation',
    category: 'tax',
    shortDesc: 'Accurate preparation and filing support for individuals and businesses.',
    fullDesc: 'Comprehensive preparation of federal, state, and local tax returns with thorough review protocols to ensure compliance, minimize liabilities, and identify every legitimate deduction.',
    iconName: 'FileText',
    targetAudience: ['W-2 & 1099 Individuals', 'Small Business Owners', 'Corporate Entities', 'Real Estate Investors'],
    deliverables: [
      'Federal & Multi-State Return Preparation',
      'Electronic Filing & Direct Confirmation',
      'Audit Assistance Protection Check',
      'Year-Over-Year Variance Analysis'
    ],
    startingPrice: '$149',
    badge: 'Popular'
  },
  {
    id: 'tax-planning',
    title: 'Tax Planning',
    category: 'tax',
    shortDesc: 'Strategic planning designed to help clients make informed financial decisions.',
    fullDesc: 'Proactive year-round tax positioning. We analyze forward-looking income streams, asset acquisitions, entity structures, and retirement timing to optimize your long-term tax posture.',
    iconName: 'Compass',
    targetAudience: ['High-Net-Worth Individuals', 'Growing Enterprises', 'Partnerships', 'Family Estates'],
    deliverables: [
      'Multi-Year Tax Projection Modeling',
      'Entity Selection & Restructuring Advisory',
      'Capital Gains & Depreciations Scheduling',
      'Mid-Year & Q4 Strategy Sessions'
    ],
    startingPrice: '$299'
  },
  {
    id: 'business-tax',
    title: 'Business Tax',
    category: 'tax',
    shortDesc: 'Tax solutions for startups, small businesses, and established companies.',
    fullDesc: 'End-to-end corporate tax compliance and optimization across S-Corps, C-Corps, LLCs, and general partnerships, navigating state nexus regulations and industry-specific tax credits.',
    iconName: 'Building2',
    targetAudience: ['LLCs & S-Corporations', 'C-Corporations', 'Tech Startups', 'Professional Practice Groups'],
    deliverables: [
      'Form 1120, 1120-S, and 1065 Filings',
      'State Nexus & Sales Tax Compliance',
      'R&D and Business Tax Credit Reviews',
      'Quarterly Estimated Tax Schedules'
    ],
    startingPrice: '$499',
    badge: 'Enterprise'
  },
  {
    id: 'accounting',
    title: 'Accounting',
    category: 'accounting',
    shortDesc: 'Professional accounting support and financial reporting.',
    fullDesc: 'Structured financial oversight delivering clean general ledgers, GAAP-compliant financial statements, and executive dashboards to give owners full visibility into their balance sheets.',
    iconName: 'Calculator',
    targetAudience: ['Growing Companies', 'Franchise Operators', 'Agencies & Consultancies', 'Retail Operations'],
    deliverables: [
      'Monthly GAAP Financial Statement Packages',
      'General Ledger Maintenance & Cleanups',
      'Accounts Receivable / Accounts Payable Supervision',
      'CFO-Level Financial Variance Commentary'
    ],
    startingPrice: '$349/mo'
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    category: 'accounting',
    shortDesc: 'Organized, accurate financial records for your business.',
    fullDesc: 'Systematic recording, categorization, and monthly bank reconciliation of all revenue and expense transactions, eliminating tax-time scramble and giving you real-time books.',
    iconName: 'Receipt',
    targetAudience: ['Sole Proprietors', 'Small Business Owners', 'Freelancers & Contractors', 'E-Commerce Brands'],
    deliverables: [
      'Automated Bank & Card Reconciliations',
      'Expense Categorization & Receipt Matching',
      'Monthly Balance Sheet & P&L Delivery',
      'Quarterly Tax-Ready Data Packages'
    ],
    startingPrice: '$199/mo',
    badge: 'Core Service'
  },
  {
    id: 'payroll',
    title: 'Payroll',
    category: 'accounting',
    shortDesc: 'Reliable payroll processing and reporting support.',
    fullDesc: 'Streamlined employee and contractor payroll runs, direct deposit execution, tax withholdings, multi-state unemployment compliance, and automated W-2 / 1099 year-end distribution.',
    iconName: 'Users',
    targetAudience: ['Employers (1-200 Staff)', 'Multi-State Remote Teams', 'Contractor-Heavy Agencies', 'Professional Practices'],
    deliverables: [
      'Automated Direct Deposit Processing',
      'Federal, State & Local Tax Filings (941/940)',
      'Year-End W-2 & 1099-NEC Generation',
      'Benefits & Garnishment Deductions'
    ],
    startingPrice: '$129/mo'
  },
  {
    id: 'business-advisory',
    title: 'Business Advisory',
    category: 'advisory',
    shortDesc: 'Financial insights to help businesses plan and grow.',
    fullDesc: 'Actionable executive counsel bridging accounting figures to strategic milestones. We help evaluate expansion capital, pricing models, margin bottlenecks, and financial risk.',
    iconName: 'TrendingUp',
    targetAudience: ['Scaling Founders', 'Executive Teams', 'Acquisition Candidates', 'Family-Owned Businesses'],
    deliverables: [
      'Cash Flow Forecasting & Runway Analysis',
      'Unit Economics & Profit Margin Modeling',
      'M&A and Due Diligence Support',
      'Quarterly Strategic Growth Reviews'
    ],
    startingPrice: '$399/session',
    badge: 'Executive'
  },
  {
    id: 'financial-consulting',
    title: 'Financial Consulting',
    category: 'advisory',
    shortDesc: 'Personalized financial analysis and strategic guidance.',
    fullDesc: 'Bespoke advisory addressing complex financial puzzles: debt restructuring, capital expenditure decisions, partner equity allocations, and wealth preservation frameworks.',
    iconName: 'ShieldCheck',
    targetAudience: ['Business Partners', 'Private Investors', 'High-Income Earners', 'Retiring Principals'],
    deliverables: [
      'Comprehensive Balance Sheet Diagnostics',
      'Debt vs. Equity Capital Evaluation',
      'Partner Buyout & Succession Frameworks',
      'Risk Management & Asset Protection Reviews'
    ],
    startingPrice: '$299/session'
  }
];

export const BOOKKEEPING_PACKAGES: BookkeepingPackage[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: 199,
    cadence: 'per month',
    description: 'Perfect for freelancers, sole proprietors, and early-stage ventures needing reliable monthly financial records.',
    transactionLimit: 'Up to 75 transactions / month',
    idealFor: 'Solo founders, consultants & micro-businesses',
    features: [
      'Monthly bank & credit card reconciliations (up to 2 accounts)',
      'Automated transaction categorization',
      'Standard monthly Profit & Loss and Balance Sheet',
      'Year-end tax ready financial package',
      'Dedicated email support (48h response)',
      'Secure cloud document portal access'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 399,
    cadence: 'per month',
    description: 'Our most requested plan for established small businesses seeking proactive financial clarity and clean books.',
    popular: true,
    transactionLimit: 'Up to 250 transactions / month',
    idealFor: 'Growing SMBs with 1-15 team members',
    features: [
      'Reconciliation of up to 5 financial accounts',
      'Detailed transaction tracking & receipt matching',
      'Monthly P&L, Balance Sheet & Cash Flow Statement',
      'Accounts Payable & Receivable tracking support',
      'Quarterly 30-minute advisor review call',
      'Dedicated bookkeeper & priority email/phone support',
      'Software sync with QuickBooks / Xero'
    ]
  },
  {
    id: 'business-plus',
    name: 'Business Plus',
    price: 699,
    cadence: 'per month',
    description: 'Full-service financial back-office solution for fast-scaling organizations requiring custom reporting.',
    transactionLimit: 'Unlimited monthly transactions',
    idealFor: 'Multi-entity businesses, e-commerce & high-volume teams',
    features: [
      'Unlimited account reconciliations & multi-entity support',
      'Weekly transaction processing & expense approvals',
      'Custom KPI dashboards & departmental reporting',
      'Full Accounts Payable / Receivable workflow management',
      'Monthly 60-minute strategic advisory session',
      'Direct Slack/Teams channel with senior controller',
      'Integration with custom ERP / inventory systems'
    ]
  }
];

export const PRICING_ITEMS: PricingItem[] = [
  {
    id: 'ind-tax',
    title: 'Individual Tax Filing',
    category: 'Tax Preparation',
    price: '$149',
    cadence: 'starting fee',
    badge: 'Individuals',
    description: 'Comprehensive personal return preparation ensuring full deductions and total compliance.',
    features: [
      'Form 1040 + standard schedules',
      'W-2, 1099, & interest/dividend reporting',
      'Electronic filing with instant confirmation',
      'Secure digital document upload',
      'Year-round digital copy access'
    ],
    buttonText: 'Book Individual Filing',
    serviceId: 'tax-preparation'
  },
  {
    id: 'biz-tax',
    title: 'Business Tax Filing',
    category: 'Business Services',
    price: '$499',
    cadence: 'starting fee',
    badge: 'Popular',
    description: 'Corporate and partnership tax returns structured for accuracy and credit utilization.',
    features: [
      'Form 1120, 1120-S, 1065, or Schedule C',
      'Multi-state filing allocation review',
      'Depreciation & amortization schedules',
      'Owner K-1 distribution packages',
      'Pre-filing advisor consultation'
    ],
    buttonText: 'Book Business Filing',
    serviceId: 'business-tax'
  },
  {
    id: 'tax-plan',
    title: 'Tax Planning',
    category: 'Advisory',
    price: '$299',
    cadence: 'per session',
    badge: 'Strategic',
    description: 'Forward-looking tax strategy designed to optimize liabilities before year-end.',
    features: [
      'Comprehensive historical return review',
      'Entity structure optimization analysis',
      '12-month tax liability forecast',
      'Custom deduction & credit checklist',
      '60-minute strategy roadmap review'
    ],
    buttonText: 'Schedule Planning',
    serviceId: 'tax-planning'
  },
  {
    id: 'monthly-bookkeeping',
    title: 'Bookkeeping',
    category: 'Monthly Retainer',
    price: '$199',
    cadence: 'per month',
    description: 'Accurate, timely financial records so you can run your business with total confidence.',
    features: [
      'Monthly bank & card reconciliations',
      'GAAP-standard monthly financial reports',
      'Receipt organization & ledger maintenance',
      'Tax-season readiness guarantee',
      'Unlimited portal document storage'
    ],
    buttonText: 'View Packages',
    serviceId: 'bookkeeping'
  },
  {
    id: 'biz-advisory',
    title: 'Business Advisory',
    category: 'Executive Advisory',
    price: '$399',
    cadence: 'per session',
    badge: 'High Impact',
    description: 'Dedicated financial analysis and strategic guidance for ambitious leadership teams.',
    features: [
      'Cash flow & burn rate diagnostic',
      'Pricing model & gross margin analysis',
      'Budget vs. actual variance review',
      'Expansion & capital allocation guidance',
      'Written executive recommendations deck'
    ],
    buttonText: 'Book Advisory Session',
    serviceId: 'business-advisory'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'daniel-mercer',
    name: 'Daniel Mercer',
    role: 'Managing Tax Advisor',
    credentials: 'CPA, MST (Master of Science in Taxation)',
    specialization: 'Corporate Taxation, High-Net-Worth Strategy, Cross-Border Structuring',
    experience: '18+ Years in Senior Tax Advisory',
    bio: 'Daniel leads the taxation practice at Vantage Tax & Advisory. Prior to founding the practice, Daniel spent over a decade leading national tax strategy for mid-market private enterprises and family investment offices.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
    email: 'd.mercer@vantagetaxadvisory.com',
    linkedIn: 'linkedin.com/in/daniel-mercer-tax'
  },
  {
    id: 'sophia-bennett',
    name: 'Sophia Bennett',
    role: 'Senior Accounting Consultant',
    credentials: 'CPA, CMA (Certified Management Accountant)',
    specialization: 'GAAP Financial Reporting, Financial System Integration, Operational Accounting',
    experience: '14+ Years in Corporate Accounting',
    bio: 'Sophia oversees the accounting and client financial reporting division. She excels in building automated reconciliation systems, streamlining accounts payable/receivable, and delivering pristine monthly management packs.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    email: 's.bennett@vantagetaxadvisory.com',
    linkedIn: 'linkedin.com/in/sophia-bennett-cpa'
  },
  {
    id: 'michael-reed',
    name: 'Michael Reed',
    role: 'Business Advisory Partner',
    credentials: 'MBA (Finance), CFA Charterholder',
    specialization: 'Cash Flow Optimization, Growth Capital Advisory, Strategic M&A Advisory',
    experience: '16+ Years in Corporate Finance',
    bio: 'Michael directs executive advisory services, collaborating with founders and corporate boards to translate ledger numbers into scalable growth strategies, margin improvements, and prudent capital allocation frameworks.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    email: 'm.reed@vantagetaxadvisory.com',
    linkedIn: 'linkedin.com/in/michael-reed-advisory'
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Private Wealth Tax Strategist',
    credentials: 'JD, LL.M in Taxation',
    specialization: 'Estate Tax Planning, Multi-Generational Wealth, Executive Compensation',
    experience: '11+ Years in Wealth Preservation',
    bio: 'Elena provides strategic counsel to entrepreneurs, family offices, and executives navigating complex equity events, gift and estate structures, and long-term tax deferral strategies.',
    image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&q=80&w=600',
    email: 'e.rostova@vantagetaxadvisory.com',
    linkedIn: 'linkedin.com/in/elena-rostova-tax'
  },
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Director of Bookkeeping & Payroll',
    credentials: 'FPC, Certified Payroll Professional',
    specialization: 'Multi-State Payroll, Compliance Automation, Cloud Ledger Migration',
    experience: '12+ Years in Financial Operations',
    bio: 'Marcus oversees all day-to-day transaction processing, payroll execution, and cloud platform integrations, ensuring client ledgers remain synchronized and completely audit-ready every single week.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    email: 'm.vance@vantagetaxadvisory.com',
    linkedIn: 'linkedin.com/in/marcus-vance-cpa'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Their team made a complicated multi-state corporate tax return incredibly easy to understand. We now have complete confidence in our quarterly projections.',
    author: 'Eleanor Sterling',
    role: 'Founder & CEO',
    companyType: 'Apex Architectural Studio',
    rating: 5,
    serviceReceived: 'Business Tax & Advisory',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '2',
    quote: 'Transitioning our monthly bookkeeping to Vantage was the single best operational decision we made this year. Reports arrive on time and are impeccably clean.',
    author: 'Marcus Thornton',
    role: 'Managing Partner',
    companyType: 'Thornton Logistics Group',
    rating: 5,
    serviceReceived: 'Monthly Bookkeeping & Accounting',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '3',
    quote: 'Daniel and his team took the time to review our historical returns and developed a personalized tax strategy that perfectly aligned with our expansion roadmap.',
    author: 'Dr. Julian Morales',
    role: 'Principal Director',
    companyType: 'Metro Specialty Dental Group',
    rating: 5,
    serviceReceived: 'Tax Planning & Advisory',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '4',
    quote: 'The level of responsiveness and technical precision is what sets Vantage apart. When you work in high-growth e-commerce, having real-time numbers is everything.',
    author: 'Claire Campbell',
    role: 'Chief Financial Officer',
    companyType: 'Nordic Warehousing Co.',
    rating: 5,
    serviceReceived: 'Business Advisory & Payroll',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    title: 'Helping a Growing Business Improve Financial Visibility',
    clientType: 'Commercial Design & Fabrication Firm',
    industry: 'Creative & Manufacturing',
    tag: 'Accounting & Advisory',
    challenge: 'The client experienced 65% year-over-year revenue expansion but relied on disjointed spreadsheets. This caused delayed month-end closes, unpredictable tax liabilities, and cash flow timing gaps with vendors.',
    approach: [
      'Restructured Chart of Accounts to mirror actual project cost centers and materials margins.',
      'Implemented automated reconciliation schedules reducing month-end close from 28 days to 5 days.',
      'Established a rolling 13-week cash flow forecasting model tied to active client contracts.',
      'Constructed a dedicated quarterly tax reserve account to eliminate year-end cash surprises.'
    ],
    outcome: 'The leadership team gained real-time visibility into project-level profitability, stabilized working capital reserves, and completed their annual tax filing 45 days ahead of deadline without filing extensions.',
    illustrativeMetrics: [
      { label: 'Month-End Close', value: '5 Days (from 28)' },
      { label: 'Reconciliation Precision', value: '100% Audit Ready' },
      { label: 'Quarterly Tax Predictability', value: '±2% Variance' }
    ]
  },
  {
    id: 'case-2',
    title: 'Strategic Multi-Entity Tax Structuring for Technology Consultancy',
    clientType: 'Digital Engineering & Cloud Agency',
    industry: 'Technology Services',
    tag: 'Tax Planning',
    challenge: 'Operating under an outdated single LLC structure across 4 states, the firm faced redundant state tax assessments and lacked structured retirement deferral channels for founding partners.',
    approach: [
      'Conducted a comprehensive multi-state nexus analysis to identify appropriate state filing methodologies.',
      'Collaborated on converting operating units to an S-Corporation holding structure with pass-through optimization.',
      'Structured a customized Defined Benefit cash balance plan alongside existing 401(k) profit-sharing.',
      'Instituted quarterly tax planning reviews to adjust estimated payments based on real-time pipeline volume.'
    ],
    outcome: 'Eliminated duplicative state filing penalties, structured legitimate tax-advantaged retirement contributions for key principals, and established automated quarterly tax distributions.',
    illustrativeMetrics: [
      { label: 'Multi-State Nexus Cleanliness', value: '100% Compliant' },
      { label: 'Filing Workflow Hours Saved', value: '120+ Hours/Yr' },
      { label: 'Planning Cadence', value: 'Quarterly Scheduled' }
    ]
  },
  {
    id: 'case-3',
    title: 'Modernizing Payroll & Bookkeeping for Multi-Location Medical Practice',
    clientType: 'Specialized Outpatient Healthcare Network',
    industry: 'Healthcare & Wellness',
    tag: 'Bookkeeping & Payroll',
    challenge: 'Managing 4 clinical locations with 45 healthcare professionals led to tangled payroll classifications, delayed vendor payments, and inconsistent ledger entries between physical facilities.',
    approach: [
      'Standardized cloud bookkeeping across all 4 locations with unified vendor categories.',
      'Automated payroll schedules with automated clinician compensation tier calculations.',
      'Instituted a centralized Accounts Payable review system with departmental approval limits.',
      'Delivered monthly comparative facility P&L reports to board members by the 7th of each month.'
    ],
    outcome: 'Reduced payroll processing errors to zero, eliminated late vendor fees, and provided clinic directors with actionable departmental overhead benchmarking.',
    illustrativeMetrics: [
      { label: 'Payroll Error Rate', value: '0.00%' },
      { label: 'Reporting Timeliness', value: 'By 7th Monthly' },
      { label: 'Locations Synchronized', value: '4 Clinics' }
    ]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    title: '7 Ways to Prepare for Tax Season: A Structured Checklist',
    slug: '7-ways-to-prepare-for-tax-season',
    category: 'Tax Strategy',
    excerpt: 'Proactive steps individuals and small business owners can take today to eliminate stress, avoid deadline scrambles, and ensure clean filing.',
    date: 'February 12, 2026',
    readTime: '5 min read',
    author: 'Daniel Mercer',
    authorRole: 'Managing Tax Advisor',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600',
    tags: ['Tax Prep', 'Checklist', 'Deadlines', 'Individual Tax'],
    content: [
      'As tax season approaches, the difference between a smooth filing experience and a stressful scramble comes down to early organization.',
      '1. Consolidate All Income Documents: Gather your W-2s, 1099-NECs, 1099-INTs, and brokerage 1099-B statements in one secure digital folder.',
      '2. Verify Estimated Tax Payments: Check your records for Q1–Q4 quarterly estimated tax vouchers paid to ensure federal and state credits are claimed accurately.',
      '3. Reconcile Business Ledgers Early: Ensure all bank accounts and credit cards are reconciled through December 31 before passing figures to your advisor.',
      '4. Compile Healthcare and HSA Documentation: Keep Forms 1095-A, 1095-B, or 5498-SA accessible to verify qualifying deductions.',
      '5. Review Deductible Mileage and Home Office Logs: Ensure vehicle mileage logs have documented business purposes and date ranges.',
      '6. Check for Carryover Losses: Review prior-year returns for capital loss or Net Operating Loss (NOL) carryforwards that may offset current gains.',
      '7. Schedule Your Advisor Review in Early Q1: Advisors have significantly greater availability in January and February to evaluate complex scenarios before peak filing windows.'
    ]
  },
  {
    id: 'blog-2',
    title: 'Tax Planning Basics for Business Owners: Beyond the April Deadline',
    slug: 'tax-planning-basics-for-business-owners',
    category: 'Tax Strategy',
    excerpt: 'How shifting your mindset from reactive tax preparation to proactive year-round tax planning transforms your balance sheet.',
    date: 'January 28, 2026',
    readTime: '6 min read',
    author: 'Daniel Mercer',
    authorRole: 'Managing Tax Advisor',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    tags: ['Business Tax', 'Planning', 'Cash Flow', 'Strategy'],
    content: [
      'Many entrepreneurs treat taxes as a once-a-year historical event. However, by the time April arrives, the previous calendar year is locked, leaving virtually no room to influence tax outcomes.',
      'Proactive tax planning happens throughout the entire operational cycle: reviewing entity classifications, structuring capital equipment purchases with Section 179 depreciation rules, and evaluating executive compensation packages.',
      'By holding mid-year and Q4 reviews with your financial advisor, you can project year-end taxable income accurately, reserve appropriate cash reserves, and make informed decisions regarding reinvestment.'
    ]
  },
  {
    id: 'blog-3',
    title: 'Understanding Business Expenses: What Is Legitimate and Deductible',
    slug: 'understanding-business-expenses',
    category: 'Compliance',
    excerpt: 'A clear guide on the difference between ordinary and necessary business expenses, capital expenditures, and personal items.',
    date: 'January 15, 2026',
    readTime: '7 min read',
    author: 'Sophia Bennett',
    authorRole: 'Senior Accounting Consultant',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600',
    tags: ['Deductions', 'Bookkeeping', 'Compliance', 'SMB'],
    content: [
      'The foundational standard for a deductible business expense is that it must be both "ordinary" (common and accepted in your trade) and "necessary" (helpful and appropriate for your business operations).',
      'Common legitimate business expenses include technology subscriptions, professional legal and accounting fees, business insurance premiums, office rent, and employee wages.',
      'Crucially, expenses that provide enduring value beyond a single tax year—such as machinery, company vehicles, or significant software development—must typically be capitalized and depreciated rather than expensed immediately.'
    ]
  },
  {
    id: 'blog-4',
    title: 'Why Accurate Bookkeeping Matters: The Foundation of Every Sound Decision',
    slug: 'why-accurate-bookkeeping-matters',
    category: 'Accounting',
    excerpt: 'Clean bookkeeping is far more than compliance—it is your business’s navigational dashboard and early warning system.',
    date: 'December 20, 2025',
    readTime: '4 min read',
    author: 'Marcus Vance',
    authorRole: 'Director of Bookkeeping',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600',
    tags: ['Bookkeeping', 'Financial Health', 'Cash Flow'],
    content: [
      'Without reconciled monthly ledgers, founders often confuse bank balance with available profit. A healthy bank account can mask upcoming vendor payables, payroll tax liabilities, or seasonal revenue drops.',
      'Regular monthly bookkeeping provides clean Profit & Loss statements, balance sheets, and accounts receivable aging reports that enable you to identify non-paying clients early and maintain positive working capital.'
    ]
  },
  {
    id: 'blog-5',
    title: 'How to Organize Your Financial Records for Audit Readiness',
    slug: 'how-to-organize-your-financial-records',
    category: 'Compliance',
    excerpt: 'Best practices for document retention, digital indexing, and cloud record-keeping for businesses and private individuals.',
    date: 'November 30, 2025',
    readTime: '5 min read',
    author: 'Sophia Bennett',
    authorRole: 'Senior Accounting Consultant',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600',
    tags: ['Audit Readiness', 'Record Retention', 'Security'],
    content: [
      'Financial records should generally be retained for a minimum of 3 to 7 years depending on document classification. Tax returns, property purchase records, and corporate minute books should be kept indefinitely.',
      'Transitioning from physical paper receipts to categorized, date-stamped digital PDFs with clear naming conventions ensures that any financial review can be resolved within hours rather than weeks.'
    ]
  },
  {
    id: 'blog-6',
    title: 'Financial Planning for Growing Businesses: Key Metrics to Track',
    slug: 'financial-planning-for-growing-businesses',
    category: 'Business Advisory',
    excerpt: 'From Gross Margin to Net Working Capital: five essential financial indicators every executive should monitor monthly.',
    date: 'November 14, 2025',
    readTime: '8 min read',
    author: 'Michael Reed',
    authorRole: 'Business Advisory Partner',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
    tags: ['Advisory', 'KPIs', 'Growth', 'Financial Health'],
    content: [
      'Scaling a business requires looking beyond top-line revenue. A company generating $5M with a 4% net margin has vastly different risk profiles and flexibility than a $2M enterprise with a 28% margin.',
      'Essential metrics to monitor on a monthly basis include Gross Profit Margin by service line, Quick Ratio (liquidity), Days Sales Outstanding (DSO), Customer Acquisition Cost vs Lifetime Value, and Cash Runway in months.'
    ]
  }
];

export const RESOURCES: ResourceItem[] = [
  {
    id: 'res-1',
    title: 'Year-End Tax Preparation Checklist',
    type: 'Checklist',
    category: 'Tax Preparation',
    description: 'A comprehensive interactive checklist covering all income documents, deduction categories, and verification steps before filing.',
    estimatedTime: '15 min audit',
    downloadFormat: 'PDF & Interactive Tool',
    checklistItems: [
      { id: 'c1', text: 'Gather all W-2 forms from all employers', category: 'Income' },
      { id: 'c2', text: 'Collect 1099-NEC & 1099-MISC forms for freelance/contract work', category: 'Income' },
      { id: 'c3', text: 'Download 1099-INT, 1099-DIV & consolidated 1099-B statements', category: 'Investments' },
      { id: 'c4', text: 'Retrieve Form 1098 Mortgage Interest Statement', category: 'Deductions' },
      { id: 'c5', text: 'Compile receipts for charitable donations over $250 with written acknowledgments', category: 'Deductions' },
      { id: 'c6', text: 'Confirm total quarterly estimated payments made to IRS and State agencies', category: 'Estimated Taxes' },
      { id: 'c7', text: 'Verify HSA or FSA contributions and qualified expenditure receipts', category: 'Healthcare' },
      { id: 'c8', text: 'Review annual business mileage log and vehicle maintenance records', category: 'Business' }
    ]
  },
  {
    id: 'res-2',
    title: 'Small Business Tax Basics: The Essential Handbook',
    type: 'Guide',
    category: 'Business Tax',
    description: 'Understand federal tax classifications (Sole Prop vs LLC vs S-Corp), quarterly obligations, and deductible expenditure categories.',
    estimatedTime: '20 min read',
    downloadFormat: 'Comprehensive Digital Guide'
  },
  {
    id: 'res-3',
    title: 'Common Tax Filing Mistakes & How to Avoid Them',
    type: 'Guide',
    category: 'Tax Preparation',
    description: 'Detailed analysis of the top 10 most common mathematical, filing status, and documentation mistakes that trigger return delays or notices.',
    estimatedTime: '10 min read',
    downloadFormat: 'PDF Reference Sheet'
  },
  {
    id: 'res-4',
    title: 'Preparing Your Business for Tax Season: 6-Week Action Plan',
    type: 'Checklist',
    category: 'Accounting & Compliance',
    description: 'A phased weekly timeline for finance directors and business owners to prepare clean ledgers, 1099 distributions, and asset inventories.',
    estimatedTime: '6-Week Roadmap',
    downloadFormat: 'Interactive Timeline'
  },
  {
    id: 'res-5',
    title: 'Understanding Business Expenses & Deductions Guide',
    type: 'Guide',
    category: 'Bookkeeping',
    description: 'Categorization guidelines for meals, travel, equipment, software, and home office expenses with clear compliance parameters.',
    estimatedTime: '12 min read',
    downloadFormat: 'PDF Guide'
  },
  {
    id: 'res-6',
    title: 'Chart of Accounts Starter Blueprint',
    type: 'Template',
    category: 'Accounting',
    description: 'Standardized accounting Chart of Accounts template tailored for service businesses, agencies, and e-commerce companies.',
    estimatedTime: 'Instant Template',
    downloadFormat: 'Excel & CSV Template'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Tax Services',
    question: 'What tax services do you provide?',
    answer: 'Vantage Tax & Advisory provides full-spectrum tax services for individuals and corporate entities. This includes federal, state, and local tax preparation; proactive multi-year tax planning; multi-state corporate tax filings (S-Corps, C-Corps, Partnerships, LLCs); and year-round compliance support.'
  },
  {
    id: 'faq-2',
    category: 'Business & Accounting',
    question: 'Do you work with businesses?',
    answer: 'Yes. A substantial portion of our practice is dedicated to small and mid-sized businesses, startups, professional practices, and growing enterprises. We provide end-to-end business tax preparation, monthly bookkeeping, multi-state payroll, financial reporting, and executive business advisory.'
  },
  {
    id: 'faq-3',
    category: 'Pricing & Plans',
    question: 'How much does tax preparation cost?',
    answer: 'Our pricing is clear and transparent based on the complexity of your return. Individual tax filing starts at $149 for standard personal filings, while business returns start at $499. We provide upfront, transparent written scopes so you never encounter unexpected billing.'
  },
  {
    id: 'faq-4',
    category: 'Tax Services',
    question: 'How does strategic tax planning work?',
    answer: 'Unlike reactive tax preparation (which reviews the past year after it has ended), tax planning is a forward-looking advisory process. We analyze upcoming income streams, asset purchases, business structures, and retirement plans to model your tax liability in advance and implement legitimate strategies before year-end.'
  },
  {
    id: 'faq-5',
    category: 'Business & Accounting',
    question: 'Can you help with ongoing monthly bookkeeping?',
    answer: 'Absolutely. We offer three structured monthly bookkeeping packages starting at $199/month. Our team connects to your accounts, categorizes transactions, reconciles statements, and delivers clean monthly financial statements so your books are consistently audit-ready and up-to-date.'
  },
  {
    id: 'faq-6',
    category: 'Process & Portal',
    question: 'Do you offer initial consultations?',
    answer: 'Yes, we offer structured consultation sessions for both individuals and businesses. You can request a consultation directly through our online booking scheduler to discuss your specific financial situation and review our service offerings.'
  },
  {
    id: 'faq-7',
    category: 'Process & Portal',
    question: 'How do I upload documents to your firm?',
    answer: 'Clients receive access to our secure digital Client Portal. You can easily drag and drop your tax forms (W-2s, 1099s), receipts, prior-year returns, or business ledgers directly into designated category folders with instant confirmation.'
  },
  {
    id: 'faq-8',
    category: 'Process & Portal',
    question: 'How long does the tax preparation process take?',
    answer: 'Once all required source documents are uploaded and confirmed complete, typical individual returns are finalized within 5 to 7 business days. Complex corporate filings and multi-state returns generally take 10 to 14 business days, including a thorough quality review and review call.'
  },
  {
    id: 'faq-9',
    category: 'Process & Portal',
    question: 'Can I access my finalized tax documents online anytime?',
    answer: 'Yes. All completed returns, financial statements, and uploaded records are archived in your digital Client Portal for 24/7 access and secure on-demand download whenever you need them for mortgages, loans, or personal records.'
  }
];

export const DEMO_PORTAL_DOCS: UploadedDoc[] = [
  {
    id: 'doc-1',
    name: 'Form_1040_Draft_2025.pdf',
    category: 'Tax Documents',
    size: '1.4 MB',
    uploadDate: 'Feb 20, 2026',
    status: 'Reviewed',
    fileType: 'PDF'
  },
  {
    id: 'doc-2',
    name: 'Consolidated_Brokerage_1099B.pdf',
    category: 'Tax Documents',
    size: '3.8 MB',
    uploadDate: 'Feb 15, 2026',
    status: 'Reviewed',
    fileType: 'PDF'
  },
  {
    id: 'doc-3',
    name: 'Q4_Financial_Statement_Package.pdf',
    category: 'Business Records',
    size: '2.1 MB',
    uploadDate: 'Jan 28, 2026',
    status: 'Reviewed',
    fileType: 'PDF'
  },
  {
    id: 'doc-4',
    name: 'Payroll_Summary_December_2025.xlsx',
    category: 'Payroll Documents',
    size: '840 KB',
    uploadDate: 'Jan 10, 2026',
    status: 'Reviewed',
    fileType: 'XLSX'
  },
  {
    id: 'doc-5',
    name: 'Equipment_Capital_Invoices_2025.zip',
    category: 'Receipts',
    size: '14.2 MB',
    uploadDate: 'Feb 24, 2026',
    status: 'Pending Review',
    fileType: 'ZIP'
  }
];

export const OFFICE_LOCATIONS = [
  {
    city: 'New York Financial District',
    type: 'Corporate Headquarters',
    address: '450 Lexington Avenue, Suite 2400',
    location: 'New York, NY 10017',
    phone: '(800) 555-0194',
    email: 'nyc@vantagetaxadvisory.com',
    hours: 'Mon – Fri: 8:30 AM – 6:00 PM EST'
  },
  {
    city: 'San Francisco Tech Corridor',
    type: 'West Coast Advisory Office',
    address: '100 Pine Street, 18th Floor',
    location: 'San Francisco, CA 94111',
    phone: '(800) 555-0195',
    email: 'sf@vantagetaxadvisory.com',
    hours: 'Mon – Fri: 8:30 AM – 5:30 PM PST'
  }
];

export const TAX_DEADLINES = [
  {
    date: 'January 15, 2026',
    title: 'Q4 Estimated Tax Payment',
    category: 'Individual & Small Business',
    description: 'Final installment for 2025 quarterly estimated tax liabilities to prevent IRS underpayment penalties.'
  },
  {
    date: 'January 31, 2026',
    title: 'W-2 & 1099-NEC Filing Deadline',
    category: 'Employer Compliance',
    description: 'Distribute Form W-2s to employees and Form 1099-NECs to non-employee independent contractors.'
  },
  {
    date: 'March 16, 2026',
    title: 'S-Corp (1120-S) & Partnership (1065) Filing',
    category: 'Corporate Tax',
    description: 'Deadline to file pass-through returns or submit Form 7004 for a 6-month extension.'
  },
  {
    date: 'April 15, 2026',
    title: 'Individual (1040) & C-Corp (1120) Filing',
    category: 'Federal Tax Deadline',
    description: 'Annual filing deadline for individual returns and C-Corporations, plus Q1 2026 estimated tax payments.'
  },
  {
    date: 'June 15, 2026',
    title: 'Q2 Estimated Tax Payment',
    category: 'Quarterly Estimates',
    description: 'Second quarterly estimated tax payment milestone for business owners and self-employed professionals.'
  },
  {
    date: 'September 15, 2026',
    title: 'Q3 Estimated Tax & Extended Entity Filing',
    category: 'Quarterly & Extended',
    description: 'Third quarter estimated payment due, and extended deadline for Form 1065 and 1120-S tax returns.'
  },
  {
    date: 'October 15, 2026',
    title: 'Extended Individual (1040) Return Deadline',
    category: 'Extended Filing',
    description: 'Final deadline for taxpayers who requested a 6-month extension with Form 4868.'
  }
];

