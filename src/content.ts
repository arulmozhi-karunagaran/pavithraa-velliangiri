// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file only.
//  Photos go in /public/photos (paths below are relative to /public).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Pavithraa Velliangiri',
  short: 'Pavithraa',
  role: 'HR & Operations Manager',
  roles: ['Hire-to-Retire HR', 'Payroll & Compliance', 'Talent Acquisition', 'Freelance Recruiter', 'Employee Engagement'],
  tagline: 'People, process and compliance — handled end to end.',
  about:
    'Six years running the full employee lifecycle for IT and SaaS teams — hiring, payroll, statutory compliance, employee relations and engagement — with strong documentation and audit readiness.',
  location: 'Chennai, Tamil Nadu',
  email: 'pavithraavelliangiri@gmail.com',
  phone: '+91 63743 32889', // set to '' to hide
  linkedin: 'https://www.linkedin.com/in/pavithraa-velliangiri',
  resume: 'resume.pdf', // drop the PDF at /public/resume.pdf
  photo: 'photos/profile.jpg', // square or portrait, ideally 800px+ wide
  availability: 'Open to hybrid or on-site · 15-day notice',
}

export const stats = [
  { value: 6, suffix: '+', label: 'Years in HR' },
  { value: 100, suffix: '+', label: 'Hires closed' },
  { value: 100, suffix: '%', label: 'Payroll accuracy' },
  { value: 0, suffix: '', label: 'Audit non-conformities' },
]

export const wins = [
  { value: '95%', label: 'ER cases resolved in 48h' },
  { value: '90%', label: 'Offer acceptance' },
  { value: '45→30', label: 'Days time-to-hire' },
  { value: '−10%', label: 'Attrition' },
  { value: '−50%', label: 'HR tickets via AI chatbot' },
  { value: '−40%', label: 'Payroll processing time' },
]

export type IconName = 'users' | 'briefcase' | 'cog' | 'mic' | 'shield' | 'chart'

export const expertise: { icon: IconName; title: string; text: string }[] = [
  { icon: 'cog', title: 'HR Operations', text: 'Onboarding to full & final, records, HR governance.' },
  { icon: 'shield', title: 'Payroll & Compliance', text: 'PF, ESI, PT, LWF, POSH. ISO 27001 & SOC 2 audits.' },
  { icon: 'users', title: 'Talent Acquisition', text: 'Tech & business hiring, campus programs, freelance.' },
  { icon: 'chart', title: 'Performance', text: 'Goal setting, appraisals, calibration, PIPs.' },
  { icon: 'briefcase', title: 'Employee Relations', text: 'Grievances, conflict resolution, manager coaching.' },
  { icon: 'mic', title: 'Engagement & Events', text: 'Town halls, wellness, recognition, celebrations.' },
]

export const tools = ['Deel', 'HiBob', 'Zoho Payroll', 'greytHR', 'Teamtailor', 'Power Automate', 'Advanced Excel', 'Google Workspace', 'AI Tools']

export const skillGroups = [
  { title: 'HR Operations', items: ['Hire-to-Retire Lifecycle', 'Onboarding & Offboarding', 'Confirmations & Transfers', 'Exit Management', 'Full & Final Settlement', 'HR Governance'] },
  { title: 'Payroll & Compliance', items: ['Payroll Processing', 'Attendance & Leave', 'Benefits & Insurance', 'PF · ESI · PT · LWF', 'POSH', 'ISO 27001 & SOC 2 Audits'] },
  { title: 'People & Performance', items: ['Employee Relations', 'Grievance Handling', 'Appraisal Cycles', 'PIPs', 'Manager Coaching', 'Engagement & Retention'] },
]

export const experience = [
  {
    period: '2026 — Present',
    title: 'HR & Operations Manager',
    org: 'RunLoyal',
    points: ['Owns the full HR function, reporting to founders', 'Performance cycles, payroll, policies & SOPs'],
  },
  {
    period: '2023 — 2026',
    title: 'Senior Associate — HR Ops & Talent Acquisition',
    org: 'TrusTrace',
    points: ['HR ops for 100+ employees; HiBob → Deel migration', 'Zero non-conformities in ISO 27001 & SOC 2', '100+ hires; built an AI HR chatbot'],
  },
  {
    period: '2021 — 2023',
    title: 'Associate HR',
    org: 'TrusTrace',
    points: ['Onboarding, benefits, POSH compliance', '60+ interviews coordinated monthly'],
  },
  {
    period: '2021',
    title: 'Talent Acquisition Associate',
    org: 'TrusTrace',
    points: ['Engineering, QA & DevOps sourcing'],
  },
]

export const education = [
  { title: 'MBA — Human Resources', org: 'Bannari Amman Institute of Technology', period: '2018 — 2020' },
  { title: 'Google Prompting Essentials', org: 'Google · Certification', period: '2025' },
]

export const galleryFilters = ['All', 'Events', 'Placements', 'Workshops'] as const
export type GalleryTag = Exclude<(typeof galleryFilters)[number], 'All'>

// featured: true → also shown in the 3D ring in the hero (best with 6–8 items)
// Rename titles / add or remove entries to match the real photos.
export const gallery: { src: string; title: string; tag: GalleryTag; featured?: boolean }[] = [
  { src: 'photos/event-1.jpg', title: 'Town Hall', tag: 'Events', featured: true },
  { src: 'photos/placement-1.jpg', title: 'Campus Hiring Drive', tag: 'Placements', featured: true },
  { src: 'photos/event-2.jpg', title: 'Hosting on Stage', tag: 'Events', featured: true },
  { src: 'photos/workshop-1.jpg', title: 'Wellness Session', tag: 'Workshops', featured: true },
  { src: 'photos/placement-2.jpg', title: 'Joining Day', tag: 'Placements', featured: true },
  { src: 'photos/event-3.jpg', title: 'Sports Day', tag: 'Events', featured: true },
  { src: 'photos/placement-3.jpg', title: 'Interview Panel', tag: 'Placements', featured: true },
  { src: 'photos/workshop-2.jpg', title: 'Celebrations', tag: 'Workshops', featured: true },
]
