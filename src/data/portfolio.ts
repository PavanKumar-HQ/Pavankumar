import type { Experiment, Initiative, TimelineEntry } from '../types'

export const PROFILE = {
  name: 'Pavan Kumar S.',
  shortName: 'pavan.',
  status: 'MCA at PES University · building at Brandex · teaching in schools',
  location: 'Bengaluru, India',
  email: 'pavankumar@brandex.co.in',
  orcid: '0009-0006-7886-6388',
  orcidUrl: 'https://orcid.org/0009-0006-7886-6388',
  headline: 'Building thoughtful software & learning spaces from Bengaluru.',
  intro:
    "I'm Pavan Kumar S. — CEO at Brandex, founder of Geniusphere, and active in Zerodha Varsity Tribe. Building systems, volunteering in classrooms, and keeping every photo and story here.",
  aboutParagraphs: [
    "I'm pursuing my MCA at PES University in Bengaluru while leading Brandex — turning messy operational problems into dependable software, document workflows, and campus technology programs.",
    "Outside client builds, I run Geniusphere and volunteer with Code Club to bring practical AI literacy, unplugged computing, and soft skills into local classrooms.",
    "With Zerodha Varsity Tribe, I step into school classrooms (including government schools) to make pocket money, compounding, and UPI safety click early for students.",
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com', note: 'Work & updates' },
    { label: 'GitHub', href: 'https://github.com', note: 'Code & tools' },
    { label: 'Instagram', href: 'https://www.instagram.com', note: 'Reels & snaps' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0006-7886-6388', note: 'Scholarly record' },
  ],
  openTo: 'School workshops, community talks & product builds.',
}

export const EDUCATION = [
  {
    period: '2025 — Present',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'PES University',
    location: 'Bengaluru, India',
    color: '#7C3AED',
    focus: 'Software systems, algorithms, AI workflows, and applied research alongside active product building.',
  },
  {
    period: 'Undergraduate',
    degree: "Bachelor's Degree in Computer Science / Applications",
    institution: 'Update Institution Name in portfolio.ts',
    location: 'Bengaluru, India',
    color: '#00A878',
    focus: 'Core programming foundations, web engineering, student developer communities, and early workshops.',
  },
]

export const CERTIFICATES = [
  { code: 'CERT—01', title: 'Google for Education', issuer: 'Google' },
  { code: 'CERT—02', title: 'AI for K-12 Educators', issuer: 'Google' },
  { code: 'CERT—03', title: 'Gemini in the Classroom', issuer: 'Google' },
  { code: 'CERT—04', title: 'Educator Milestone', issuer: 'Google' },
]

export const VOLUNTEERING = [
  {
    index: '01',
    org: 'Zerodha Varsity Tribe',
    role: 'Student Educator & Volunteer',
    color: '#00A878',
    where: 'Schools & Government Classrooms',
    description:
      'Running interactive sessions on pocket-money budgeting, compounding, everyday economics, and UPI safety so young students build financial clarity early.',
  },
  {
    index: '02',
    org: 'Code Club & School Outreach',
    role: 'Mentor & Workshop Facilitator',
    color: '#7C3AED',
    where: "Vignan Public High School, St. Mary's School & more",
    description:
      'Teaching unplugged computing, algorithmic thinking, and practical AI literacy through physical group activities — even in classrooms without individual laptops.',
  },
  {
    index: '03',
    org: 'Geniusphere Community',
    role: 'Founder & Lead Trainer',
    color: '#FF5A5F',
    where: 'Bengaluru · Student Workshops',
    description:
      'Guiding students across coding basics, AI tools, communication, soft skills, and early startup ideation through hands-on mentored labs.',
  },
  {
    index: '04',
    org: 'Hackathons & Builder Sprints',
    role: 'Builder & Participant',
    color: '#111315',
    where: 'BCU Innovex (22h) · JSS Navotthana (24h)',
    description:
      'Shipping working prototypes under tight clocks, mentoring peers, and turning classroom theory into real deployed demos.',
  },
]

export const INITIATIVES: Record<'brandex' | 'geniusphere' | 'tribe', Initiative> = {
  brandex: {
    id: 'brandex',
    badge: 'CEO · THINGS I BUILD',
    name: 'Brandex',
    role: 'Chief Executive Officer',
    summary:
      'Client work, software products, workflow automation, and the engineering decisions behind document-to-itinerary engines, Travel CRM workflows, and campus programs.',
    cardBg: '#FFD1B3',
    pillBg: '#E85A33',
    pillText: '#FFFDF7',
    location: 'Bengaluru, India',
    details: [
      'Custom software delivery & document workflow automation',
      'University partnerships, AI & full-stack technical workshops',
      'Campus Ambassador community across colleges',
    ],
    focus: [
      {
        title: 'Document & CRM Systems',
        text: 'Structured parsing, validation, and Travel CRM workflows built for day-to-day reliability over gimmicks.',
      },
      {
        title: 'Brandex Education',
        text: 'Hands-on college bootcamps covering AI, cybersecurity, full-stack web engineering, and cloud.',
      },
      {
        title: 'Builder Community',
        text: 'Connecting student tech leads and campus ambassadors with real shipping experience.',
      },
    ],
    externalUrl: 'https://www.brandex.co.in',
    externalLabel: 'brandex.co.in',
  },
  geniusphere: {
    id: 'geniusphere',
    badge: 'FOUNDER · THINGS I STARTED',
    name: 'Geniusphere',
    role: 'Founder',
    summary:
      'Why I started it, how school sessions run, and what students actually take away from practical AI literacy, unplugged computing, coding, and startup thinking.',
    cardBg: '#BCE8C8',
    pillBg: '#1A1C19',
    pillText: '#FFFDF7',
    location: 'Bengaluru Schools & Colleges',
    details: [
      "Hands-on sessions at Vignan Public High School, St. Mary's School & beyond",
      'Covers AI tools, coding basics, communication & startup thinking',
      'Designed to work even in classrooms without individual laptops',
    ],
    focus: [
      {
        title: 'AI & Digital Fluency',
        text: 'Helping students actually understand and use modern AI workflows instead of memorizing slides.',
      },
      {
        title: 'Unplugged Computing',
        text: 'Physical, collaborative logic games that keep every student engaged — device or no device.',
      },
      {
        title: 'Future Readiness',
        text: 'Soft skills, problem-solving, aptitude, personal branding, and early startup ideation.',
      },
    ],
  },
  tribe: {
    id: 'tribe',
    badge: 'MEMBER · THINGS I CONTRIBUTE TO',
    name: 'Zerodha Varsity Tribe',
    role: 'Community Member',
    summary:
      'Financial literacy, community involvement, and real classroom sessions teaching pocket money, compounding, budgeting, and UPI safety.',
    cardBg: '#FFE78A',
    pillBg: '#FFD43B',
    pillText: '#1A1C19',
    location: 'India · School Outreach',
    details: [
      'Zerodha & QShala student financial literacy initiative',
      'Interactive classroom sessions including government schools',
      'Everyday economics, budgeting games, and UPI safety',
    ],
    focus: [
      {
        title: 'Pocket-Money Clarity',
        text: 'Turning budgeting and saving into practical games students remember long after class.',
      },
      {
        title: 'Compounding & Markets',
        text: 'Breaking down how money grows without intimidating jargon or hype.',
      },
      {
        title: 'UPI & Digital Safety',
        text: 'Real-world scam awareness and safe payment habits for young smartphone users.',
      },
    ],
  },
}

export const EXPERIMENTS: Experiment[] = [
  {
    tag: 'macOS Utility · Squirrel',
    tagColor: '#FF5A5F',
    title: 'Squirrel',
    description:
      'A lightweight macOS utility built to cut context-switching friction — focused on native speed, clean keyboard flows, and tiny background footprint.',
  },
  {
    tag: 'Workflow Engine · Brandex',
    tagColor: '#7C3AED',
    title: 'Document-to-Itinerary',
    description:
      'Structured parsing over messy travel documents. Taught me that deterministic validation beats clever one-shot prompts when real operations rely on it.',
  },
  {
    tag: 'Classroom · Unplugged CS',
    tagColor: '#00A878',
    title: 'Teaching Without Laptops',
    description:
      'Ran logic and AI literacy exercises in classrooms without individual devices — physical, group-based activities kept everyone in the room engaged.',
  },
]

export const TIMELINE: TimelineEntry[] = [
  {
    year: '2023',
    title: 'Started Building & Teaching',
    subtitle: 'Bengaluru',
    note: 'Turned technical curiosity into real web builds, Code Club outreach, and student mentoring.',
    bg: '#FFD43B',
  },
  {
    year: '2024',
    title: 'Founded Geniusphere',
    subtitle: 'School & College Sessions',
    note: 'Built a practical curriculum around AI literacy, coding basics, communication, and startup thinking.',
    bg: '#BCE8C8',
  },
  {
    year: '2025',
    title: 'Leading Brandex & Hackathons',
    subtitle: 'CEO @ Brandex',
    note: 'Scaling workflow software, university partnerships, plus 22h/24h sprints like BCU Innovex & JSS Navotthana.',
    bg: '#FFD1B3',
  },
  {
    year: 'Now',
    title: 'MCA + Varsity Tribe + Media',
    subtitle: 'PES University · Bengaluru',
    note: 'Finishing MCA, running financial literacy classrooms, and collecting every photo, video, and lesson here.',
    bg: '#BEE3FA',
  },
]
