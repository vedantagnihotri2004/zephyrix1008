import './Studio.css';

const services = [
  {
    num: '01',
    title: 'Web Development',
    tagline: 'Precise, fast, well-engineered websites',
    desc: 'We build performant websites and web applications from the ground up. Every line of code is deliberate — no unnecessary dependencies, no bloated templates.',
    solves: 'Slow, outdated, or hard-to-maintain websites',
    builds: 'Marketing sites, product pages, internal tools',
  },
  {
    num: '02',
    title: 'Full-Stack Applications',
    tagline: 'End-to-end product engineering',
    desc: 'From database schema to user interface, we architect and build complete applications. We handle authentication, data modelling, APIs, and front-end engineering.',
    solves: 'Products that need to actually work at scale',
    builds: 'SaaS platforms, dashboards, admin systems',
  },
  {
    num: '03',
    title: 'AI Integration',
    tagline: 'Practical AI for real products',
    desc: 'We integrate language models, vision models, and AI pipelines into your existing product or build new AI-first applications from scratch.',
    solves: 'Manual repetitive work that could be automated',
    builds: 'Document processors, classification tools, assistants',
  },
  {
    num: '04',
    title: 'Automation',
    tagline: 'Make your workflow work for you',
    desc: 'We automate the processes that consume time without creating value. Data pipelines, notification systems, workflow orchestration.',
    solves: 'Repetitive human tasks across systems',
    builds: 'Custom automations, data pipelines, integrations',
  },
  {
    num: '05',
    title: 'UI/UX Engineering',
    tagline: 'Interfaces that feel inevitable',
    desc: 'We design and build interfaces that are clear, usable, and well-considered. The focus is always on the person using the product.',
    solves: 'Interfaces that confuse or frustrate users',
    builds: 'Design systems, component libraries, product interfaces',
  },
  {
    num: '06',
    title: 'Technical Prototyping',
    tagline: 'From idea to working proof',
    desc: 'Before you invest in full engineering, you need to know if the concept works. We build working prototypes quickly and accurately.',
    solves: 'Unvalidated assumptions and expensive misfires',
    builds: 'Proof-of-concept demos, functional prototypes',
  },
];

const processSteps = [
  { id: 'DISCOVER', desc: 'We understand your problem, your users, and what success looks like before we write a single line.' },
  { id: 'DESIGN', desc: 'We map the system, create flows and wireframes, and establish the technical approach.' },
  { id: 'BUILD', desc: 'Focused engineering sprints with regular updates. You see progress — not just promises.' },
  { id: 'TEST', desc: 'We test against real conditions and real user flows, not just ideal scenarios.' },
  { id: 'DEPLOY', desc: 'We handle deployment, monitoring, and the release. Nothing ships broken.' },
  { id: 'IMPROVE', desc: 'After launch, we analyse, listen, and iterate. Products improve over time.' },
];

export default function Studio({ navigate }) {
  return (
    <div className="page studio-page">

      {/* ── HEADER ── */}
      <section className="section studio-hero">
        <div className="container">
          <div className="section-label">
            <span className="section-label-num">02</span>
            <span className="section-label-text">Studio</span>
          </div>
          <div className="studio-hero-grid">
            <div>
              <h1 className="t-headline" style={{ marginBottom: 'var(--space-5)' }}>
                We work with people who have problems worth solving.
              </h1>
            </div>
            <div>
              <p className="t-body-lg" style={{ marginBottom: 'var(--space-4)' }}>
                Zephyrix Studio is the commercial side of Zephyrix. We take on selected client projects — building software, integrating AI, and engineering digital products that actually work.
              </p>
              <p className="t-body" style={{ marginBottom: 'var(--space-6)' }}>
                We work with startups, businesses, organizations, creators, and student teams. Project size matters less than project quality.
              </p>
              <button className="btn btn-primary" onClick={() => navigate('contact')}>
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="rule" style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}></div>

      {/* ── SERVICES ── */}
      <section className="section">
        <div className="container">
          <div className="section-label" style={{ marginBottom: 'var(--space-8)' }}>
            <span className="section-label-num">—</span>
            <span className="section-label-text">Services</span>
          </div>

          <h2 className="t-title" style={{ marginBottom: 'var(--space-10)' }}>What we offer</h2>

          <div className="services-list">
            {services.map((s, i) => (
              <div key={s.num} className="service-item">
                <div className="service-header">
                  <span className="t-mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>{s.num}</span>
                  <h3 className="service-title">{s.title}</h3>
                  <span className="service-tagline t-mono">{s.tagline}</span>
                </div>
                <div className="service-body">
                  <p className="t-body" style={{ marginBottom: 'var(--space-4)' }}>{s.desc}</p>
                  <div className="service-meta">
                    <div>
                      <span className="t-label" style={{ display: 'block', marginBottom: '4px', fontSize: '0.65rem' }}>Solves</span>
                      <span className="t-body" style={{ fontSize: '0.85rem' }}>{s.solves}</span>
                    </div>
                    <div>
                      <span className="t-label" style={{ display: 'block', marginBottom: '4px', fontSize: '0.65rem' }}>We build</span>
                      <span className="t-body" style={{ fontSize: '0.85rem' }}>{s.builds}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section process-section" style={{ background: 'var(--ivory-dark)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: 'var(--space-8)' }}>
            <span className="section-label-num">—</span>
            <span className="section-label-text">Process</span>
          </div>

          <h2 className="t-title" style={{ marginBottom: 'var(--space-10)' }}>How we work</h2>

          <div className="process-row">
            {processSteps.map((step, i) => (
              <div key={step.id} className="process-step">
                <div className="process-step-id">{step.id}</div>
                {i < processSteps.length - 1 && (
                  <div className="process-arrow">→</div>
                )}
                <p className="process-step-desc t-body" style={{ fontSize: '0.85rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO WE WORK WITH ── */}
      <section className="section">
        <div className="container">
          <div className="studio-who-grid">
            <div>
              <div className="section-label" style={{ marginBottom: 'var(--space-6)' }}>
                <span className="section-label-num">—</span>
                <span className="section-label-text">Who we work with</span>
              </div>
              <h2 className="t-title" style={{ marginBottom: 'var(--space-5)' }}>
                We are selective about the projects we take on.
              </h2>
              <p className="t-body-lg">
                Not because we're exclusive — because focused attention produces better results than spreading thin across too many commitments.
              </p>
            </div>

            <div className="who-list">
              {[
                { type: 'Startups', note: 'Early stage to growth' },
                { type: 'Businesses', note: 'Digitisation and modernisation' },
                { type: 'Creators', note: 'Tools for making things' },
                { type: 'Organizations', note: 'Non-profit and institutional' },
                { type: 'Student Teams', note: 'Projects with potential' },
              ].map(w => (
                <div key={w.type} className="who-item">
                  <span className="who-type">{w.type}</span>
                  <span className="t-mono" style={{ fontSize: '0.72rem', color: 'var(--stone-light)' }}>{w.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section studio-cta-section" style={{ background: 'var(--surface-dark)', color: 'var(--text-on-dark)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-6)' }}>
          <div>
            <p className="t-mono" style={{ color: 'rgba(255,255,255,0.35)', marginBottom: 'var(--space-3)' }}>Ready to build?</p>
            <h2 className="t-title" style={{ color: 'var(--text-on-dark)' }}>
              Start a project with Zephyrix Studio.
            </h2>
          </div>
          <button className="btn btn-accent" onClick={() => navigate('contact')} style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
            Get in touch →
          </button>
        </div>
      </section>

    </div>
  );
}
