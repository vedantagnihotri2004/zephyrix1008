/* ─────────────────────────────────────────────
   ZEPHYRIX — COMMUNITY DATA STORE
───────────────────────────────────────────── */

export const COMMUNITY_SCORE_METRICS = [
  { id: 'code', label: 'Code Contributions', weight: '35%', desc: 'Merged PRs, bug fixes, features' },
  { id: 'docs', label: 'Documentation & Guides', weight: '20%', desc: 'API docs, tutorials, architectural notes' },
  { id: 'design', label: 'Design & Systems', weight: '15%', desc: 'Figma components, UI polish, accessibility' },
  { id: 'testing', label: 'Testing & Verification', weight: '10%', desc: 'Unit tests, automated benchmarks, edge case reports' },
  { id: 'research', label: 'Technical Research', weight: '10%', desc: 'Exploratory benchmarks, RFC write-ups' },
  { id: 'participation', label: 'Community Leadership', weight: '10%', desc: 'Code reviews, issue triage, mentoring' },
];

export const RECOGNITION_CARDS = [
  {
    id: 'badge-project-contributor',
    title: 'PROJECT CONTRIBUTOR',
    category: 'Engineering',
    level: 'Verified',
    desc: 'Awarded to community members who have authored merged code contributions in official Zephyrix projects.',
    icon: '◈',
    color: '#3D6B5E',
  },
  {
    id: 'badge-open-source',
    title: 'OPEN SOURCE MAINTAINER',
    category: 'Ecosystem',
    level: 'Core',
    desc: 'Recognizes sustained maintenance, release orchestration, and triage across open-source repositories.',
    icon: '◇',
    color: '#5B6B8A',
  },
  {
    id: 'badge-community-builder',
    title: 'COMMUNITY BUILDER',
    category: 'Culture',
    level: 'Foundational',
    desc: 'Given to builders who onboard new contributors, organize technical discussions, and assist peers.',
    icon: '◎',
    color: '#B57C38',
  },
  {
    id: 'badge-tech-lead',
    title: 'TECHNICAL LEAD',
    category: 'Architecture',
    level: 'Advanced',
    desc: 'Recognizes individuals who architect core modules, lead technical RFCs, and mentor project teams.',
    icon: '△',
    color: '#C46243',
  },
  {
    id: 'badge-design-contributor',
    title: 'DESIGN SYSTEM CONTRIBUTOR',
    category: 'Craft',
    level: 'Specialist',
    desc: 'Awarded for contributions to the Zephyrix editorial design system, typography tokens, and accessibility.',
    icon: '○',
    color: '#7C5B82',
  },
];

export const TOP_CONTRIBUTORS = [
  {
    name: 'Aarav Sharma',
    username: '@aaravdev',
    role: 'Frontend & Systems',
    score: 840,
    contributions: 42,
    badges: ['PROJECT CONTRIBUTOR', 'DESIGN SYSTEM CONTRIBUTOR'],
    github: 'https://github.com/aaravdev',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: 'Priya Nair',
    username: '@priyanair',
    role: 'AI & Machine Learning',
    score: 760,
    contributions: 31,
    badges: ['PROJECT CONTRIBUTOR', 'TECHNICAL LEAD'],
    github: 'https://github.com/priyanair',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: 'Rohan Gupta',
    username: '@rohang',
    role: 'Full-Stack & DevOps',
    score: 690,
    contributions: 28,
    badges: ['OPEN SOURCE MAINTAINER', 'COMMUNITY BUILDER'],
    github: 'https://github.com/rohang',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
  },
];
