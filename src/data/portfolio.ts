export const categories = ['All', 'Full-Stack & Web', 'Systems & Networking', 'Security & Observability'] as const
export type Category = Exclude<(typeof categories)[number], 'All'>

export interface Project {
  id: string
  slug?: string
  liveName?: string
  name: string
  type: string
  categories: Category[]
  description: string
  stack: string[]
  repo: string
  demo?: { label: string; url: string }
  image?: { src: string; alt: string }
  status: string
  problem: string
  architecture: { name: string; detail: string }[]
  challenge: string
  highlights: string[]
}

// Add verified links and qualifications here. All public copy is driven by this file.
export const profile = {
  name: 'Azure',
  handle: 'x13-4zur3',
  location: 'Ottawa, ON, Canada',
  role: 'Software developer · IT systems & security',
  headline: ['Building software.', 'Thinking in systems.'],
  description: 'I build applications, desktop tools, and automations. I’m also interested in how systems run, connect, and stay reliable.',
  about: 'I build desktop and web software with an interest in the systems behind it. My work spans local data tools, community web infrastructure, and automation. I study networking, Windows and Linux administration, and security through hands-on labs.',
  email: 'xie.4zur3@hotmail.com',
  github: 'https://github.com/x13-4zur3',
  website: 'https://portfoliooo-livid.vercel.app/',
  source: 'https://github.com/x13-4zur3/PORTFOLIOOO',
  linkedin: '', // Add your public LinkedIn profile URL.
}

const github = profile.github

export const projects: Project[] = [
  {
    id: 'folio', name: 'Folio Data Studio', type: 'Desktop application', categories: ['Full-Stack & Web', 'Systems & Networking'],
    description: 'Turn local files and plain-language prompts into interactive dashboards with evidence you can inspect.',
    stack: ['Tauri v2', 'JavaScript', 'Rust'], repo: github + '/folio',
    demo: { label: 'Download releases', url: github + '/folio/releases/latest' }, status: 'Desktop releases',
    problem: 'Everyday reports often begin with a mix of spreadsheets and documents. Folio brings those files into one local workspace for exploration.',
    architecture: [{ name: 'Import', detail: 'Bring in spreadsheets, PDFs, and text.' }, { name: 'Process', detail: 'Interpret prompts with a deterministic engine or optional local Ollama.' }, { name: 'Explore', detail: 'Render dashboards with filters and source evidence.' }],
    challenge: 'The workspace needs to connect charts back to their source rows or passages while supporting different file types and operating systems.',
    highlights: ['Interactive chart filtering and period comparisons', 'Source evidence linked from dashboard results', 'Windows, macOS, and Linux desktop builds'],
  },
  {
    id: 'pulse', name: 'Pulse', type: 'Windows telemetry concept', categories: ['Systems & Networking', 'Security & Observability'],
    description: 'A concept for making Windows host health easier to read through a single telemetry dashboard.',
    stack: ['Windows', 'Telemetry', 'Observability'], repo: github + '/pulse', status: 'On hold',
    problem: 'A host can feel slow even when a single health indicator looks normal. A dashboard concept can surface useful signals together.',
    architecture: [{ name: 'Collect', detail: 'Proposed sampling of local host metrics.' }, { name: 'Aggregate', detail: 'Proposed time windows for comparing trends.' }, { name: 'Display', detail: 'Proposed dashboard for CPU, memory, disk, and network activity.' }],
    challenge: 'The design would need to balance sampling overhead, useful refresh rates, and understandable charts.',
    highlights: ['Proposed local collection and time-series views', 'Concept preview uses illustrative data'],
  },
  {
    id: 'productivity', name: 'Productivity', type: 'Personal workspace', categories: ['Full-Stack & Web'],
    description: 'A single workspace for journaling, tasks, calendar planning, and timed focus sessions.',
    stack: ['Python', 'SQLite', 'PostgreSQL'], repo: github + '/productivity',
    demo: { label: 'Live demo', url: 'https://productivity-accounts.onrender.com' }, status: 'Web app',
    problem: 'Planning, journaling, and focus sessions often live in separate tools. Productivity lets a journal entry become a task in the same workspace.',
    architecture: [{ name: 'Workspace', detail: 'Journal, tasks, calendar, and timer share one interface.' }, { name: 'Local data', detail: 'SQLite stores the device workspace.' }, { name: 'Accounts', detail: 'An optional hosted account workspace supports multiple devices.' }],
    challenge: 'The local and account workspaces have distinct storage and availability requirements.',
    highlights: ['Select journal text to create a linked task', 'Recurring tasks, subtasks, and weekly planning', 'Local operation and an optional hosted account workspace'],
  },
  {
    id: 'community', slug: 'nepali-community', liveName: 'Nepali Community of Belleville', name: 'Community Website', type: 'Community web platform', categories: ['Full-Stack & Web'],
    description: 'A responsive home for the Nepali Community of Belleville’s events, announcements, and galleries.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'], repo: github + '/communitywebsite',
    demo: { label: 'Live Site', url: 'https://communitywebsite-i61hlyp6h-balish220-gmailcoms-projects.vercel.app' }, status: 'Live website',
    problem: 'Community members needed a central place to find event information, updates, and photos.',
    architecture: [{ name: 'Content', detail: 'Events, news, and gallery sections organise community information.' }, { name: 'Interface', detail: 'Responsive React and TypeScript components handle browsing and RSVP forms.' }, { name: 'Hosting', detail: 'Vercel deploys updates from the GitHub repository.' }],
    challenge: 'Event information and RSVP actions need to stay easy to find on mobile while the site also serves as a home for announcements and galleries.',
    highlights: ['Event pages with RSVP and form validation', 'Gallery and announcements', 'Responsive layouts for community visitors'],
  },
  {
    id: 'discord', name: 'Discord Automation Bot', type: 'Chat automation', categories: ['Security & Observability'],
    description: 'Discord slash commands, moderation, per-server settings, and activity logging. Published as Chinese-spy.',
    stack: ['Python', 'Discord.py', 'SQLite'], repo: github + '/Chinese-spy', status: 'Public repo',
    problem: 'Server staff need quick moderation tools and a record of important server activity.',
    architecture: [{ name: 'Discord events', detail: 'Slash commands, text commands, and server events enter the bot.' }, { name: 'Handlers', detail: 'Command handlers dispatch moderation, game, and settings actions.' }, { name: 'Server state', detail: 'Per-server settings and a selected staff log channel keep activity organized.' }],
    challenge: 'Slash and prefix commands need predictable behavior alongside per-server permission and logging settings.',
    highlights: ['Slash and text command support', 'Moderation commands and private staff logging', 'Per-server prefix and settings'],
  },
]

export const skills = [
  { title: 'Languages & frameworks', detail: 'For example, Productivity combines a Python application with SQLite for its local workspace, and the Belleville site uses TypeScript for its web interface.', items: ['TypeScript', 'Python', 'JavaScript', 'Next.js', 'React', 'Node.js', 'Bash', 'PowerShell', 'SQL'] },
  { title: 'Systems, cloud & DevOps', detail: 'Folio targets Windows, macOS, and Linux. The community website uses deployment from its GitHub repository to Vercel.', items: ['Ubuntu', 'Kali Linux', 'Windows Server', 'Git', 'GitHub Actions', 'Docker', 'Vercel', 'Render'] },
  { title: 'Networking & security labs', detail: 'Practice areas include tracing connectivity, understanding firewall rules, and documenting findings from authorized labs.', items: ['TCP/IP', 'Cisco Packet Tracer', 'Firewall & port auditing', 'Hack The Box', 'TryHackMe'] },
]

// Add completed certifications with their actual status and credential links.
export const learning = [
  { title: 'Cisco networking', status: 'Study area', description: 'CCNA topics and Packet Tracer labs.' },
  { title: 'Systems lab', status: 'Practice area', description: 'Windows and Linux administration and troubleshooting.' },
  { title: 'Security labs', status: 'Practice area', description: 'CTF and security exercises in authorized training environments.' },
]

export const experience = [
  { title: 'Community web infrastructure', context: 'Nepali Community of Belleville', bullets: ['Built a responsive site covering events, announcements, and an image gallery.', 'Connected RSVP flows and form validation to the event pages.'] },
  { title: 'Computer Systems Technician', context: 'Loyalist College · 2025', bullets: ['Completed the Computer Systems Technician program with a focus on practical IT and systems foundations.'] },
]

export interface LaunchTarget {
  slug: string
  label: string
  url: string
  group: 'Live Demos & Sites' | 'Source & Profiles'
}

// Add confirmed demos and social profiles here or on their project entry above.
export const launchTargets: LaunchTarget[] = [
  ...projects.flatMap((project): LaunchTarget[] => {
    const slug = project.slug ?? project.id
    const repo: LaunchTarget = {
      slug: project.demo ? `${slug}-repo` : slug,
      label: `Open ${project.name} (GitHub)`,
      url: project.repo,
      group: 'Source & Profiles',
    }
    return project.demo ? [
      { slug, label: `Open ${project.liveName ?? project.name} (${project.demo.label})`, url: project.demo.url, group: 'Live Demos & Sites' },
      repo,
    ] : [repo]
  }),
  { slug: 'portfolio', label: 'Open Portfolio (Live Site)', url: profile.website, group: 'Live Demos & Sites' },
  { slug: 'portfolio-source', label: 'Open Portfolio Source (GitHub)', url: profile.source, group: 'Source & Profiles' },
  { slug: 'github', label: 'Open GitHub Profile', url: profile.github, group: 'Source & Profiles' },
  ...(profile.linkedin ? [{ slug: 'linkedin', label: 'Open LinkedIn Profile', url: profile.linkedin, group: 'Source & Profiles' as const }] : []),
]
