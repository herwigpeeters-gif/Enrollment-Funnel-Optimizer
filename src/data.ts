import { CTA, VisitorPersona, FunnelMetrics } from "./types";

export const AMS_PROGRAM_INFO = {
  title: "Master in Management",
  school: "Antwerp Management School (AMS)",
  tagline: "Unleash your potential and fast-track your global management career.",
  location: "Antwerp, Belgium",
  duration: "10 months (full-time, taught in English)",
  tuition: 16900,
  ranking: "Top worldwide: Ranked in FT Master in Management Rankings (#1 in Belgium, top 50 globally).",
  startDate: "September",
  requirements: "Recent graduates (max. 3 years of work experience) with a Master's degree (or 4-year Bachelor's with exceptional profiles). No specific academic background required.",
  description: `Antwerp Management School's Master in Management (MIM) is a premier 10-month, full-time English-taught program designed for recent graduates to transition from non-business degrees into global management leaders. 

Key program highlights include:
- Global Leadership Track: A comprehensive personal development journey focusing on self-awareness, global citizenship, and collaborative leadership.
- In-Company Master Project: A hands-on, real-world consultancy project where students solve actual business problems for real corporate clients over several months.
- Digital Transformation & Sustainability Focus: Immersive modules preparing students for the future of business by integrating sustainable practices and digital strategies.
- Career Development & Outcomes: Robust support with networking events, interview training, and an elite global alumni network leading to a 94% employment rate within 3 months of graduation.`
};

export const INITIAL_CTAS: CTA[] = [
  {
    id: "cta-apply",
    label: "Apply Now",
    originalLabel: "Apply Now",
    proposedLabel: "Start Your Journey - Apply for Sept Intake",
    stage: "decision",
    description: "Submit a full formal application form, including academic records, motivation letter, and fee payment.",
    frictionLevel: "high",
    priorityBefore: "equal",
    priorityAfter: "primary",
    targetUserPersona: "Hot Lead: Decision-makers fully convinced and ready to commit.",
    conversionMultiplier: 1.0
  },
  {
    id: "cta-brochure",
    label: "Download Brochure",
    originalLabel: "Download Brochure",
    proposedLabel: "Get Curriculum & Career Guide",
    stage: "awareness",
    description: "Request a PDF overview containing the full syllabus, faculty CVs, and career statistics.",
    frictionLevel: "low",
    priorityBefore: "equal",
    priorityAfter: "secondary",
    targetUserPersona: "Cold/Warm Lead: Information gatherers exploring multiple schools.",
    conversionMultiplier: 2.8
  },
  {
    id: "cta-session",
    label: "Register for Info Session",
    originalLabel: "Register for Info Session",
    proposedLabel: "Join Our Next Live Q&A",
    stage: "consideration",
    description: "Sign up for an online webinar or physical open doors day to meet professors and alumni.",
    frictionLevel: "medium",
    priorityBefore: "equal",
    priorityAfter: "secondary",
    targetUserPersona: "Warm Lead: High-potential leads needing reassurance and peer verification.",
    conversionMultiplier: 1.5
  },
  {
    id: "cta-tour",
    label: "Book a Tour",
    originalLabel: "Book a Tour",
    proposedLabel: "Visit the Campus",
    stage: "consideration",
    description: "Schedule a physical walk of the state-of-the-art campus in the historic center of Antwerp.",
    frictionLevel: "medium",
    priorityBefore: "equal",
    priorityAfter: "hidden",
    targetUserPersona: "Warm Lead (Local): Highly specific subset of candidates residing nearby.",
    conversionMultiplier: 0.4
  },
  {
    id: "cta-contact",
    label: "Contact Us",
    originalLabel: "Contact Us",
    proposedLabel: "Speak with an Enrollment Advisor",
    stage: "relationship",
    description: "Open a generic contact form or email directory for miscellaneous enquiries.",
    frictionLevel: "medium",
    priorityBefore: "equal",
    priorityAfter: "contextual",
    targetUserPersona: "All Stages: Undecided candidates with highly specific questions (e.g., visa, scholarships).",
    conversionMultiplier: 1.1
  }
];

export const VISITOR_PERSONAS: VisitorPersona[] = [
  {
    id: "persona-lucas",
    name: "Lucas van Dam",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Engineering Graduate",
    stage: "awareness",
    awarenessLevel: "Exploratory (Cold)",
    motivation: "Wants to combine technical engineering skills with solid management principles to enter a management consulting firm.",
    primaryNeed: "Needs to understand if a business school accepts non-business degrees and what the curriculum looks like.",
    preferredContact: "Brochure PDF / Self-guided reading."
  },
  {
    id: "persona-sofia",
    name: "Sofia Petrova",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
    role: "International Applicant",
    stage: "consideration",
    awarenessLevel: "Active Research (Warm)",
    motivation: "Highly interested in the 'Global Leadership Track' and the 94% employability score in Antwerp/Brussels.",
    primaryNeed: "Has questions about European visa sponsorship, student housing, and wants to speak with current students.",
    preferredContact: "Admissions webinar / Student Q&A."
  },
  {
    id: "persona-marc",
    name: "Marc Janssens",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Ready-to-Apply Nominee",
    stage: "decision",
    awarenessLevel: "Decision Mode (Hot)",
    motivation: "Fully funded by parents, has a GMAT/GRE alternative ready, and has chosen AMS as his first choice.",
    primaryNeed: "Needs a frictionless, quick path to the formal application portal with transparent deadline details.",
    preferredContact: "Direct application wizard."
  }
];

export const DEFAULT_FUNNEL_METRICS: FunnelMetrics = {
  traffic: 24000,         // annual unique visitors
  currentConvRate: 1.1,    // 1.1% of traffic complete ANY of the CTA forms
  proposedConvRate: 2.3,   // 2.3% of traffic under optimized prioritizations
  tuitionFee: 16900,      // €16,900
  enrollmentGoal: 45      // target cohort class size
};

export const DEFAULT_PREAUDITED_RESPONSE = {
  cognitiveLoadScoreBefore: 88,
  cognitiveLoadScoreAfter: 22,
  bounceRateEstimateBefore: 68,
  bounceRateEstimateAfter: 31,
  keyFrictionAnalysis: [
    "Paradox of Choice: Displaying 5 identical visual priority buttons concurrently (Apply, Brochure, Info Session, Book Tour, Contact) splits prospective attention, causing analytical paralysis.",
    "Mismatched Funnel Intent: Asking a cold first-time organic visitor to 'Apply Now' or 'Book a Tour' is a high-commitment ask, while hiding the natural 'Information' next step makes browsing frustrating.",
    "Visual Overwhelm: All buttons feature identical sizing, borders, or colors, meaning the absolute key enrollment CTA (Apply) lacks necessary visual authority and gets buried in the noise."
  ],
  prioritizedStrategy: {
    primary: {
      label: "Apply Now",
      actionCopy: "Secure Your Intake - Start Your Application",
      targetAudience: "High-Intent Hot Leads (decision-makers ready to enroll)",
      justification: "Should remain the focal hero CTA for visitors who have already attended info sessions, verified funding, or are returning to complete their decision. It commands the highest visual weight."
    },
    secondary: {
      label: "Download Brochure",
      actionCopy: "Get Complete Curriculum & Career Guide",
      targetAudience: "Information-Gatherers & Researchers (early-mid consideration)",
      justification: "The highest volume capture point. Capturing email details early allows the recruitment team to build relationships, nurture prospects, and invite them to events rather than forcing a premature application."
    },
    contextualFloating: {
      label: "Ask a Question",
      actionCopy: "Chat with an Enrollment Advisor",
      targetAudience: "Undecided or Relationship-Driven Leads (requires reassurance)",
      justification: "Replaces 'Contact Us' and 'Book a Tour' with a low-friction, supportive human chat. Reduces form-filling anxiety and directly handles specific queries (visa, scholarships, schedule)."
    }
  },
  copywritingMakeovers: [
    {
      original: "Download Brochure",
      makeover: "Get Curriculum & Career Outcomes Guide",
      why: "Vague labels focus on the school's paper artifact; makeover emphasizes the immediate reader-centric value they actually care about."
    },
    {
      original: "Apply Now",
      makeover: "Start Your Journey - Apply for Sept Intake",
      why: "Adds a sense of temporal urgency and reframes 'submitting a complex university form' into the beginning of an exciting professional milestone."
    },
    {
      original: "Contact Us",
      makeover: "Let's Talk - Speak with an Admissions Advisor",
      why: "Replaces a cold corporate administrative department header with a warm, welcoming personal invitation."
    }
  ],
  persuasiveValuePointers: [
    "Fewer choices directly translate to a cleaner cognitive path, lowering landing page bounce rates by an estimated 50-60%.",
    "By channeling early-stage interest into 'Brochure Downloads', the school can expand the top of the prospective student funnel by over 2.5x.",
    "A clear, prioritized CTA hierarchy increases returning user application velocity, moving applicants from consideration to submission faster."
  ]
};
