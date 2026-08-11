import './Community.css';

const memberBenefits = [
  {
    icon: '◈',
    title: 'Real GitHub contributions',
    desc: 'Contribute to active Zephyrix repositories. Your commits exist on your GitHub profile forever.',
  },
  {
    icon: '◎',
    title: 'Mentorship from founders',
    desc: 'Direct access to the people building Zephyrix. Learn by doing alongside them.',
  },
  {
    icon: '◇',
    title: 'Public recognition profile',
    desc: 'A Zephyrix contributor page crediting your work publicly. Documentation that follows you.',
  },
  {
    icon: '△',
    title: 'Build your own projects',
    desc: 'Launch personal projects under the Zephyrix umbrella. Get real users, feedback, and infrastructure support.',
  },
  {
    icon: '○',
    title: 'Engineering culture',
    desc: 'A space that values precision, curiosity, and doing things properly over doing things fast.',
  },
  {
    icon: '□',
    title: 'Open forever',
    desc: 'No fees, no tiers, no premium paywalls. Zephyrix Community is and will remain entirely free.',
  },
];

const openRoles = [
  {
    role: 'Frontend Engineer',
    domain: 'Web',
    detail: 'React, CSS, TypeScript',
    commitment: 'Part-time · Remote',
  },
  {
    role: 'AI/ML Engineer',
    domain: 'AI',
    detail: 'PyTorch, Python, Computer Vision',
    commitment: 'Part-time · Remote',
  },
  {
    role: 'Backend Engineer',
    domain: 'Web',
    detail: 'Node.js, Python, Databases',
    commitment: 'Part-time · Remote',
  },
  {
    role: 'Mobile Engineer',
    domain: 'Mobile',
    detail: 'React Native, Flutter',
    commitment: 'Part-time · Remote',
  },
  {
    role: 'Technical Writer',
    domain: 'Docs',
    detail: 'Documentation, tutorials, guides',
    commitment: 'Flexible · Remote',
  },
  {
    role: 'UI/UX Designer',
    domain: 'Design',
    detail: 'Figma, product design, systems',
    commitment: 'Part-time · Remote',
  },
];

export default function Community({ navigate }) {
  return (
    <div className="page community-page">

      {/* ── HEADER ── */}
      <section className="section community-hero">
        <div className="container">
          <div className="section-label">
            <span className="section-label-num">04</span>
            <span className="section-label-text">Community</span>
          </div>

          <div className="community-hero-layout">
            <div className="community-hero-text">
              <h1 className="t-headline" style={{ marginBottom: 'var(--space-5)' }}>
                Build in public.<br />Grow together.
              </h1>
              <p className="t-body-lg" style={{ marginBottom: 'var(--space-4)', maxWidth: '460px' }}>
                Zephyrix Community is an open space for engineers, designers, and builders to contribute to real projects, develop their skills, and build a public track record.
              </p>
              <p className="t-body" style={{ marginBottom: 'var(--space-6)', maxWidth: '460px' }}>
                We are students, engineers, and curious people who believe in making things seriously. We work on actual code. We ship real products. And we do it in the open.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <a href="mailto:community@zephyrix.dev" className="btn btn-primary">
                  Apply to Join
                </a>
                <button className="btn btn-secondary" onClick={() => navigate('projects')}>
                  See what we're building
                </button>
              </div>
            </div>

            <div className="community-hero-aside">
              <div className="community-signal">
                <div className="community-signal-header">
                  <span className="t-label" style={{ fontSize: '0.65rem' }}>Community Signal</span>
                  <span className="community-signal-live">
                    <span className="live-dot"></span>
                    <span className="t-mono" style={{ fontSize: '0.65rem' }}>Active</span>
                  </span>
                </div>
                {[
                  { label: 'Status', value: 'Open for contributions' },
                  { label: 'Membership', value: 'Free forever' },
                  { label: 'Format', value: 'Remote, async-first' },
                  { label: 'Audience', value: 'Students + engineers' },
                  { label: 'Founded', value: 'August 2026' },
                ].map(item => (
                  <div key={item.label} className="community-signal-row">
                    <span className="t-mono" style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>{item.label}</span>
                    <span className="t-body" style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rule" style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}></div>

      {/* ── WHY JOIN ── */}
      <section className="section">
        <div className="container">
          <div className="section-label" style={{ marginBottom: 'var(--space-8)' }}>
            <span className="section-label-num">—</span>
            <span className="section-label-text">Why Join</span>
          </div>

          <h2 className="t-title" style={{ marginBottom: 'var(--space-10)' }}>
            What you get from being here.
          </h2>

          <div className="benefits-grid">
            {memberBenefits.map((b) => (
              <div key={b.title} className="benefit-card">
                <div className="benefit-icon">{b.icon}</div>
                <h3 className="benefit-title">{b.title}</h3>
                <p className="t-body" style={{ fontSize: '0.9rem' }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPEN ROLES ── */}
      <section className="section" style={{ background: 'var(--ivory-dark)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: 'var(--space-8)' }}>
            <span className="section-label-num">—</span>
            <span className="section-label-text">Open Roles</span>
          </div>

          <div className="roles-header">
            <h2 className="t-title">What we're looking for.</h2>
            <p className="t-body" style={{ maxWidth: '380px', color: 'var(--text-secondary)' }}>
              These are community roles — unpaid contributions to shared projects that build your skills and portfolio. No experience required, only genuine interest.
            </p>
          </div>

          <div className="roles-list">
            {openRoles.map((r) => (
              <div key={r.role} className="role-item">
                <div className="role-left">
                  <h3 className="role-name">{r.role}</h3>
                  <span className="badge badge-accent" style={{ fontSize: '0.68rem' }}>{r.domain}</span>
                </div>
                <div className="role-detail t-mono" style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{r.detail}</div>
                <div className="t-mono" style={{ fontSize: '0.75rem', color: 'var(--stone-light)' }}>{r.commitment}</div>
                <div>
                  <a
                    href={`mailto:techzephyrix@gmail.com?subject=Application: ${r.role}`}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.9rem' }}
                  >
                    Apply
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE BELIEVE ── */}
      <section className="section community-values-section">
        <div className="container">
          <div className="community-values-grid">
            <div>
              <div className="section-label" style={{ marginBottom: 'var(--space-5)' }}>
                <span className="section-label-num">—</span>
                <span className="section-label-text">Our Values</span>
              </div>
              <h2 className="t-title" style={{ marginBottom: 'var(--space-5)' }}>
                What we believe<br />about building.
              </h2>
              <p className="t-body" style={{ color: 'var(--text-secondary)' }}>
                The culture of a community is shaped by what it values. Here are ours.
              </p>
            </div>

            <div className="values-list">
              {[
                { val: 'Ship things.', note: 'Working software matters more than perfect planning.' },
                { val: 'Be honest.', note: 'About what you know, what you don\'t, and what you\'re working on.' },
                { val: 'Quality over quantity.', note: 'One good piece of work beats ten average ones.' },
                { val: 'Learn by doing.', note: 'The best way to understand something is to build it.' },
                { val: 'Credit people properly.', note: 'If someone helped you, say so. Always.' },
              ].map(v => (
                <div key={v.val} className="value-row">
                  <span className="value-text">{v.val}</span>
                  <span className="t-body" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{v.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── JOIN CTA ── */}
      <section className="section" style={{ background: 'var(--surface-dark)', color: 'var(--text-on-dark)', textAlign: 'center' }}>
        <div className="container">
          <div style={{ maxWidth: '520px', margin: '0 auto' }}>
            <p className="t-mono" style={{ color: 'rgba(255,255,255,0.35)', marginBottom: 'var(--space-4)' }}>— Open membership —</p>
            <h2 className="t-title" style={{ color: 'var(--text-on-dark)', marginBottom: 'var(--space-5)' }}>
              Ready to start building?
            </h2>
            <p className="t-body" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 'var(--space-6)' }}>
              Send us an email introducing yourself. Tell us what you build, what you want to learn, and what you'd like to work on.
            </p>
            <a href="mailto:techzephyrix@gmail.com?subject=Community Application" className="btn btn-accent" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
              community@zephyrix.dev
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
