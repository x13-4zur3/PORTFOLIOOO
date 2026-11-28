'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import type { FormEvent, KeyboardEvent as InputKey, PointerEvent, ReactNode } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Command as Cmdk } from 'cmdk'
import Image from 'next/image'
import { Braces, Cable, Check, ChevronRight, Clipboard, Code, Command, ExternalLink, Layers, Mail, MapPin, Menu, Palette, Shield, TerminalSquare, X } from 'lucide-react'
import { categories, experience, launchTargets, learning, profile, projects, skills } from './data/portfolio'
import type { Project } from './data/portfolio'
import { defaultTheme, findTheme, themes } from './data/themes'
import type { ThemeId } from './data/themes'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
const sections = [['projects', 'Projects'], ['about', 'About'], ['skills', 'Skills & Certs'], ['experience', 'Experience'], ['contact', 'Contact']] as const
const themeEvent = 'portfolio-theme-changed'
const getTheme = () => findTheme(document.documentElement.dataset.theme ?? '')?.id ?? defaultTheme
const getDefaultTheme = () => defaultTheme
const getScanlines = () => document.documentElement.dataset.scanlines === 'on'
const getDefaultScanlines = () => false
const launchGroups = ['Live Demos & Sites', 'Source & Profiles'] as const
const commandTargets = new Map(launchTargets.map(target => [target.slug, target]))
const liveTargets = launchTargets.filter(target => target.group === 'Live Demos & Sites')
const spring = { type: 'spring', stiffness: 210, damping: 29 } as const

function subscribeTheme(update: () => void) {
  window.addEventListener(themeEvent, update)
  return () => window.removeEventListener(themeEvent, update)
}
function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

const commands = {
  help: 'help · whoami · skills · projects · demos · sites · open <slug> · certs · location · socials · contact · theme <name> · clear',
  whoami: `${profile.name} (@${profile.handle}) · ${profile.location} · ${profile.role}`,
  skills: skills.map(group => `${group.title}: ${group.items.join(', ')}`).join('\n'),
  projects: projects.map(project => `${project.name} — ${project.type} · ${project.status}`).join('\n'),
  certs: learning.map(item => `${item.title} — ${item.status}`).join('\n'),
  location: profile.location,
  socials: [profile.github, profile.linkedin].filter(Boolean).join('\n'),
  contact: `${profile.email}\n${profile.github}`,
}

const terminalCommands = [
  ...Object.keys(commands), 'demos', 'sites', 'clear',
  ...launchTargets.map(target => `open ${target.slug}`),
  ...themes.map(theme => `theme ${theme.id}`),
]

function Terminal({ focus = false, setTheme }: { focus?: boolean; setTheme: (theme: ThemeId) => void }) {
  const [input, setInput] = useState('')
  const [lines, setLines] = useState<{ command: string; response: ReactNode }[]>([])
  const history = useRef<string[]>([])
  const cursor = useRef<number | null>(null)
  const draft = useRef('')
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (focus) inputRef.current?.focus()
  }, [focus])

  useEffect(() => {
    const output = outputRef.current
    if (output) output.scrollTop = output.scrollHeight
  }, [lines])

  function run(event: FormEvent) {
    event.preventDefault()
    const command = input.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!command) return
    history.current = [...history.current, command].slice(-50)
    cursor.current = null
    setInput('')
    if (command === 'clear') {
      setLines([])
      return
    }
    let response: ReactNode = 'Command unavailable. Type help for the available commands.'
    if (command === 'theme' || command.startsWith('theme ')) {
      const theme = findTheme(command.slice(6))
      if (theme) {
        setTheme(theme.id)
        response = `Theme set to ${theme.name}.`
      } else {
        response = `Available themes: ${themes.map(item => item.id).join(', ')}`
      }
    } else if (command === 'open' || command.startsWith('open ')) {
      const target = commandTargets.get(command.slice(5))
      if (target) {
        openExternal(target.url)
        response = <a href={target.url} target="_blank" rel="noopener noreferrer">{target.label}</a>
      } else {
        response = `Available destinations: ${launchTargets.map(item => item.slug).join(', ')}`
      }
    } else if (command === 'demos' || command === 'sites') {
      response = liveTargets.map((target, index) => <span key={target.slug}>{index > 0 && '\n'}<a href={target.url} target="_blank" rel="noopener noreferrer">{target.label}: {target.url}</a></span>)
    } else if (Object.hasOwn(commands, command)) {
      response = commands[command as keyof typeof commands]
    }
    setLines(previous => [...previous, { command, response }].slice(-30))
  }

  function handleKeys(event: InputKey<HTMLInputElement>) {
    if (event.key === 'Tab' && !event.shiftKey && input.trim()) {
      const typed = input.trimStart().toLowerCase()
      const suggestion = terminalCommands.find(command => command.startsWith(typed) && command !== typed)
      if (suggestion) {
        event.preventDefault()
        cursor.current = null
        setInput(suggestion)
      }
      return
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    const items = history.current
    if (!items.length || (event.key === 'ArrowDown' && cursor.current === null)) return
    event.preventDefault()
    if (cursor.current === null) draft.current = input
    const next = Math.max(0, Math.min(items.length, (cursor.current ?? items.length) + (event.key === 'ArrowUp' ? -1 : 1)))
    cursor.current = next === items.length ? null : next
    setInput(items[next] ?? draft.current)
  }

  return (
    <div className="terminal">
      <div className="terminal-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>azure@portfolio: ~</span><TerminalSquare size={15} aria-hidden="true" /></div>
      <div className="terminal-output" ref={outputRef} role="log" aria-label="Terminal output">
        <p><span className="prompt">❯</span> whoami</p>
        <p className="terminal-muted">{commands.whoami}</p>
        <p className="terminal-muted">Type <b>help</b> for commands. Use Tab to complete a command.</p>
        {lines.map((line, index) => <div className="command-result" key={index}><p><span className="prompt">❯</span> {line.command}</p><p className="terminal-muted">{line.response}</p></div>)}
      </div>
      <form className="terminal-input" onSubmit={run}>
        <span className="prompt" aria-hidden="true">❯</span>
        <input ref={inputRef} aria-label="Terminal command" autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Type a command…" value={input} onKeyDown={handleKeys} onChange={event => { cursor.current = null; setInput(event.target.value) }} />
        <button type="submit" aria-label="Run command"><ChevronRight size={17} /></button>
      </form>
    </div>
  )
}

function Dialog({ title, children, close, drawer = false, menu = false }: { title: string; children: ReactNode; close: () => void; drawer?: boolean; menu?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const reduced = useReducedMotion()

  useEffect(() => {
    const element = ref.current
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    element?.showModal()
    element?.querySelector<HTMLElement>('[data-dialog-focus]')?.focus()
    return () => {
      element?.close()
      if (!document.querySelector('dialog[open]')) trigger.current?.focus()
    }
  }, [])

  return (
    <motion.dialog ref={ref}
      initial={drawer ? { x: reduced ? 0 : 48, y: reduced ? 0 : 12, opacity: 0 } : false}
      animate={{ x: 0, y: 0, opacity: 1 }}
      exit={drawer ? { x: reduced ? 0 : 48, y: reduced ? 0 : 12, opacity: 0 } : undefined}
      transition={reduced ? { duration: .15 } : spring} className={drawer ? 'drawer' : menu ? 'mobile-drawer' : 'palette'} aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); close() }}
      onClick={event => { if (event.target === event.currentTarget) close() }}>
      <div className="dialog-inner">
        <div className="dialog-heading"><h2 id={titleId}>{title}</h2><button className="icon-button" type="button" onClick={close} aria-label="Close dialog"><X size={20} /></button></div>
        {children}
      </div>
    </motion.dialog>
  )
}

function ProjectArt({ project }: { project: Project }) {
  if (project.image) return <div className="project-art"><Image src={basePath + project.image.src} alt={project.image.alt} fill sizes="(max-width: 680px) 100vw, 65vw" unoptimized /></div>
  return (
    <div className={`project-art art-${project.id}`} aria-hidden="true">
      {project.id === 'folio' ? <div className="mock-window"><div className="mock-top"><i /><i /><i /><span>Folio Data Studio</span></div><div className="mock-body"><div className="mock-menu"><i /><i /><i /><i /></div><div className="mock-data"><span>Workspace overview</span><div className="mock-bars">{[30, 54, 43, 69, 57, 82, 70, 94, 76, 90, 65, 83].map((n, i) => <i key={i} style={{ height: n + '%' }} />)}</div><div className="mock-row"><i /><i /><i /></div></div></div></div>
        : project.id === 'pulse' ? <div className="pulse-art"><span>Host telemetry</span><div className="signal-bars">{[16, 24, 20, 42, 35, 67, 48, 28, 38, 56, 77, 48, 36, 24, 42, 66, 52, 30, 45, 22].map((n, i) => <i key={i} style={{ height: n + '%' }} />)}</div></div>
        : project.id === 'productivity' ? <div className="task-art"><span>Today’s plan</span><i><Check size={13} /> Journal</i><i><Check size={13} /> Plan the week</i><i><span /> Focus session</i></div>
        : project.id === 'community' ? <div className="community-art"><small>NEPALI COMMUNITY OF BELLEVILLE</small><strong>Events & community</strong><div><i /><i /><i /></div></div>
        : <div className="bot-art"><span>/settings</span><span>/help</span><span>/timeout</span></div>}
    </div>
  )
}

function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--cursor-x', `${event.clientX - bounds.left}px`)
  event.currentTarget.style.setProperty('--cursor-y', `${event.clientY - bounds.top}px`)
}

function magnet(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--move-x', `${(event.clientX - bounds.left - bounds.width / 2) * .08}px`)
  event.currentTarget.style.setProperty('--move-y', `${(event.clientY - bounds.top - bounds.height / 2) * .15}px`)
}

function resetMagnet(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--move-x')
  event.currentTarget.style.removeProperty('--move-y')
}

const viewport = { once: false, amount: 0.2 } as const

function HingeReveal({ direction, as = 'div', children }: { direction: 'left' | 'right'; as?: 'div' | 'li'; children: ReactNode }) {
  const reduced = useReducedMotion()
  const Frame = as === 'li' ? motion.li : motion.div
  const side = direction === 'left' ? -1 : 1
  return (
    <Frame className="hinge-frame" initial="folded" animate="folded" whileInView="open" viewport={viewport}>
      <motion.div
        className="hinge-surface"
        style={{ transformOrigin: `${direction} center` }}
        variants={{
          folded: { rotateY: reduced ? 0 : 28 * side, x: reduced ? 0 : 60 * side, opacity: reduced ? .65 : 0 },
          open: { rotateY: 0, x: 0, opacity: 1 },
        }}
        transition={reduced ? { duration: .16 } : spring}
      >{children}</motion.div>
    </Frame>
  )
}

function SkillPanel({ group, index }: { group: (typeof skills)[number]; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  const reduced = useReducedMotion()
  const Icon = [Braces, Layers, Shield][index]
  return (
    <HingeReveal direction={index % 2 ? 'right' : 'left'}>
      <article className="panel skill-panel">
        <Icon size={21} className="accent" />
        <h3>{group.title}</h3>
        <ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
        <button className="text-link skill-toggle" aria-expanded={expanded} aria-controls={expanded ? id : undefined} onClick={() => setExpanded(value => !value)}>{expanded ? 'Hide details' : 'Show details'}</button>
        <AnimatePresence initial={false}>
          {expanded && <motion.div id={id} className="skill-details" initial={{ height: 0, opacity: 0, x: reduced ? 0 : -8, y: reduced ? 0 : 6 }}
            animate={{ height: 'auto', opacity: 1, x: 0, y: 0 }} exit={{ height: 0, opacity: 0, x: reduced ? 0 : -8, y: reduced ? 0 : 6 }}
            transition={reduced ? { duration: .16, height: { duration: 0 } } : spring}><p>{group.detail}</p></motion.div>}
        </AnimatePresence>
      </article>
    </HingeReveal>
  )
}
const filters = [
  ['Filter Projects: Security', 'Security & Observability'],
  ['Filter Projects: Full-Stack', 'Full-Stack & Web'],
  ['Filter Projects: Networking', 'Systems & Networking'],
  ['Reset Filters', 'All'],
] as const

function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  return <motion.div initial={false} whileInView={reduced ? undefined : { y: [9, 0] }} viewport={viewport} transition={{ duration: .35 }}>{children}</motion.div>
}

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const [overlay, setOverlay] = useState<Project | 'terminal' | 'palette' | 'menu' | 'themes' | null>(null)
  const [active, setActive] = useState('')
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getDefaultTheme)
  const scanlines = useSyncExternalStore(subscribeTheme, getScanlines, getDefaultScanlines)
  const selectedTheme = themes.find(item => item.id === theme) ?? themes[0]
  const [toast, setToast] = useState('')
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const reduced = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 170, damping: 28, mass: .25 })
  const heroDepth = useTransform(scrollY, [0, 400], [0, 18])

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOverlay(current => current === 'palette' ? null : 'palette')
      }
    }
    function updateActiveSection() {
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
        setActive('contact')
        return
      }
      const current = [...sections].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 160)
      setActive(current?.[0] ?? '')
    }
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      window.removeEventListener('keydown', shortcut)
      clearTimeout(toastTimer.current)
    }
  }, [])

  function setTheme(next: ThemeId) {
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('portfolio-theme', next) } catch {}
    window.dispatchEvent(new Event(themeEvent))
  }

  function toggleScanlines() {
    const next = getScanlines() ? 'off' : 'on'
    document.documentElement.dataset.scanlines = next
    try { localStorage.setItem('portfolio-scanlines', next) } catch {}
    window.dispatchEvent(new Event(themeEvent))
  }

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value)
      setToast(`${label} copied.`)
    } catch {
      setToast(`${label}: ${value}`)
    }
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 3800)
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const email = String(data.get('email')).trim()
    const message = String(data.get('message')).trim()
    if (!name || !message) {
      setToast('Enter your name and a message.')
      return
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  function closeOverlay() {
    setOverlay(null)
  }

  function jump(target: string) {
    closeOverlay()
    requestAnimationFrame(() => {
      const section = document.getElementById(target)
      section?.focus({ preventScroll: true })
      section?.scrollIntoView()
      window.history.replaceState(null, '', `#${target}`)
    })
  }

  const visible = projects.filter(project => filter === 'All' || project.categories.includes(filter))
  const heroMotion = { initial: false as const, animate: reduced ? undefined : { y: [10, 0] } }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar"><div className="shell nav-row">
        <a className="brand" href="#top"><span className="brand-icon"><Braces size={17} /></span><span>{profile.name}<small> / portfolio</small></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{sections.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>)}</nav>
        <div className="nav-tools">
          <button className="icon-button" onClick={() => setOverlay('themes')} aria-label={`Choose theme. Current theme: ${selectedTheme.name}`}><Palette size={18} /></button>
          <button className="shortcut" onClick={() => setOverlay('palette')} aria-label="Open command palette, Control or Command K"><Command size={15} /> <kbd>K</kbd></button>
          <button className="icon-button menu-toggle" onClick={() => setOverlay('menu')} aria-expanded={overlay === 'menu'} aria-label="Open navigation"><Menu size={19} /></button>
        </div>
      </div><motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: reduced ? scrollYProgress : smoothProgress }} /></header>

      <main id="main" className="overflow-x-clip">
        <section id="top" tabIndex={-1} className="hero-zone" aria-labelledby="hero-title"><div className="shell hero">
          <div className="hero-copy">
            <motion.p {...heroMotion} transition={{ duration: .4 }} className="role"><span /> {profile.role}<span className="role-location"><MapPin size={14} aria-hidden="true" />{profile.location}</span></motion.p>
            <motion.h1 {...heroMotion} transition={{ duration: .45, delay: .06 }} id="hero-title">{profile.headline[0]}<em>{profile.headline[1]}</em></motion.h1>
            <motion.p {...heroMotion} transition={{ duration: .45, delay: .12 }} className="intro">{profile.description}</motion.p>
            <motion.div {...heroMotion} transition={{ duration: .45, delay: .18 }} className="actions">
              <a className="button primary magnetic" href="#projects" onPointerMove={magnet} onPointerLeave={resetMagnet}>View projects</a>
              <button className="button magnetic" onClick={() => setOverlay('terminal')} onPointerMove={magnet} onPointerLeave={resetMagnet}><TerminalSquare size={17} /> Launch terminal</button>
              <a className="button quiet" href="#contact">Get in touch</a>
            </motion.div>
          </div>
          <motion.div {...heroMotion} transition={{ duration: .5, delay: .18 }} className="terminal-wrap"><motion.div style={{ y: reduced ? 0 : heroDepth }}><Terminal setTheme={setTheme} /></motion.div></motion.div>
        </div></section>

        <div className="shell content">
          <section id="projects" tabIndex={-1} aria-labelledby="projects-title">
            <Reveal><div className="section-head"><div><h2 id="projects-title">Selected projects</h2><p>Desktop apps, web platforms, automation, and observability.</p></div><a className="text-link" href={profile.github}><Code size={17} /> GitHub profile</a></div></Reveal>
            <div className="filters" role="group" aria-label="Filter projects">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>
            <div className="projects">
              <AnimatePresence initial={false} mode="popLayout">{visible.map((project, index) => (
                <motion.div layout={reduced ? false : 'position'} initial={{ opacity: 0, x: reduced ? 0 : (index % 2 ? 14 : -14), y: reduced ? 0 : 8 }}
                  animate={{ opacity: 1, x: 0, y: 0 }} exit={{ opacity: 0, x: reduced ? 0 : (index % 2 ? 14 : -14), y: reduced ? 0 : -8 }}
                  transition={reduced ? { duration: .16 } : spring} className={`project-slot project-${project.id}`} key={project.id}>
                  <HingeReveal direction={index % 2 ? 'right' : 'left'}>
                  <article className="project-card" onPointerMove={trackPointer}>
                  <ProjectArt project={project} />
                  <div className="project-body">
                    <div className="project-meta"><span>{project.type}</span><span>{project.status}</span></div>
                    <h3><button className="project-open" onClick={() => setOverlay(project)}>{project.name}</button></h3>
                    <p>{project.description}</p>
                    <ul className="tags" aria-label="Project technologies">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
                    <div className="project-links"><a href={project.repo} aria-label={`${project.name} on GitHub`}><Code size={16} /> Source</a>{project.demo && <a href={project.demo.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.demo.label} for ${project.name}`}><ExternalLink size={15} /> {project.demo.label}</a>}</div>
                  </div>
                  </article>
                  </HingeReveal>
                </motion.div>
              ))}</AnimatePresence>
            </div>
          </section>

          <section id="about" tabIndex={-1} aria-labelledby="about-title"><Reveal><div className="about-grid">
            <h2 id="about-title">About</h2><p>{profile.about}</p>
          </div></Reveal></section>

          <section id="skills" tabIndex={-1} aria-labelledby="skills-title"><Reveal>
            <div className="section-head"><div><h2 id="skills-title">Technical toolkit</h2><p>Development tools, systems fundamentals, and security labs.</p></div></div>
            <div className="skill-grid">{skills.map((group, index) => <SkillPanel group={group} index={index} key={group.title} />)}</div>
            <h3 className="subhead">Certifications & learning</h3>
            <div className="skill-grid learning">{learning.map((item, index) => <HingeReveal key={item.title} direction={index % 2 ? 'right' : 'left'}><article className="panel"><span className="mono accent">{item.status}</span><h4>{item.title}</h4><p>{item.description}</p></article></HingeReveal>)}</div>
          </Reveal></section>

          <section id="experience" tabIndex={-1} aria-labelledby="experience-title"><Reveal>
            <div className="section-head"><div><h2 id="experience-title">Experience & education</h2></div></div>
            <ol className="timeline">{experience.map((item, index) => <HingeReveal as="li" key={item.title} direction={index % 2 ? 'right' : 'left'}><p className="mono accent">{item.context}</p><h3>{item.title}</h3><ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></HingeReveal>)}</ol>
          </Reveal></section>

          <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="contact"><Reveal><div className="contact-grid">
            <div className="contact-copy"><h2 id="contact-title">Get in touch</h2><p>I’m interested in software development and IT systems opportunities.</p>
              <p className="location"><MapPin size={16} /> {profile.location}</p>
              <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
              <div className="actions"><button className="button" onClick={() => void copy(profile.email, 'Email address')}><Clipboard size={16} /> Copy email</button><a className="button" href={profile.github}><Code size={16} /> GitHub</a>{profile.linkedin && <a className="button" href={profile.linkedin}>LinkedIn</a>}</div>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              <label>Message<textarea name="message" rows={4} required maxLength={2000} /></label>
              <button className="button primary" type="submit"><Mail size={17} /> Open in email app</button>
            </form>
          </div></Reveal></section>
        </div>
      </main>

      <footer className="shell footer"><span>{profile.name} · {profile.location}</span><a href="#top">Back to top</a></footer>
      <div className={toast ? 'toast visible' : 'toast'} role="status">{toast}</div>

      {overlay === 'terminal' && <Dialog key="terminal" title="Portfolio terminal" close={closeOverlay}><Terminal focus setTheme={setTheme} /></Dialog>}
      {overlay === 'menu' && <Dialog key="menu" title="Navigation" close={closeOverlay} menu>
        <nav className="mobile-nav" aria-label="Mobile navigation">{sections.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={event => { event.preventDefault(); jump(id) }}>{label}</a>)}</nav>
      </Dialog>}
      {overlay === 'palette' && <Dialog key="palette" title="Command palette" close={closeOverlay}>
        <Cmdk label="Portfolio commands" loop>
          <Cmdk.Input className="palette-input" placeholder="Search actions, projects, and sections…" aria-label="Search commands" data-dialog-focus />
          <Cmdk.List className="command-list">
            <Cmdk.Empty>No matching commands.</Cmdk.Empty>
            <Cmdk.Group heading="Navigation">
              {sections.map(([id, label]) => <Cmdk.Item key={id} onSelect={() => jump(id)}>{label}</Cmdk.Item>)}
              <Cmdk.Item onSelect={() => jump('top')}>Scroll to Top</Cmdk.Item>
            </Cmdk.Group>
            <Cmdk.Group heading="Projects">
              {projects.map(project => <Cmdk.Item key={project.id} keywords={[project.type]} onSelect={() => setOverlay(project)}>Case Study: {project.name}{project.status === "On hold" ? " · On hold" : ""}</Cmdk.Item>)}
            </Cmdk.Group>
            {launchGroups.map(group => <Cmdk.Group key={group} heading={group}>
              {launchTargets.filter(target => target.group === group).map(target => <Cmdk.Item key={target.slug} keywords={[target.slug]} onSelect={() => { openExternal(target.url); closeOverlay() }}><ExternalLink size={15} aria-hidden="true" /> {target.label}</Cmdk.Item>)}
            </Cmdk.Group>)}
            <Cmdk.Group heading="Themes">
              {themes.map(item => <Cmdk.Item key={item.id} onSelect={() => { setTheme(item.id); closeOverlay() }}>Theme: {item.name}</Cmdk.Item>)}
            </Cmdk.Group>
            <Cmdk.Group heading="Actions">
              <Cmdk.Item onSelect={() => { closeOverlay(); void copy(profile.email, 'Email address') }}>Copy Email Address</Cmdk.Item>
              <Cmdk.Item onSelect={() => { closeOverlay(); void copy(profile.github, 'GitHub URL') }}>Copy GitHub URL</Cmdk.Item>
              {filters.map(([label, category]) => <Cmdk.Item key={category} onSelect={() => { setFilter(category); jump('projects') }}>{label}</Cmdk.Item>)}
            </Cmdk.Group>
          </Cmdk.List>
        </Cmdk>
      </Dialog>}
      {overlay === 'themes' && <Dialog key="themes" title="Choose theme" close={closeOverlay}>
        <div className="theme-options" role="group" aria-label="Color themes">
          {themes.map(item => <button key={item.id} aria-pressed={theme === item.id} onClick={() => setTheme(item.id)}>
            <span className="theme-swatch" style={{ backgroundColor: item.color }} /> {item.name}
            {theme === item.id && <Check size={17} aria-hidden="true" />}
          </button>)}
        </div>
        <AnimatePresence initial={false} mode="wait">
          <motion.div key={theme} className="theme-detail" initial={{ opacity: 0, x: reduced ? 0 : 10, y: reduced ? 0 : 5 }}
            animate={{ opacity: 1, x: 0, y: 0 }} exit={{ opacity: 0, x: reduced ? 0 : -10, y: reduced ? 0 : -5 }}
            transition={reduced ? { duration: .16 } : spring}>
            {theme === 'hacker-terminal' && <label className="scanline-control"><input type="checkbox" checked={scanlines} onChange={toggleScanlines} /> CRT scanlines</label>}
          </motion.div>
        </AnimatePresence>
      </Dialog>}
      <AnimatePresence>
      {overlay && typeof overlay !== 'string' && <Dialog key={overlay.id} title={overlay.name} drawer close={closeOverlay}>
        <p className="mono accent">{overlay.type} · {overlay.status}</p>
        <ProjectArt project={overlay} />
        <h3>Problem</h3><p>{overlay.problem}</p>
        <h3>System architecture</h3>
        <ol className="architecture">{overlay.architecture.map(step => <li key={step.name}><Cable size={18} aria-hidden="true" /><div><strong>{step.name}</strong><p>{step.detail}</p></div></li>)}</ol>
        <h3>Technical challenge</h3><p>{overlay.challenge}</p>
        <h3>Highlights</h3><ul className="highlights">{overlay.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
        <div className="actions"><a className="button primary" href={overlay.repo}><Code size={17} /> GitHub source</a>{overlay.demo && <a className="button" href={overlay.demo.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {overlay.demo.label}</a>}</div>
      </Dialog>}
      </AnimatePresence>
    </MotionConfig>
  )
}
