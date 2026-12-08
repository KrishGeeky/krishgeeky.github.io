/**
 * Everything the site says lives in this file.
 * Edit the text here and the page updates; no component needs touching.
 */

import { publicPath } from '@/lib/site'

export const person = {
  name: 'Sai Krishna',
  role: 'Software engineer, web and QA',
  email: 'skrishgeeky@gmail.com',
  github: 'https://github.com/KrishGeeky',
  linkedin: 'https://www.linkedin.com/in/sai-krishna-dannana/',
}

export const hero = {
  /** Typed out one after another under the name. */
  roles: ['Quality Assurance Engineer', 'Software engineer', 'AI-first QAE', 'Bug hunter'],
  // The last word is where the first bug gets planted, so it is kept apart.
  taglineStart: 'I break software so your users',
  taglineEnd: 'can’t.',
  lede: 'I’ve led QA across Android, iOS, web and internal tools, and I build with React and Node. Right now I handle quality assurance and pentesting for the Sprive app.',
}

/** What the test run in the hero prints, line by line. */
export const heroRun = [
  { suite: 'iOS', detail: 'functional, UI, speed' },
  { suite: 'Android', detail: 'devices, OS versions' },
  { suite: 'Web', detail: 'browsers, API, security' },
  { suite: 'WebView', detail: 'bridge, hybrid, JS' },
  { suite: 'Payments', detail: 'pay-ins, pay-outs' },
]

export const about = {
  paragraphs: [
    'I’m a software engineer specializing in quality assurance and full-stack development. I started from scratch building frontend at OneBharat and picked up QA there, led quality assurance as the founding QA engineer at Praavi, and set up web view and mobile QA at Jivi AI. Now I’m the QA engineer at Sprive, the app that helps UK homeowners pay off their mortgage faster.',
    'I own the flows that can’t fail, the ones where real money moves, and I use AI every day to write test cases, chase edge cases and debug faster. I like code, and I like finding out exactly why something broke.',
  ],
  /** The big number in the About grid. The second bug gets planted on it. */
  platforms: { count: 4, label: 'platforms covered', names: ['Android', 'iOS', 'Web', 'WebView'] },
  currentRole: { title: 'Quality Assurance Engineer', company: 'Sprive' },
  owns: { title: 'The flows that can’t fail', detail: 'Payments, payouts and cashback, tested end to end.' },
  buildsWith: ['React', 'Next.js', 'Node.js', 'Express'],
}

/** The CV at /cv. `yarn cv` prints that page to the PDF named here. */
export const cv = {
  file: publicPath('/Sai-Krishna-CV.pdf'),
  summary:
    'Software engineer specializing in quality assurance and full-stack development. I have led QA across Android, iOS, web and internal tools, I own the flows where real money moves, and I build with React and Node.',
}

export type Release = {
  version: string
  company: string
  role: string
  period?: string
  terms?: string
  summary: string
  changes: string[]
}

/** Career history, newest first, written as release notes. */
export const releases: Release[] = [
  {
    version: '4.0',
    company: 'Sprive',
    role: 'Quality Assurance Engineer',
    period: 'Current role',
    summary:
      'Ensuring quality and security of the Sprive app. It helps UK homeowners pay off their mortgage faster through overpayments and shopping cashback.',
    changes: [
      'Test each sprint’s features on iOS and Android before they ship',
      'Run penetration tests on the app, looking for security holes',
      'Resolved a long list of issues, each followed from first report to a verified fix',
      'Run a regression round on every sprint',
      'Tested a full React Native version upgrade across the app',
      'Cover the card and shopping cashback journeys, where real money moves',
    ],
  },
  {
    version: '3.0',
    company: 'Jivi AI',
    role: 'Software engineer',
    period: 'July 2025 to November 2025',
    terms: 'Full-time, on-site in Gurugram',
    summary: 'Set up how web views and mobile apps get tested at an AI startup.',
    changes: [
      'Set up end-to-end testing protocols for web views and mobile apps',
      'Worked directly with developers to build quality practices into the workflow',
      'Tested the mobile apps end to end',
    ],
  },
  {
    version: '2.0',
    company: 'Praavi',
    role: 'Founding engineer, QA',
    period: 'December 2024 to October 2025',
    terms: 'Full-time, on-site in Gurugram',
    summary: 'Led QA for everything the startup shipped, working inside the dev team.',
    changes: [
      'Led QA across Android, iOS, web and internal tools',
      'Owned testing of critical financial flows such as pay-ins and pay-outs',
      'Designed and ran test cases from scratch',
      'Raised bugs and tracked them across teams until they closed',
      'Kept user journeys smooth in a fast, agile release cycle',
      'Built REST APIs with Node.js and Express',
    ],
  },
  {
    version: '1.0',
    company: 'OneBharat',
    role: 'Software engineer, web and QA',
    period: 'March 2024 to December 2024',
    terms: 'Full-time, on-site in South Delhi',
    summary: 'Moved from intern to full-time and took on testing alongside frontend work.',
    changes: [
      'Owned testing for web applications alongside frontend development',
      'Built responsive interfaces in React',
      'Worked with component-based architecture',
    ],
  },
  {
    version: '1.0 beta',
    company: 'OneBharat',
    role: 'Software engineer',
    period: 'October 2023 to March 2024',
    terms: 'Internship, hybrid',
    summary: 'Where it started: learning web development from scratch and shipping frontend features.',
    changes: [
      'Built frontend features with React and Tailwind CSS',
      'Picked up the foundations of web development and software delivery',
    ],
  },
]

export type Suite = { platform: string; note: string; checks: string[] }

/** What gets tested, written as a test run. */
export const suites: Suite[] = [
  {
    platform: 'iOS',
    note: 'On real devices, for behavior and feel',
    checks: ['Functional testing', 'UI and UX testing', 'Performance testing', 'Device compatibility'],
  },
  {
    platform: 'Android',
    note: 'Across devices and OS versions',
    checks: ['Device testing', 'Version compatibility', 'Performance optimization', 'Bug detection'],
  },
  {
    platform: 'Web',
    note: 'Frontend, backend and integrations',
    checks: ['Cross-browser testing', 'Responsive design', 'API testing', 'Security testing'],
  },
  {
    platform: 'WebView',
    note: 'Web content inside mobile apps',
    // The last check here is the flaky one (third planted bug).
    checks: ['WebView integration', 'Hybrid app testing', 'JavaScript testing', 'Bridge testing'],
  },
]

export const aiUses = [
  {
    title: 'Test cases and edge cases',
    body: 'I draft test cases with AI and use it to surface the edge cases that are easy to miss.',
  },
  {
    title: 'Test data and scripts',
    body: 'AI writes the test data and the first version of a script, so my time goes to the hard cases.',
  },
  {
    title: 'Debugging',
    body: 'When a check fails, I use AI to read through logs and narrow down the cause faster.',
  },
  {
    title: 'Custom tools',
    body: 'I build small AI-backed tools and quality checks that fit how my team tests.',
  },
]

export type Level = 'expert' | 'proficient'
export type SkillGroup = { name: string; skills: { name: string; level: Level }[] }

export const skillGroups: SkillGroup[] = [
  {
    name: 'QA and testing',
    skills: [
      { name: 'Leading QA', level: 'expert' },
      { name: 'iOS testing', level: 'expert' },
      { name: 'Android testing', level: 'expert' },
      { name: 'Website testing', level: 'expert' },
      { name: 'WebView testing', level: 'expert' },
      { name: 'Test case design', level: 'expert' },
      { name: 'Bug management', level: 'expert' },
      { name: 'QA automation', level: 'proficient' },
      { name: 'Penetration testing', level: 'proficient' },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 'expert' },
      { name: 'JavaScript', level: 'expert' },
      { name: 'HTML and CSS', level: 'expert' },
      { name: 'TailwindCSS', level: 'expert' },
      { name: 'Next.js', level: 'proficient' },
      { name: 'Vue.js', level: 'proficient' },
      { name: 'Redux', level: 'proficient' },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 'expert' },
      { name: 'Express.js', level: 'expert' },
      { name: 'REST APIs', level: 'expert' },
      { name: 'SOAP APIs', level: 'proficient' },
      { name: 'Database design', level: 'proficient' },
    ],
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', level: 'expert' },
      { name: 'VS Code', level: 'expert' },
      // The fourth planted bug is attached to this label.
      { name: 'WebView debugging', level: 'expert' },
      { name: 'Local environment setup', level: 'expert' },
    ],
  },
]

export const principles = [
  {
    lead: 'Steps, not guesses.',
    body: 'I debug by breaking a problem down until the root cause is the only thing left.',
  },
  {
    lead: 'Logs first.',
    body: 'I read what the system actually said before I form a theory about it.',
  },
  {
    lead: 'Clear questions.',
    body: 'What exactly, where, and in what order. Asking early saves a round of rework.',
  },
  {
    lead: 'Direct feedback.',
    body: 'I say what’s wrong and where, and I don’t sign off on good enough.',
  },
  {
    lead: 'Fast learner.',
    body: 'React, networking, SQL, APIs. I switch topics quickly and stay until I can explain each step.',
  },
  {
    lead: 'Persistent.',
    body: 'I keep going until it works, and until I know why it works.',
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    school: 'JNTUH, Jawaharlal Nehru Technological University Hyderabad',
  },
  {
    degree: 'Intermediate (+2)',
    field: 'Science',
    school: 'Narayana Junior College, Hyderabad',
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Experience' },
  { id: 'testing', label: 'Testing' },
  { id: 'skills', label: 'Skills' },
]

/* ------------------------------------------------------------------ */
/* The planted bugs                                                    */
/* ------------------------------------------------------------------ */

export type BugId = 'apos' | 'nan' | 'flaky' | 'overlap' | 'epoch'

export type BugInfo = {
  id: BugId
  ticket: string
  title: string
  detail: string
  severity: 'High' | 'Medium' | 'Low'
  /** Where it is, shown in the tracker so people can jump to it. */
  where: string
  /** Label the inspector shows when the bug is hovered. */
  selector: string
}

export const bugs: BugInfo[] = [
  {
    id: 'apos',
    ticket: 'BUG-1',
    title: 'Apostrophe shows up as an HTML entity',
    detail: 'The tagline text was escaped twice, so the apostrophe rendered as raw markup.',
    severity: 'High',
    where: 'Top of the page',
    selector: 'span.tagline-end',
  },
  {
    id: 'nan',
    ticket: 'BUG-2',
    title: 'Platform count reads NaN',
    detail: 'The count was parsed from an empty string. Expected 4.',
    severity: 'Medium',
    where: 'About',
    selector: 'span.stat',
  },
  {
    id: 'flaky',
    ticket: 'BUG-3',
    title: 'Flaky check in the WebView suite',
    detail: 'It passed on one run and failed on the next. It now waits for the bridge before asserting.',
    severity: 'Medium',
    where: 'Testing',
    selector: 'li.check',
  },
  {
    id: 'overlap',
    ticket: 'BUG-4',
    title: 'Skill label overlaps its neighbors',
    detail: 'A stray transform pushed one label out of its row.',
    severity: 'Low',
    where: 'Skills',
    selector: 'li.skill',
  },
  {
    id: 'epoch',
    ticket: 'BUG-5',
    title: 'Footer says the year is 1970',
    detail: 'The date was read as zero, which is 1 January 1970 to a computer.',
    severity: 'Low',
    where: 'Footer',
    selector: 'span.year',
  },
]

export const bugById = Object.fromEntries(bugs.map((bug) => [bug.id, bug])) as Record<BugId, BugInfo>

/**
 * A sample bug report, written about the first bug the hunt plants on this
 * page, so a reader can reproduce it. The ticket number, severity and place
 * come from that bug’s entry above.
 */
export const report = {
  bug: 'apos' as BugId,
  title: 'The tagline ends in "can&apos;t." instead of "can’t."',
  environment: 'Every browser and screen size',
  steps: ['Open the home page.', 'Press "Plant the bugs".', 'Read the last word of the tagline under my name.'],
  actual: { text: 'can&apos;t.', note: 'The apostrophe shows up as raw HTML code.' },
  expected: { note: 'The tagline ends with a normal apostrophe.' },
  notes: [
    { label: 'Why it’s a High', body: 'Nothing crashes, but it is the first sentence a visitor reads.' },
    { label: 'Cause', body: 'The text was escaped twice on its way to the page.' },
    { label: 'Retest', body: 'The tagline reads correctly, and every other apostrophe on the page is unchanged.' },
  ],
}
