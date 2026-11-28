import { GitBranch, Mail, MapPin, Layers, ListTodo, Users, Terminal, Database, Workflow } from 'lucide-react'

const github = 'https://github.com/x13-4zur3'
const email = 'xie.4zur3@hotmail.com'
const projects = [
  { title: 'Productivity', type: 'Web app', description: 'A daily journal and to-do list in one place, for planning the day and reflecting on it afterward.', tags: ['JavaScript', 'UX'], repo: 'productivity', icon: ListTodo, color: 'lime' },
  { title: 'Community Website', type: 'Community platform', description: 'A responsive website that helps visitors find information about a Nepali community.', tags: ['Next.js', 'TypeScript', 'Tailwind CSS'], repo: 'communitywebsite', icon: Users, color: 'lilac' },
  { title: 'Chinese-spy', type: 'Discord bot', description: 'A Python bot that combines virtual-chip games with moderation, slash commands, and server logging.', tags: ['Python', 'Discord.py', 'SQLite'], repo: 'Chinese-spy', icon: Terminal, color: 'blue' },
  { title: 'Content Aggregator', type: 'Data automation', description: 'Python workflows that collect online content from multiple sources and transform it into a centralized dataset.', tags: ['Python', 'Automation', 'Data'], icon: Workflow, color: 'blue' },
  { title: 'Flask + MongoDB API', type: 'Backend', description: 'A REST API with Flask endpoints and MongoDB persistence.', tags: ['Flask', 'MongoDB', 'REST'], icon: Database, color: 'lime' },
  { title: 'Analytics Dashboard', type: 'Data visualization', description: 'Processed datasets with Pandas and used Matplotlib charts to turn the results into reports.', tags: ['Python', 'Pandas', 'Matplotlib'], icon: Layers, color: 'lilac' },
]

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="wrap header" id="top">
        <a className="brand" href="#top"><span aria-hidden="true">A</span> Azure <small>(x13)</small></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="github" href={github}><GitBranch size={18} aria-hidden="true" /> GitHub</a>
      </header>

      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="intro">
          <div className="hero-copy">
            <p className="label location"><MapPin size={16} aria-hidden="true" /> Ottawa, Canada</p>
            <h1 id="intro">Software <em>developer.</em></h1>
            <p className="intro">I’m Azure (x13). I build web apps, backend services, and Python tools that make everyday tasks easier.</p>
            <div className="actions">
              <a className="button primary" href="#work">Explore my work</a>
              <a className="button" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /> Email me</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-window">
              <div className="art-header"><i /><i /><i /></div>
              <div className="art-content">
                <span className="art-glyph">⌘</span>
                <div className="art-lines"><i /><i /><i /><i /><i /></div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Selected work</h2>
            <a href={github}>All repositories on GitHub</a>
          </div>
          <div className="projects">
            {projects.map(({ title, type, description, tags, repo, icon: Icon, color }) => (
              <article className="project" key={title}>
                <div className={`project-icon ${color}`}><Icon size={24} aria-hidden="true" /></div>
                <p className="label">{type}</p>
                <h3>{title}</h3>
                <p className="description">{description}</p>
                <ul className="tags" aria-label="Technologies">
                  {tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
                {repo && <a className="project-link" href={`${github}/${repo}`} aria-label={`View ${title} on GitHub`}><GitBranch size={16} aria-hidden="true" /> View repository</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div>
            <p>I’m an Ottawa-based developer and a 2025 graduate of Loyalist College’s Computer Systems Technician program. My work spans web applications, REST APIs, automation, and data visualization.</p>
            <p>I work with TypeScript, Next.js, and Python, and I’ve used MongoDB, SQLite, AWS, and Microsoft Azure.</p>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>I’m open to internships, junior developer roles, and freelance projects.</p>
          </div>
          <a className="button primary" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /> {email}</a>
        </section>
      </main>
      <footer className="wrap footer">
        <span>Azure (x13) · Ottawa, Canada</span>
        <a href="#top">Back to top</a>
      </footer>
    </>
  )
}
