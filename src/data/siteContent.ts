import type { Article, CategoryMeta, FaqItem, Project, Service } from '../types';

export const DEFAULT_SITE_URL = 'https://mrs-admin-multiverse.onrender.com';
export const SITE_LAST_UPDATED_ISO = '2026-12-06';
export const SITE_LAST_UPDATED_DISPLAY = 'December 6, 2026';

export const HOME_SEO = {
  title: 'MRS ADMIN — Business Guides, Student Earning & Web Hub',
  description:
    'Explore business hubs, zero-cost student earning guides, Blogger SEO tutorials, remote IT & CV services, planned projects, and charity work by M R S.',
};

export const PROFILE_DATA = {
  displayName: 'M R S',
  fullName: 'M R S',
  username: 'mrxshahin',
  role: 'Founder, Web Manager & Remote Operations Specialist',
  headline: 'Remote IT Support, Virtual Assistance & Administrative Operations Specialist',
  subHeadline:
    'I help businesses, entrepreneurs, and individuals simplify their daily operations, solve technical problems, manage digital tasks, and stay productive — without the overhead of hiring a full-time employee.',
  availability: 'Open for Remote Contracts, Consultations & Web Solutions',
  timezone: 'UTC+6 · Available for Asynchronous Remote Collaboration',
  languages: ['English', 'Bengali'],
  experienceSince: '2018',
  gravatarUrl: 'https://gravatar.com/mrxshahin',
  phone: '+8809611056361',
  phoneFormatted: '+880 9611-056361',
  email: 'mr216873@gmail.com',
  calendlyUrl: 'https://calendly.com/mrxshahin',
  linkedinUrl: 'https://www.linkedin.com/in/mrmahbubur',
  twitterUrl: 'https://x.com/Mrshahinx',
  twitterHandle: '@Mrshahinx',
  blueskyUrl: 'https://bsky.app/profile/mrxshahin.bsky.social',
  blueskyHandle: 'mrxshahin.bsky.social',
  wordpressUrl: 'https://mrxshahin.wordpress.com',
  charityUrl: 'https://mrscharityfoundation.blogspot.com/',
  quote: 'If you want to build something big, you have to start with a small step.',
  aboutTitle: 'About M R S — Independent Digital Operations & Multiverse Mission',
  aboutParagraphs: [
    'I am M R S (@mrxshahin), an online entrepreneur, web manager, and remote operations specialist authoring technical guides and supporting digital workflows since 2018, backed by a certified 360-Hour Computer Systems Course.',
    'Through MRS ADMIN and the M R S Multiverse ecosystem, my goal is straightforward: share practical business, side-income, and technology resources while providing direct remote IT troubleshooting, virtual assistance, website management, and professional CV design.',
    'Alongside client services, M R S supports the M R S Charity Foundation (“Poverty Ends With Us — Humanity United Against Poverty”), dedicated to helping underprivileged individuals and students.',
  ],
  coreValues: [
    {
      title: 'Accuracy & Clean Execution',
      detail: 'Structured spreadsheets, tested web layouts, and clear documentation delivered with careful attention to detail.',
    },
    {
      title: 'Asynchronous Remote Readiness',
      detail: 'Organized progress across international time zones with clear written updates and minimal back-and-forth.',
    },
    {
      title: 'Zero-Capital Student Guidance',
      detail: 'Practical earning guides and digital skill roadmaps for students without upfront fees or misleading schemes.',
    },
    {
      title: 'Direct Owner Communication',
      detail: 'Every task, CV, web setup, and support request is handled directly with M R S via WhatsApp, email, or Calendly.',
    },
  ],
  credentials: [
    { label: 'Certified', value: '360-Hour Computer Systems Course' },
    { label: 'Technical Writing', value: 'Authoring Guides & Docs Since 2018' },
    { label: 'Remote Experience', value: 'Multi-Year Independent Online Operations' },
    { label: 'Work Style', value: 'Self-Directed, Async-Ready & Detail-Oriented' },
  ],
  whyWorkWithMe: [
    'Accuracy, reliability, clear communication, and independent problem-solving.',
    'Comfortable working remotely, handling asynchronous tasks, and organizing workloads around agreed deadlines.',
    'Focus on understanding the desired outcome, finding a practical way to achieve it, and delivering organized work with minimal unnecessary back-and-forth.',
    'Comfortable working across multiple international time zones.',
  ],
};

export const VERIFIED_SOCIAL_PROFILES = [
  { label: 'Gravatar', href: PROFILE_DATA.gravatarUrl },
  { label: 'LinkedIn', href: PROFILE_DATA.linkedinUrl },
  { label: `X (${PROFILE_DATA.twitterHandle})`, href: PROFILE_DATA.twitterUrl },
  { label: 'Bluesky', href: PROFILE_DATA.blueskyUrl },
  { label: 'WordPress Portal', href: PROFILE_DATA.wordpressUrl },
  { label: 'M R S Charity Foundation', href: PROFILE_DATA.charityUrl },
  { label: 'MRX Shahin Tech Portal', href: 'https://mrxshahin.blogspot.com/' },
] as const;

export const BLOG_METADATA = {
  title: 'MRS ADMIN',
  tagline: 'M R S Multiverse — Digital Entrepreneurship & Web Resources',
  author: 'M R S',
  email: PROFILE_DATA.email,
  phone: PROFILE_DATA.phone,
  whatsappNumber: '8809611056361',
  charityUrl: PROFILE_DATA.charityUrl,
  techPortalUrl: 'https://mrxshahin.blogspot.com/',
  quote: PROFILE_DATA.quote,
};

export const AFFILIATE_DISCLOSURE = {
  shortNotice:
    'Disclosure: Partner banners and deals on this site use affiliate links (Alibaba WW and AliExpress WW) via Admitad. Clicking or purchasing through them may earn MRS ADMIN a referral commission at no extra cost to you.',
  pageTitle: 'Affiliate & Advertising Disclosure',
  seoTitle: 'Affiliate & Advertising Disclosure | MRS ADMIN',
  seoDescription:
    'Transparent disclosure for Alibaba WW and AliExpress WW partner links on MRS ADMIN, marked with rel="sponsored noopener" across pages.',
};

export const CATEGORIES: CategoryMeta[] = [
  {
    name: 'Business Hub',
    slug: 'business-hub',
    tagline: 'Practical online business workflows, service delivery, and solo operations.',
    seoTitle: 'Business Hub Guides & Workflows | MRS ADMIN',
    seoDescription:
      'Practical guides on starting small online ventures, asynchronous client operations, and digital business workflows curated by M R S (@mrxshahin).',
    directAnswer:
      'The Business Hub helps founders and independent workers turn practical digital skills into reliable online services without large upfront budgets. Guides focus on solving one clear client problem well, keeping communication direct, and documenting deliverables cleanly.',
    whoItIsFor: [
      'Beginners building an online service presence from scratch without full-time staff',
      'Solo freelancers shifting from one-off tasks to repeatable client operations',
      'Small teams looking for asynchronous administrative, web, or IT workflows',
    ],
    howToChoose: [
      'Start by reading the overview guide if you want to understand the full M R S ecosystem and available services.',
      'Choose the operational habits guide if you already have a technical or administrative skill and want steadier remote client workflows.',
      'Use direct WhatsApp or Calendly consultation when you need help scoping a real website or operations setup.',
    ],
    comparisonRows: [
      {
        option: 'Ecosystem Overview',
        bestFor: 'New visitors & service clients',
        costOrRequirement: 'Free reading',
        keyConsideration: 'Maps all content hubs, charity work, and direct services',
      },
      {
        option: 'Operational Habits Guide',
        bestFor: 'Independent remote workers',
        costOrRequirement: 'Existing core skill + clear checklist',
        keyConsideration: 'Prioritizes direct written clarity and documentation',
      },
      {
        option: 'Direct Operations Support',
        bestFor: 'Owners needing hands-on help',
        costOrRequirement: 'Rate discussed directly per scope',
        keyConsideration: 'Async-ready execution handled directly with M R S',
      },
    ],
    faqs: [
      {
        q: 'Do I need capital to follow the Business Hub guides?',
        a: 'No. The guides focus on service skills, clear communication, and free or low-overhead web tools rather than capital-heavy ventures.',
      },
      {
        q: 'Can businesses hire M R S directly for administrative or web tasks?',
        a: 'Yes. Businesses can submit an online inquiry, email mr216873@gmail.com, or book a slot on Calendly.',
      },
    ],
    updatedAt: SITE_LAST_UPDATED_ISO,
  },
  {
    name: 'Money-Making',
    slug: 'money-making',
    tagline: 'Honest online income realities, real skills, and scam-prevention checklists.',
    seoTitle: 'Digital Income & Online Work Guides | MRS ADMIN',
    seoDescription:
      'Honest online income guides focused on reusable digital skills, client services, and spotting pay-to-work scams without exaggerated claims.',
    directAnswer:
      'Money-Making guides on MRS ADMIN focus on realistic online work grounded in client services, reusable digital templates, and clear educational writing. No guide promises guaranteed daily returns, passive shortcuts, or pay-to-join task schemes.',
    whoItIsFor: [
      'Visitors sorting legitimate remote skill paths from misleading internet ads',
      'Creators building reusable templates, guides, or web administration skills',
      'Learners checking red flags before joining any third-party online platform',
    ],
    howToChoose: [
      'Compare skill-based client work (IT help, spreadsheets, CV layout) against reusable assets (templates, tutorials).',
      'Always verify that a platform or client never asks for an upfront joining fee or deposit.',
    ],
    comparisonRows: [
      {
        option: 'Client Service Work',
        bestFor: 'Faster initial validation of skills',
        costOrRequirement: 'PC/phone + reliable communication',
        keyConsideration: 'Income scales with task quality and client trust',
      },
      {
        option: 'Reusable Digital Assets',
        bestFor: 'Templates, documentation & niche guides',
        costOrRequirement: 'Upfront build time + testing',
        keyConsideration: 'Requires solving a real user problem first',
      },
      {
        option: 'Pay-to-Join Task Schemes',
        bestFor: 'Avoid completely',
        costOrRequirement: 'Demands deposits or recruiting',
        keyConsideration: 'Primary red flag warned against across MRS ADMIN',
      },
    ],
    faqs: [
      {
        q: 'Does MRS ADMIN guarantee specific monthly income?',
        a: 'No. Results depend on your skill quality, consistency, and real client demand. Every guide avoids fabricated earnings claims.',
      },
      {
        q: 'Why does the site display Alibaba and AliExpress banners?',
        a: 'Those are clearly labeled Admitad affiliate partner promotions. They help support free educational resources without charging readers.',
      },
    ],
    updatedAt: SITE_LAST_UPDATED_ISO,
  },
  {
    name: 'Student Earning',
    slug: 'student-earning',
    tagline: 'Zero-capital, study-safe online work paths designed around class schedules.',
    seoTitle: 'Student Earning Guides (Zero Cost) | MRS ADMIN',
    seoDescription:
      'Zero-upfront-cost earning paths and study-safe weekly planning for students building writing, spreadsheet, tutoring, and Blogger layout skills.',
    directAnswer:
      'Student Earning resources help college and university students pick realistic digital skills they can practice and offer part-time around exams with zero upfront fees. Focus areas include spreadsheet cleanup, proofreading, Canva/Figma thumbnails, Blogger starter setups, and peer tutoring.',
    whoItIsFor: [
      'Students seeking part-time digital experience without interfering with coursework',
      'Beginners with only a smartphone or an entry-level laptop and free tools',
      'Learners who want a study-safe weekly hour plan instead of unrealistic promises',
    ],
    howToChoose: [
      'Match your track to the equipment you already own (laptop, smartphone, or both) using the Student Skill Planner.',
      'Start with 1–2 small sample files or notes so prospective clients or peers can review real work.',
    ],
    comparisonRows: [
      {
        option: 'Proofreading & Study Notes',
        bestFor: 'Strong writers & note-takers',
        costOrRequirement: 'Google Docs (free) · Phone or PC',
        keyConsideration: 'Reinforces your own coursework while building editing accuracy',
      },
      {
        option: 'Spreadsheet & Data Cleanup',
        bestFor: 'Detail-oriented organizers',
        costOrRequirement: 'Google Sheets / Excel · Laptop preferred',
        keyConsideration: 'Practical skill needed by small shops and remote teams',
      },
      {
        option: 'Blogspot & Web Setup',
        bestFor: 'Tech-curious learners',
        costOrRequirement: 'Blogger (free) + XML/CSS practice',
        keyConsideration: 'High value for fixing broken ?m=1 mobile blog views',
      },
      {
        option: 'Online Peer Tutoring',
        bestFor: 'Strong Math/Science/English students',
        costOrRequirement: 'Google Meet / Zoom free tier',
        keyConsideration: 'Easy to schedule strictly around exam calendars',
      },
    ],
    faqs: [
      {
        q: 'Do students need to pay any fee to use M R S student guides?',
        a: 'No. Every student guide and the study-balance planner are 100% free and warn against pay-to-work fees.',
      },
      {
        q: 'Can I start with only a smartphone?',
        a: 'Yes. Writing, proofreading, basic thumbnails in Canva mobile, and scheduling peer tutoring can all start on a smartphone.',
      },
    ],
    updatedAt: SITE_LAST_UPDATED_ISO,
  },
  {
    name: 'Tech & Tricks',
    slug: 'tech-and-tricks',
    tagline: 'Blogger XML speed fixes, mobile ?m=1 responsiveness, and clean SEO hygiene.',
    seoTitle: 'Blogger SEO & Tech Tricks Guides | MRS ADMIN',
    seoDescription:
      'Technical guides on fixing Blogger mobile ?m=1 layouts, removing blocking scripts, improving page speed, and keeping simple websites clean.',
    directAnswer:
      'Tech & Tricks provides step-by-step web and troubleshooting fixes focused on making Blogger (?m=1) sites and lightweight portals fast, mobile-readable, and free of hanging preloaders or clutter.',
    whoItIsFor: [
      'Blogger / Blogspot owners whose sites hang on mobile preloaders or zoom improperly',
      'Beginners cleaning up heavy third-party scripts and conflicting ad slots',
      'Website managers checking viewport meta tags, typography, and semantic HTML',
    ],
    howToChoose: [
      'Read the Blogger SEO & Mobile Optimization guide for full XML explanation and viewport tags.',
      'Request custom template styling via Services if you want hands-on theme repair.',
    ],
    comparisonRows: [
      {
        option: 'Mobile CSS & Preloader Fix',
        bestFor: 'Themes stuck on loading spinners (?m=1)',
        costOrRequirement: 'Paste CSS snippet before </head>',
        keyConsideration: 'Resolves viewport scaling and hides broken legacy preloaders',
      },
      {
        option: 'Custom Blogger XML Theme',
        bestFor: 'Full clean redesign & dark mode support',
        costOrRequirement: 'Managed XML template setup',
        keyConsideration: 'Includes responsive layout, clean navigation, and metadata',
      },
    ],
    faqs: [
      {
        q: 'Why does my Blogger site look different with ?m=1 on mobile?',
        a: 'Blogger appends ?m=1 on mobile browsers and often exposes missing viewport tags, fixed-width containers, or blocked preloaders unless styled properly.',
      },
      {
        q: 'Will removing unused scripts break my posts?',
        a: 'Removing hanging preloader overlays and unused ad clutter leaves post text intact while improving load speed.',
      },
    ],
    updatedAt: SITE_LAST_UPDATED_ISO,
  },
  {
    name: 'Future Tech',
    slug: 'future-tech',
    tagline: 'Planned connectivity apps and practical AI-assisted resource navigation.',
    seoTitle: 'Planned Projects & Future Tech | MRS ADMIN',
    seoDescription:
      'Roadmap notes for upcoming M R S Multiverse tools, including the consent-focused Loved Ones Tracking App concept and AI-assisted navigation.',
    directAnswer:
      'Future Tech tracks planned software concepts in the M R S Multiverse roadmap, centered on the consent-based Loved Ones Tracking App concept and simpler AI-assisted resource discovery.',
    whoItIsFor: [
      'Families and visitors interested in consent-first safety connectivity updates',
      'Early testers wanting to register waitlist interest without obligations',
      'Readers following upcoming upgrades to the M R S resource portal',
    ],
    howToChoose: [
      'Read the Tracking App roadmap overview to inspect the project goals and privacy stance.',
      'Register interest on the Contact or Projects section if you want early testing updates.',
    ],
    comparisonRows: [
      {
        option: 'Loved Ones Tracking App',
        bestFor: 'Family & trusted-contact safety awareness',
        costOrRequirement: 'Planned project (early waitlist open)',
        keyConsideration: 'Built around explicit consent rather than intrusive ad clutter',
      },
      {
        option: 'AI-Assisted Resource Hub',
        bestFor: 'Faster guide discovery for learners',
        costOrRequirement: 'Planned portal upgrade',
        keyConsideration: 'Aims to surface matching guides and troubleshooting notes faster',
      },
    ],
    faqs: [
      {
        q: 'Is the Loved Ones Tracking App already released for download?',
        a: 'Not yet. It is currently listed as a Planned Project while gathering early interest.',
      },
    ],
    updatedAt: SITE_LAST_UPDATED_ISO,
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.slug, cat])
);

export const CATEGORY_BY_NAME: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.name, cat])
);

export const PROFESSIONAL_CAPABILITIES = [
  {
    id: 'it-support',
    icon: 'Monitor',
    title: 'IT Support & Technical Troubleshooting',
    badge: 'Core Specialty',
    summary: 'Hardware, software, OS diagnostics, and user support to keep systems running reliably.',
    tasks: [
      'Windows PC troubleshooting and basic system maintenance',
      'Android device support and app-related troubleshooting',
      'Browser, internet connectivity, Wi-Fi, and software issues',
      'Software installation, configuration, and step-by-step guidance',
      'Technical documentation and remote user desk support',
    ],
  },
  {
    id: 'virtual-assistance',
    icon: 'CheckSquare',
    title: 'Virtual Assistance & Administrative Support',
    badge: 'Operations',
    summary: 'Free up your time with structured data organization, communications, and task coordination.',
    tasks: [
      'Data entry, data organization, and document formatting',
      'Microsoft Word, Excel, PowerPoint, and office productivity tasks',
      'Email management, professional correspondence, and inbox triage',
      'Online research, information collection, and data verification',
      'Form filling, job application assistance, and document preparation',
    ],
  },
  {
    id: 'web-management',
    icon: 'Globe',
    title: 'Website Management & Digital Content',
    badge: 'Web & CMS',
    summary: 'Practical administration for Blogger, WordPress, and web portals to keep pages clean and responsive.',
    tasks: [
      'Website content updates and basic website administration',
      'Blog post publishing and responsive content formatting',
      'WordPress and Blogger content management',
      'SEO-friendly article writing and on-page content optimization',
      'Website testing, troubleshooting, and basic usability checks',
    ],
  },
  {
    id: 'technical-writing',
    icon: 'FileText',
    title: 'Technical Writing & Documentation',
    badge: 'Since 2018',
    summary: 'Translating technology, apps, and workflows into clear guides and knowledge bases.',
    tasks: [
      'Writing technology guides, tutorials, and how-to articles',
      'Creating step-by-step troubleshooting instructions',
      'Explaining websites, apps, and digital tools in simple language',
      'Preparing FAQs, user guides, and knowledge-base articles',
      'Rewriting, proofreading, and improving existing technical content',
    ],
  },
  {
    id: 'online-research',
    icon: 'Search',
    title: 'Online Research & Digital Problem-Solving',
    badge: 'Research',
    summary: 'Gathering reliable information, comparing digital tools, and organizing clear findings.',
    tasks: [
      'Finding and evaluating online resources and options',
      'Researching websites, apps, and technology solutions',
      'Comparing digital tools and identifying practical alternatives',
      'Organizing research findings into clear, useful reports',
      'Testing online services and documenting user experiences',
    ],
  },
  {
    id: 'ai-productivity',
    icon: 'Sparkles',
    title: 'AI Tools & Productivity Assistance',
    badge: 'Modern Stack',
    summary: 'Using practical AI tools and structured workflows to assist content, research, and daily tasks.',
    tasks: [
      'Using modern AI tools to support research, writing, and content development',
      'Improving repetitive workflows with practical digital tools',
      'Assisting with AI-generated content review and human editing',
      'Developing structured prompt systems for writing and research',
      'Exploring no-code and low-code solutions for business needs',
    ],
  },
  {
    id: 'social-media',
    icon: 'Share2',
    title: 'Social Media & Online Business Support',
    badge: 'Branding',
    summary: 'Supporting online channels with organized copy, schedules, and consistent messaging.',
    tasks: [
      'Preparing social media posts, captions, and content descriptions',
      'Managing content schedules and organizing publishing materials',
      'Creating promotional copy for websites, apps, and digital services',
      'Assisting with basic online brand and content management',
      'Supporting digital projects through coordination and documentation',
    ],
  },
];

export const SERVICES: Service[] = [
  {
    id: 'remote-support',
    title: 'Remote IT Support & Technical Troubleshooting',
    seoTitle: 'Remote IT Support & Troubleshooting | MRS ADMIN',
    tagline: 'Windows PC, Android, Software & Network Problem-Solving',
    description:
      'Solve everyday technical roadblocks remotely. From Windows and Android troubleshooting to software setup and clear step-by-step user documentation.',
    seoDescription:
      'Direct remote IT troubleshooting for Windows PCs, Android devices, browsers, Wi-Fi connectivity, and software setup handled by M R S.',
    directAnswer:
      'Remote IT Support helps individuals and small teams resolve Windows PC slowdowns, Android app issues, browser errors, and connectivity glitches without an on-site visit, paired with clear follow-up notes.',
    whoItIsFor: [
      'Remote workers or students dealing with sluggish Windows PCs or software errors',
      'Android and browser users needing clean troubleshooting and configuration steps',
      'Small offices looking for written troubleshooting documentation',
    ],
    highlights: [
      'Windows PC maintenance and troubleshooting',
      'Android device issues and app diagnostics',
      'Browser, Wi-Fi, and software configurations',
      'Clear step-by-step guides so issues are easier to manage',
    ],
    deliverables: ['Issue Resolution', 'Step-by-Step Guide', 'Follow-Up Notes'],
    pricingHint: 'Discussed directly per task scope via WhatsApp or Email',
    badge: 'Core Service',
    whatsappPreset: 'Hi M R S, I need Remote IT Support for my system. Can we discuss?',
    updatedIso: SITE_LAST_UPDATED_ISO,
    faqs: [
      {
        q: 'How is Remote IT Support scope agreed?',
        a: 'Share your device OS and symptom summary via WhatsApp, Email, or the inquiry form so scope and pricing can be agreed directly before work begins.',
      },
    ],
  },
  {
    id: 'virtual-assistant',
    title: 'Dedicated Virtual Assistance & Office Admin',
    seoTitle: 'Virtual Assistance & Office Admin | MRS ADMIN',
    tagline: 'Data entry, spreadsheets, email triage, and web research',
    description:
      'Offload routine administrative and data tasks. Organized spreadsheets, structured Word/PowerPoint documents, inbox organization, and reliable async communication.',
    seoDescription:
      'Asynchronous virtual assistance for data entry, Excel and Google Sheets organization, inbox management, and structured web research by M R S.',
    directAnswer:
      'Virtual Assistance & Office Admin offloads repetitive spreadsheets, Word/PowerPoint formatting, inbox triage, and verified online research on an asynchronous remote schedule.',
    whoItIsFor: [
      'Founders and managers needing accurate spreadsheet cleanup and formatting',
      'Busy professionals looking for structured inbox organization and correspondence',
      'Teams across international time zones requiring dependable async updates',
    ],
    highlights: [
      'Data entry, verification, and spreadsheet organization (Excel & Sheets)',
      'Email management, inbox organization, and correspondence',
      'Form filling, document preparation, and formatting',
      'Accurate, deadline-focused asynchronous execution',
    ],
    deliverables: ['Organized Sheets/Docs', 'Inbox Support', 'Clear Status Updates'],
    pricingHint: 'Agreed directly per task or ongoing schedule',
    badge: 'Operations',
    whatsappPreset: 'Hello M R S, I am interested in your Virtual Assistance & Admin Support services.',
    updatedIso: SITE_LAST_UPDATED_ISO,
    faqs: [
      {
        q: 'Can virtual assistance work asynchronously across different time zones?',
        a: 'Yes. M R S operates at UTC+6 and organizes deliverables around written milestones and agreed deadlines.',
      },
    ],
  },
  {
    id: 'cv-design',
    title: 'Advanced Professional CV & Resume Design',
    seoTitle: 'Professional CV & Resume Design | MRS ADMIN',
    tagline: 'Structured for readability, ATS compatibility, and clear career presentation',
    description:
      'Get a clean, well-structured curriculum vitae tailored to highlight your education, experience, strengths, and practical skills.',
    seoDescription:
      'ATS-friendly CV and resume formatting tailored directly to your career background, delivered as print-ready PDF and editable files via M R S.',
    directAnswer:
      'Advanced Professional CV & Resume Design turns scattered job history and academic details into a clean, ATS-readable layout delivered as both a print-ready PDF and editable file.',
    whoItIsFor: [
      'Students and fresh graduates preparing first-time professional resumes',
      'Remote job applicants needing clean section hierarchy and ATS readability',
      'Professionals updating older CVs into clear modern formatting',
    ],
    highlights: [
      'Clean, ATS-friendly layout designed for modern applications',
      'Clear typography and structured section hierarchy',
      'Deliverables tailored directly to your requirements via WhatsApp',
      'Direct one-on-one consultation with M R S',
    ],
    deliverables: ['Custom CV Design', 'Print-Ready PDF', 'Editable Document'],
    pricingHint: 'Affordable rates discussed directly via WhatsApp',
    badge: 'Featured',
    whatsappPreset: 'Hi M R S, I would like to order an Advanced Professional CV. Please share the details and requirements!',
    updatedIso: SITE_LAST_UPDATED_ISO,
    faqs: [
      {
        q: 'What file formats are included with CV Design?',
        a: 'You receive a clean print-ready PDF alongside an editable document so you can keep updating future roles.',
      },
    ],
  },
  {
    id: 'blogspot-templates',
    title: 'Blogspot Templates & Website Management',
    seoTitle: 'Blogspot Templates & Web Management | MRS ADMIN',
    tagline: 'Mobile-friendly Blogspot themes, customization, and content support',
    description:
      'Clean, responsive Blogspot templates and custom template styling tailored to your branding, plus ongoing Blogger and WordPress management.',
    seoDescription:
      'Responsive Blogspot XML templates, mobile ?m=1 layout fixes, custom branding styling, and ongoing Blogger or WordPress support by M R S.',
    directAnswer:
      'Blogspot Templates & Website Management provides responsive Blogger XML themes, fixes broken ?m=1 mobile views, and handles routine Blogger or WordPress publishing and usability checks.',
    whoItIsFor: [
      'Blogger users fixing mobile display issues, slow scripts, or preloader hangs',
      'Personal brands and small publishers launching a clean custom Blogspot layout',
      'WordPress or Blogger owners needing ongoing post formatting and SEO checks',
    ],
    highlights: [
      'Mobile-responsive layouts built to work cleanly on Blogger (?m=1)',
      'Custom Blogspot template styling tailored to your branding',
      'Routine article publishing, formatting, and usability checks',
      'Guided theme installation and layout troubleshooting',
    ],
    deliverables: ['Blogspot XML Theme', 'Customization Support', 'Content & SEO Checks'],
    pricingHint: 'Agreed directly via WhatsApp or Email',
    whatsappPreset: 'Hi M R S, I need assistance with Blogspot templates or website management.',
    updatedIso: SITE_LAST_UPDATED_ISO,
    faqs: [
      {
        q: 'Can you customize an existing Blogspot template without losing old posts?',
        a: 'Yes. Content stays stored in Blogger while XML layout rules, mobile CSS, and navigation are updated carefully.',
      },
    ],
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'post-1',
    slug: 'welcome-to-mrs-multiverse',
    title: 'Hello, I’m M R S — Welcome to My Portfolio & Earning Ecosystem',
    seoTitle: 'Welcome to MRS Multiverse Portfolio | MRS ADMIN',
    excerpt:
      'An online entrepreneur, web manager, and content creator focused on empowering individuals to achieve their personal and financial goals through accessible platforms.',
    seoDescription:
      'Overview of the MRS ADMIN portal by M R S: business guides, zero-capital student earning resources, planned safety tech, and direct web services.',
    directAnswer:
      'MRS ADMIN (M R S Multiverse) brings together practical online business guides, zero-upfront-cost student earning methods, technical tutorials, planned community tools, and direct remote services run by M R S (@mrxshahin).',
    category: 'Business Hub',
    categorySlug: 'business-hub',
    publishedAt: 'Owner Overview',
    publishedIso: '2026-11-20',
    updatedIso: SITE_LAST_UPDATED_ISO,
    readTime: '4 min read',
    featured: true,
    author: {
      name: 'M R S',
      role: 'Founder & Web Manager',
    },
    whoItIsFor:
      'New visitors, prospective remote clients, and learners exploring how MRS ADMIN organizes content and services.',
    tags: ['Entrepreneurship', 'Web Management', 'Multiverse', 'Services'],
    content: `
### Welcome to My Multiverse

I am an online entrepreneur, web manager, and content creator focused on helping individuals work toward their personal and financial goals. Through my websites and upcoming projects, my aim is to provide accessible, practical resources for every stage of your journey.

---

### About My Websites and Services

#### 1. Business Hub
A guide to starting, managing, and growing an online or small business. Whether you are just beginning or already managing projects, you will find straightforward strategies and practical tips.

#### 2. Money-Making Platform
Finding genuine online work or side gigs can be difficult without trustworthy direction. This pillar focuses on practical earning methods tailored for students, professionals, and individuals looking to build side income.

#### 3. Learning & Tricks Corner
Continuous learning supports long-term growth. This section covers practical digital tips, online skills, and technical workflows to help you work smarter.

---

### Mission & Future Vision

My primary objective is to keep resources simple, accessible, and user-friendly. As part of that roadmap, I am working toward AI-assisted tools for better navigation, personalized resource recommendations, and smoother user support.

---

### Supporting Students & Aspiring Earners

One of my core initiatives is sharing practical earning methods tailored for students — straightforward approaches that can be started alongside classes without requiring upfront capital.

---

### Projects in Planning & Services Available Now

- **Tracking App (Planned):** A project concept focused on helping families, friends, and loved ones stay connected and safe.
- **Custom Services Available Now:**
  1. **Advanced, Professional CV Design:** Tailored CVs arranged directly via WhatsApp.
  2. **Blogspot Templates:** Clean, responsive Blogspot templates available directly through WhatsApp.
  3. **Customized Blogspot Templates:** Personalized Blogspot layouts tailored to your branding and preferences.
`,
    faqs: [
      {
        q: 'What is the difference between MRS ADMIN and MRX Shahin Tech Portal?',
        a: 'MRS ADMIN serves as the unified portfolio, services, and resource hub, while mrxshahin.blogspot.com publishes sister tech tutorials and tool breakdowns.',
      },
    ],
  },
  {
    id: 'post-2',
    slug: 'student-earning-methods-zero-investment',
    title: 'Practical Online Earning Paths for Students (Zero Upfront Cost)',
    seoTitle: 'Student Earning Paths Without Upfront Cost | MRS',
    excerpt:
      'Realistic, skill-based ways for college and university students to build experience and earn around flexible study hours without paying upfront fees.',
    seoDescription:
      'Six realistic digital skill tracks for students—from spreadsheets and proofreading to Blogger setups—without paying joining fees or deposits.',
    directAnswer:
      'Students can build part-time digital experience without spending capital by focusing on six low-barrier skills: micro-freelance admin assistance, organized study notes, transcription and proofreading, Blogspot theme setup, thumbnail graphics, and online peer tutoring.',
    category: 'Student Earning',
    categorySlug: 'student-earning',
    publishedAt: 'Student Guide',
    publishedIso: '2026-11-21',
    updatedIso: SITE_LAST_UPDATED_ISO,
    readTime: '5 min read',
    featured: true,
    author: {
      name: 'M R S',
      role: 'Founder & Web Manager',
    },
    whoItIsFor:
      'High school, college, and university students balancing coursework who want to start learning practical skills with zero fees.',
    tags: ['Students', 'Zero Capital', 'Remote Skills', 'Digital Work'],
    content: `
### Earning Alongside Your Studies

Balancing coursework, exams, and living expenses is challenging. The digital economy offers genuine ways to build skills and earn using a laptop or smartphone and an internet connection — without paying to join.

---

#### 1. Virtual & Micro-Freelance Assistance for Small Businesses
Many small business owners lack time for everyday digital tasks such as formatting documents, updating product lists, or organizing spreadsheets in Google Sheets and Excel.
- **How to start:** Practice clean document and spreadsheet formatting, create two sample files, and offer part-time remote assistance to local or online businesses.

#### 2. Organized Study Notes & Academic Summaries
Well-structured summaries, formula sheets, and lecture outlines save fellow students hours of review time.
- **Key advantage:** Builds deep mastery of your own coursework while helping peers.

#### 3. Transcription, Proofreading & Editing
Podcast hosts, YouTube creators, and bloggers regularly need transcripts cleaned up and articles proofread for grammar and clarity.
- **Tools:** Start with a plain text editor or Google Docs and focus on careful manual checking.

#### 4. Blogspot & Simple Website Setup
Many beginners want a clean blog or portfolio page but struggle with installing themes, fixing mobile layouts, and configuring menus.
- **How to start:** Learn Blogger Theme XML basics and mobile responsiveness checks so you can offer clean starter setups.

#### 5. Social Media Graphics & Thumbnails
Creators and small shops frequently need clean post graphics and thumbnails made with free tools like Canva or Figma.

#### 6. Online Peer Tutoring
If you perform well in mathematics, science, English, or programming, tutoring school students online fits naturally around university schedules.

---

### Golden Rules for Student Earners
- **Protect your study hours:** Keep side work balanced so coursework never suffers.
- **Avoid pay-to-work schemes:** Never pay an "application fee" or "security deposit" to receive work.
- **Build compounding skills:** Choose work that strengthens your long-term career profile.
`,
    faqs: [
      {
        q: 'How many hours a week should a student commit?',
        a: 'Start lightly—around 4 to 12 hours per week—and scale back during exam weeks so classes stay the top priority.',
      },
    ],
  },
  {
    id: 'post-3',
    slug: 'blogger-seo-mobile-optimization-mastery',
    title: 'Blogger SEO & Mobile Optimization: Making Blogspot Fast and Clean',
    seoTitle: 'Blogger SEO & Mobile ?m=1 Speed Guide | MRS ADMIN',
    excerpt:
      'Practical steps to remove heavy scripts, fix broken mobile ?m=1 layouts, and configure clean meta tags on Blogger.',
    seoDescription:
      'Step-by-step fixes for slow Blogger templates: remove hanging preloaders, verify mobile viewport tags, and keep article typography fast.',
    directAnswer:
      'Most slow or broken Blogspot (?m=1) pages are caused by hanging preloader overlays, missing viewport meta tags, and bloated third-party widgets. Disabling broken preloaders via CSS, adding the standard viewport meta tag, and prioritizing lightweight HTML restores mobile readability.',
    category: 'Tech & Tricks',
    categorySlug: 'tech-and-tricks',
    publishedAt: 'Technical Guide',
    publishedIso: '2026-11-22',
    updatedIso: SITE_LAST_UPDATED_ISO,
    readTime: '5 min read',
    featured: false,
    author: {
      name: 'M R S',
      role: 'Web Manager',
    },
    whoItIsFor:
      'Blogspot publishers troubleshooting mobile zooming issues, slow page load speeds, or stuck loading animations.',
    tags: ['Blogger', 'SEO', 'Web Performance', 'Mobile Friendly'],
    content: `
### Why Older Blogspot Sites Struggle on Mobile

Many older Blogger templates look acceptable on desktop monitors but break down on phones via the \`?m=1\` mobile view due to blocking CSS, outdated scripts, or hanging preloader animations.

---

#### 1. Remove Hanging Preloaders and Heavy Scripts
Outdated themes often include preloader overlays and legacy JavaScript bundles that delay page rendering.
- Hide broken preloaders cleanly via CSS
- Remove unused third-party widgets and ad clutter
- Load only essential scripts with \`defer\` or \`async\` where appropriate

#### 2. Verify the Mobile Viewport Meta Tag
Ensure your Blogger XML head contains a proper viewport declaration:
\`\`\`html
<meta content='width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=5' name='viewport'/>
\`\`\`
Without this tag, mobile browsers render zoomed-out desktop widths and cause horizontal scrolling.

#### 3. Keep Layouts Clean and Typography Readable
Prioritize clear font sizing, sufficient line height, clean contrast, and lightweight CSS so articles load fast on mobile connections.

---

### Need Help With Your Blogspot Template?
Reach out via WhatsApp or the inquiry form if you need a clean Blogspot template or custom mobile-friendly styling.
`,
    faqs: [
      {
        q: 'Where do I paste the Blogger mobile viewport meta tag?',
        a: 'Inside Blogger Dashboard -> Theme -> Edit HTML, right before the closing </head> tag.',
      },
    ],
  },
  {
    id: 'post-4',
    slug: 'business-hub-small-steps-to-scalable-ventures',
    title: 'Starting Small: Turning Practical Digital Skills into Reliable Services',
    seoTitle: 'Turning Digital Skills Into Services | MRS ADMIN',
    excerpt:
      'Operational habits and clear communication principles for moving from one-off tasks to dependable remote client work.',
    seoDescription:
      'Operational habits for remote solo workers: focus on one clear problem, keep client communication direct, and document every deliverable.',
    directAnswer:
      'Reliable remote work starts by solving one specific everyday problem well, confirming scope and deadlines clearly via direct messaging, and delivering documented files that make repeat work effortless for clients.',
    category: 'Business Hub',
    categorySlug: 'business-hub',
    publishedAt: 'Business Guide',
    publishedIso: '2026-11-23',
    updatedIso: SITE_LAST_UPDATED_ISO,
    readTime: '5 min read',
    featured: false,
    author: {
      name: 'M R S',
      role: 'Remote Operations Specialist',
    },
    whoItIsFor:
      'Independent freelancers, remote assistants, and beginners turning everyday tech or admin know-how into dependable services.',
    tags: ['Business', 'Operations', 'Remote Work', 'Communication'],
    content: `
### The Power of Small Steps

As our guiding motto states: *"If you want to build something big, you have to start with a small step."*

Waiting for a perfect big idea often delays real progress. Sustainable online work comes from solving clear, everyday problems reliably.

---

#### Step 1: Solve One Clear Problem Well
Focus on specific tasks people genuinely need help with — such as fixing a slow PC, formatting an ATS-friendly CV, organizing messy spreadsheets, or repairing a broken blog layout.

#### Step 2: Keep Communication Direct and Clear
Direct channels like email, WhatsApp, and scheduled calls reduce confusion. Confirm expectations, deliverables, and timelines clearly before starting work.

#### Step 3: Document What You Deliver
Providing organized files and step-by-step instructions makes it easy for clients to trust your work and return when new tasks come up.
`,
  },
  {
    id: 'post-5',
    slug: 'family-tracking-safety-tech-connectivity',
    title: 'Upcoming Project Vision: Keeping Loved Ones Safe and Connected',
    seoTitle: 'Loved Ones Tracking App Concept | MRS ADMIN',
    excerpt:
      'Overview of our planned tracking app concept aimed at helping families and friends stay connected with peace of mind.',
    seoDescription:
      'Early roadmap vision for the planned M R S family safety connectivity app built around consent, simple daily use, and privacy respect.',
    directAnswer:
      'The Loved Ones Tracking App is a planned M R S Multiverse project focused on helping families and trusted friends stay connected for safety with explicit consent and a simple ad-free interface.',
    category: 'Future Tech',
    categorySlug: 'future-tech',
    publishedAt: 'Project Roadmap',
    publishedIso: '2026-11-24',
    updatedIso: SITE_LAST_UPDATED_ISO,
    readTime: '3 min read',
    featured: false,
    author: {
      name: 'M R S',
      role: 'Project Founder',
    },
    whoItIsFor:
      'Families and visitors curious about upcoming M R S Multiverse projects and early testing interest.',
    tags: ['Tracking App', 'Safety', 'Future Projects'],
    content: `
### Staying Connected With the People Who Matter

As part of the M R S Multiverse roadmap, one of the key projects in planning is a dedicated **Tracking App** designed to help families, friends, and important contacts stay connected and safe.

---

### Core Goal of the Project
- **Peace of Mind for Families:** Make it simple for trusted family members and loved ones to stay aware of each other’s safety.
- **User-Friendly Design:** Keep setup and daily use straightforward so non-technical users can use it comfortably.
- **Privacy Respect:** Build location connectivity around consent and trust rather than intrusive advertising.

Anyone interested in following progress or joining early testing once ready can register interest through the waitlist form on this site.
`,
  },
  {
    id: 'post-6',
    slug: 'passive-income-and-smart-money-habits',
    title: 'Digital Income Realities: Separating Genuine Skills from Online Traps',
    seoTitle: 'Genuine Digital Skills vs Online Traps | MRS ADMIN',
    excerpt:
      'How to spot misleading online income promises and focus on real digital assets, freelancing, and practical web skills.',
    seoDescription:
      'Learn how to evaluate online work offers, avoid upfront-fee schemes, and focus on durable skills like web management, writing, and IT support.',
    directAnswer:
      'Legitimate online income requires solving real problems through reusable digital assets, client services, or helpful writing. Any offer asking for an upfront deposit, promising guaranteed daily returns with zero effort, or relying solely on recruitment should be treated as a red flag.',
    category: 'Money-Making',
    categorySlug: 'money-making',
    publishedAt: 'Resource Guide',
    publishedIso: '2026-11-25',
    updatedIso: SITE_LAST_UPDATED_ISO,
    readTime: '4 min read',
    featured: false,
    author: {
      name: 'M R S',
      role: 'Content Creator',
    },
    whoItIsFor:
      'Students, job seekers, and online beginners who want a clear checklist for avoiding online work scams.',
    tags: ['Digital Skills', 'Scam Prevention', 'Online Work'],
    content: `
### Real Value Comes Before Income

No legitimate online income stream works magically overnight. Whether you build web templates, write helpful guides, or provide remote administrative support, real results come from solving real problems consistently.

---

#### Practical Focus Areas
1. **Reusable Digital Work:** Templates, documentation, and organized digital resources.
2. **Client Services:** IT troubleshooting, virtual assistance, CV formatting, and CMS management.
3. **Helpful Web Content:** Clear, honest tutorials and tool guides written for real readers.

#### Red Flags to Avoid
- Requests for upfront "joining fees" or deposits to unlock tasks.
- Promises of guaranteed daily returns with zero skill or effort.
- Systems where earnings depend solely on recruiting other people.
`,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'tracking-app',
    title: 'Loved Ones Tracking App',
    subtitle: 'Planned safety & location connectivity tool for families and friends',
    description:
      'A planned application focused on helping families, friends, and trusted contacts stay connected and safe with straightforward location awareness.',
    status: 'Planned Project',
    statusColor: 'amber',
    keyFeatures: [
      'Designed around family & close-contact safety connectivity',
      'Simple, accessible interface for everyday users',
      'Consent-based sharing without ad clutter',
    ],
    ctaText: 'Register Interest / Waitlist',
    isWaitlist: true,
  },
  {
    id: 'ai-portal',
    title: 'AI-Assisted Website & Resource Hub',
    subtitle: 'Planned smart navigation and personalized resource tools',
    description:
      'An upcoming upgrade aimed at making resource discovery, content navigation, and user guidance faster and more intuitive.',
    status: 'Planned Upgrade',
    statusColor: 'emerald',
    keyFeatures: [
      'Streamlined navigation to relevant guides and services',
      'Faster resource discovery for students and entrepreneurs',
      'Practical workflow & content tools',
    ],
    ctaText: 'Register Interest',
    isWaitlist: true,
  },
  {
    id: 'charity-foundation',
    title: 'M R S Charity Foundation',
    subtitle: '“Poverty Ends With Us” — Humanity United Against Poverty',
    description:
      'Our dedicated non-profit initiative focused on supporting underprivileged individuals and helping students continue their education.',
    status: 'Live Foundation',
    statusColor: 'blue',
    keyFeatures: [
      'Guided by the mission: Humanity United Against Poverty',
      'Focused on supporting underprivileged families and students',
      'Official updates published on mrscharityfoundation.blogspot.com',
    ],
    externalUrl: 'https://mrscharityfoundation.blogspot.com/',
    ctaText: 'Visit Charity Website',
    isWaitlist: false,
  },
  {
    id: 'mrx-portal',
    title: 'MRX Shahin Tech Portal',
    subtitle: 'Free earning methods, website reviews & technical guides',
    description:
      'A sister portal dedicated to practical tech tutorials, website reviews, student earning ideas, and motivational writing.',
    status: 'Live Portal',
    statusColor: 'indigo',
    keyFeatures: [
      'Practical online earning and skill guides',
      'Honest website and tool breakdowns',
      'Technology tips and motivational notes',
    ],
    externalUrl: 'https://mrxshahin.blogspot.com/',
    ctaText: 'Visit MRX Shahin Portal',
    isWaitlist: false,
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'What does M R S (mrxshahin) specialize in?',
    a: 'M R S provides Remote IT Support, Virtual Assistance, Administrative Support, Website Content Management (Blogger & WordPress), Professional CV Design, and Technical Writing.',
  },
  {
    q: 'What are your credentials and background?',
    a: 'Certified with a 360-Hour Computer Systems Course, writing technical guides and managing web projects since 2018 across asynchronous remote workflows.',
  },
  {
    q: 'How can I schedule a consultation or hire you?',
    a: 'You can book directly via Calendly (calendly.com/mrxshahin), message on WhatsApp (+880 9611-056361), or email mr216873@gmail.com.',
  },
  {
    q: 'Are your student earning guides free to access?',
    a: 'Yes, 100%. All student guides focus on zero-upfront-cost methods and strictly warn against pay-to-work schemes.',
  },
];

export const GUIDE_TEMPLATE_DATA = {
  seoTitle: 'Reusable Guide Page Template | MRS ADMIN',
  seoDescription:
    'Structured guide page template with direct summary, step-by-step comparison slots, author metadata, and placeholders for first-hand notes.',
  title: '[GUIDE TITLE: Clear, Descriptive Topic Name]',
  directAnswer:
    '[DIRECT ANSWER: Write 2–3 direct sentences answering the reader’s main question right at the top so people and search tools get the key takeaway immediately.]',
  authorName: PROFILE_DATA.displayName,
  authorRole: PROFILE_DATA.role,
  publishedIso: '[YYYY-MM-DD]',
  updatedIso: SITE_LAST_UPDATED_ISO,
  photoPlaceholder:
    '[ADD YOUR OWN PHOTO OR SCREENSHOT: Include descriptive alt text, explicit width/height attributes, and a real caption showing what you tested or observed.]',
  steps: [
    '[STEP 1: Describe the first concrete action, tool, or verification step you actually use.]',
    '[STEP 2: Explain the key configuration, check, or mistake to watch out for.]',
    '[STEP 3: Show how to verify the finished result before shipping or publishing.]',
  ],
  comparisonRows: [
    {
      option: '[Option A]',
      bestFor: '[Ideal reader or use case]',
      costOrRequirement: '[Real requirement or tool]',
      keyConsideration: '[Honest trade-off from direct experience]',
    },
    {
      option: '[Option B]',
      bestFor: '[Alternative reader or use case]',
      costOrRequirement: '[Real requirement or tool]',
      keyConsideration: '[Honest trade-off from direct experience]',
    },
  ],
  experiencePlaceholder:
    '[ADD YOUR OWN EXPERIENCE HERE: Replace this placeholder with real observations, screenshots, or lessons learned from handling this topic yourself.]',
};
