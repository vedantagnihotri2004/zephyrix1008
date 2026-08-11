import { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import './Home.css';

// Seasonal decoration — Monsoon: subtle botanical lines
function MonsoonMark() {
  return (
    <svg className="seasonal-mark" width="120" height="80" viewBox="0 0 120 80" fill="none" aria-hidden="true">
      <path d="M10 70 Q30 20 60 40 Q90 60 110 10" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="3 5" />
      <path d="M20 75 Q50 35 80 55 Q100 65 115 25" stroke="currentColor" strokeWidth="0.7" fill="none" strokeDasharray="2 6" />
      <circle cx="60" cy="40" r="3" fill="currentColor" opacity="0.4" />
      <circle cx="30" cy="52" r="2" fill="currentColor" opacity="0.25" />
      <circle cx="90" cy="28" r="2" fill="currentColor" opacity="0.25" />
    </svg>
  );
}

export default function Home({ navigate }) {
  const heroRef = useRef(null);
  const {
    user,
    isAuthenticated,
    cart,
    wishlist,
    orders,
    addToCart,
    removeFromCart,
    toggleWishlist,
    placeOrder,
    setAuthModalOpen,
  } = useAuth();

  const formatINR = (value) =>
    typeof value === 'number'
      ? value.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
      : value;

  const LAUNCH_DISCOUNT = 0.5;
  const launchOfferLabel = 'Launch tomorrow — 50% off on all available plans';

  const pricingPlans = [
    {
      name: 'Launch',
      price: 149000,
      description: 'A launch-ready website that feels crisp, clear, and conversion focused.',
      features: ['Responsive design', '3–5 core pages', 'On-page SEO basics', 'Launch support'],
      featured: false,
    },
    {
      name: 'Growth',
      price: 325000,
      description: 'A stronger digital presence with custom flows, content structure, and polish.',
      features: ['Custom UI sections', 'CMS-ready setup', 'Analytics integration', 'Priority refinement'],
      featured: true,
    },
    {
      name: 'Scale',
      price: 'Custom',
      description: 'A product-grade platform for teams needing deeper systems and ongoing support.',
      features: ['Full-stack features', 'Automation & integrations', 'Roadmap planning', 'Dedicated collaboration'],
      featured: false,
    },
  ];

  const storefrontProducts = [
    {
      id: 'launch-kit',
      name: 'Launch Kit',
      price: 24900,
      description: 'A crisp one-page service package for founders who need momentum fast.',
      tag: 'Starter',
    },
    {
      id: 'growth-suite',
      name: 'Growth Suite',
      price: 64900,
      description: 'A richer experience with custom flows, onboarding, and analytics.',
      tag: 'Popular',
    },
    {
      id: 'scale-platform',
      name: 'Scale Platform',
      price: 142000,
      description: 'A full digital operating layer for teams that need systems, automations, and support.',
      tag: 'Advanced',
    },
  ];

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([e]) => e.target.classList.toggle('visible', e.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page home-page">

      {/* ── HERO ── */}
      <section className="hero" ref={heroRef}>
        <div className="container hero-inner">
          <div className="hero-meta">
            <span className="t-mono">Est. 2026</span>
            <span className="hero-meta-sep">·</span>
            <span className="t-mono">Agra, India</span>
            <MonsoonMark />
          </div>

          <h1 className="hero-headline">
            <span className="hero-line-1">BUILDING</span>
            <span className="hero-line-2">WHAT COMES<span className="hero-accent"> NEXT.</span></span>
          </h1>

          <div className="hero-content-row">
            <p className="hero-subtext">
              Zephyrix is an independent technology studio exploring software,
              AI, digital products and future computing. We are young, serious,
              and building toward something much bigger.
            </p>

            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => navigate('projects')}>
                Explore our work
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
              <button className="btn btn-secondary" onClick={() => navigate('contact')}>
                Work with us
              </button>
            </div>
          </div>

          {/* Technical annotation */}
          <div className="hero-annotation">
            <span className="t-mono" style={{ fontSize: '0.68rem' }}>v0.1 · monsoon build · 2026</span>
          </div>
        </div>

        {/* Decorative grid rule */}
        <div className="hero-rule-grid" aria-hidden="true">
          <div className="hero-rule-v"></div>
          <div className="hero-rule-v"></div>
          <div className="hero-rule-v"></div>
        </div>
      </section>

      {/* ── WHAT IS ZEPHYRIX ── */}
      <section className="section what-section">
        <div className="container">
          <div className="rule" style={{ marginBottom: 'var(--space-10)' }}></div>

          <div className="what-grid">
            <div className="what-left">
              <div className="section-label">
                <span className="section-label-num">01</span>
                <span className="section-label-text">About</span>
              </div>
              <h2 className="t-headline">What is<br />Zephyrix?</h2>
            </div>

            <div className="what-right">
              <p className="t-body-lg" style={{ marginBottom: 'var(--space-5)' }}>
                Zephyrix is a technology company founded by a student engineer with a straightforward belief: that good software changes what is possible.
              </p>
              <p className="t-body-lg" style={{ marginBottom: 'var(--space-5)' }}>
                We are not a billion-dollar corporation. We are a small team with large ambitions — building software, exploring artificial intelligence, contributing to open-source, and working with real clients through Zephyrix Studio.
              </p>
              <p className="t-body" style={{ color: 'var(--text-tertiary)' }}>
                Born in India. Built for the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE BUILD ── */}
      <section className="section build-section" style={{ background: 'var(--ivory-dark)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: 'var(--space-8)' }}>
            <span className="section-label-num">02</span>
            <span className="section-label-text">Disciplines</span>
          </div>

          <h2 className="t-headline" style={{ marginBottom: 'var(--space-10)' }}>What we build</h2>

          <div className="build-grid">
            {[
              {
                num: '01',
                title: 'Software',
                desc: 'Functional, precise web applications and tools that solve actual problems. No over-engineered abstractions.',
              },
              {
                num: '02',
                title: 'Artificial Intelligence',
                desc: 'Systems that use language models, computer vision, and machine learning to do things humans cannot do at scale.',
              },
              {
                num: '03',
                title: 'Digital Products',
                desc: 'Products with thought-through interfaces, clear user flows, and engineering behind every interaction.',
              },
              {
                num: '04',
                title: 'Developer Tools',
                desc: 'Utilities that make other engineers more effective. Infrastructure, automation, and open-source contributions.',
              },
              {
                num: '05',
                title: 'Future Computing',
                desc: 'Long-term research into operating systems, HCI, and what personal computing could become next.',
              },
            ].map((item) => (
              <div key={item.num} className="build-item">
                <span className="build-num t-mono">{item.num}</span>
                <div className="build-rule"></div>
                <h3 className="build-title">{item.title}</h3>
                <p className="t-body">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="section pricing-section">
        <div className="container">
          <div className="pricing-header">
            <div className="section-label">
              <span className="section-label-num">03</span>
              <span className="section-label-text">Pricing</span>
            </div>
            <h2 className="t-headline">Clear INR pricing for launch-ready web services.</h2>
            <p className="t-body-lg pricing-intro">
              From single-page launches to product-ready platforms, we structure our work so you can move forward with confidence.
            </p>
            <div className="pricing-notice">{launchOfferLabel}</div>
          </div>

          <div className="pricing-grid">
            {pricingPlans.map((plan) => {
              const hasDiscount = typeof plan.price === 'number';
              const discountedPrice = hasDiscount ? plan.price * (1 - LAUNCH_DISCOUNT) : null;
              return (
                <article key={plan.name} className={`pricing-card ${plan.featured ? 'pricing-card-featured' : ''}`}>
                  {plan.featured && <span className="pricing-badge">Most chosen</span>}
                  <h3 className="pricing-title">{plan.name}</h3>
                  {hasDiscount ? (
                    <div className="pricing-price-row">
                      <p className="pricing-price">{formatINR(discountedPrice)}</p>
                      <p className="pricing-price-old">{formatINR(plan.price)}</p>
                    </div>
                  ) : (
                    <p className="pricing-price">{plan.price}</p>
                  )}
                  <p className="pricing-description">{plan.description}</p>
                  <ul className="pricing-features">
                    {plan.features.map((feature) => (
                      <li key={feature} className="pricing-feature">{feature}</li>
                    ))}
                  </ul>
                  <button className={`btn ${plan.featured ? 'btn-accent' : 'btn-secondary'}`} onClick={() => navigate('contact')}>
                    Book a call
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CUSTOMER PORTAL ── */}
      <section className="section storefront-section">
        <div className="container">
          <div className="section-label" style={{ marginBottom: 'var(--space-6)' }}>
            <span className="section-label-num">04</span>
            <span className="section-label-text">Customer Portal</span>
          </div>

          <div className="storefront-grid">
            <div className="storefront-card storefront-summary">
              <h2 className="t-headline">Login, profile, cart, wishlist, and orders in one place.</h2>
              <p className="t-body-lg" style={{ marginBottom: 'var(--space-5)' }}>
                We’ve bundled the essentials of an ecommerce experience into a simple account panel so clients can manage services, saved items, and orders from a single experience.
              </p>

              <div className="storefront-stats">
                <div>
                  <span className="t-mono">Wishlist</span>
                  <strong>{wishlistCount}</strong>
                </div>
                <div>
                  <span className="t-mono">Cart</span>
                  <strong>{cartCount}</strong>
                </div>
                <div>
                  <span className="t-mono">Orders</span>
                  <strong>{orders.length}</strong>
                </div>
              </div>

              {!isAuthenticated ? (
                <button className="btn btn-primary" onClick={() => setAuthModalOpen(true)}>
                  Open login / profile
                </button>
              ) : (
                <div className="storefront-profile-box">
                  <div>
                    <p className="t-label">Signed in as</p>
                    <h3>{user?.name}</h3>
                    <p className="t-body" style={{ color: 'var(--text-secondary)' }}>{user?.company}</p>
                  </div>
                  <button className="btn btn-secondary" onClick={() => setAuthModalOpen(true)}>
                    View profile
                  </button>
                </div>
              )}
            </div>

            <div className="storefront-card storefront-products">
              <div className="storefront-products-header">
                <h3 className="pricing-title">Shop services</h3>
                <button className="btn btn-ghost" onClick={() => setAuthModalOpen(true)}>
                  {isAuthenticated ? 'Account' : 'Login'}
                </button>
              </div>

              <div className="storefront-product-list">
                {storefrontProducts.map((product) => {
                  const saved = wishlist.some((item) => item.id === product.id);
                  return (
                    <div key={product.id} className="storefront-product-item">
                      <div>
                        <div className="storefront-tag">{product.tag}</div>
                        <h4>{product.name}</h4>
                        <p>{product.description}</p>
                      </div>
                      <div className="storefront-product-actions">
                        <span className="storefront-price">{formatINR(product.price * (1 - LAUNCH_DISCOUNT))}</span>
                        <span className="storefront-price-old">{formatINR(product.price)}</span>
                        <div className="storefront-action-row">
                          <button className="btn btn-secondary" onClick={() => toggleWishlist(product)}>
                            {saved ? 'Saved' : 'Wishlist'}
                          </button>
                          <button className="btn btn-primary" onClick={() => addToCart(product)}>
                            Add to cart
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="storefront-cart-panel">
                <div className="storefront-cart-header">
                  <h4>Cart</h4>
                  <span>{cartCount} items</span>
                </div>

                {cart.length === 0 ? (
                  <p className="t-body" style={{ color: 'var(--text-secondary)' }}>Your cart is ready for your next service package.</p>
                ) : (
                  <div className="storefront-cart-items">
                    {cart.map((item) => (
                      <div key={item.id} className="storefront-cart-item">
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.quantity} × {formatINR(item.price)}</p>
                        </div>
                        <button className="storefront-remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    ))}
                  </div>
                )}

                <button className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }} onClick={() => placeOrder()}>
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SELECTED PROJECTS ── */}
      <section className="section projects-section">
        <div className="container">
          <div className="projects-header">
            <div>
              <div className="section-label">
                <span className="section-label-num">05</span>
                <span className="section-label-text">Work</span>
              </div>
              <h2 className="t-headline">Selected projects</h2>
            </div>
            <button className="btn btn-ghost" onClick={() => navigate('projects')}>
              View all work →
            </button>
          </div>

          <div className="project-index">
            {[
              {
                num: '01',
                name: 'GauSanskrti',
                cat: 'AI + Web Platform',
                year: '2026',
                tags: ['AI', 'Full-Stack'],
                desc: 'A digital platform preserving and cataloguing indigenous Indian cattle breeds using AI-assisted identification and community documentation.',
                status: 'Live',
              },
              {
                num: '02',
                name: 'Bovify',
                cat: 'Computer Vision',
                year: '2026',
                tags: ['AI', 'Mobile'],
                desc: 'A computer vision application for real-time bovine health monitoring and breed identification using on-device machine learning.',
                status: 'In Development',
              },
              {
                num: '03',
                name: 'Smart Attendance',
                cat: 'EdTech · Automation',
                year: '2026',
                tags: ['Web', 'EdTech'],
                desc: 'A facial-recognition powered automated attendance system designed for academic institutions with real-time reporting.',
                status: 'Live',
              },
            ].map((proj) => (
              <div key={proj.num} className="project-row" role="article">
                <div className="project-row-left">
                  <span className="project-num t-mono">{proj.num}</span>
                  <div>
                    <div className="project-row-name">{proj.name}</div>
                    <div className="project-row-cat t-mono" style={{ fontSize: '0.75rem', marginTop: '3px' }}>{proj.cat} · {proj.year}</div>
                  </div>
                </div>
                <div className="project-row-desc t-body" style={{ flex: 1 }}>{proj.desc}</div>
                <div className="project-row-right">
                  <span className={`badge ${proj.status === 'Live' ? 'badge-accent' : 'badge-stone'}`}>
                    {proj.status === 'Live' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }}></span>}
                    {proj.status}
                  </span>
                  <div className="project-tags">
                    {proj.tags.map(t => <span key={t} className="badge badge-stone" style={{ fontSize: '0.68rem' }}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY ── */}
      <section className="section community-home-section" style={{ background: 'var(--surface-dark)', color: 'var(--text-on-dark)' }}>
        <div className="container">
          <div className="community-home-grid">
            <div>
              <div className="section-label" style={{ '--text-label': 'var(--accent-light)' }}>
                <span className="section-label-num" style={{ color: 'var(--accent-light)' }}>06</span>
                <span className="section-label-text" style={{ color: 'rgba(255,255,255,0.35)' }}>Community</span>
              </div>
              <h2 className="t-headline" style={{ color: 'var(--text-on-dark)', marginBottom: 'var(--space-5)' }}>
                Build with us.
              </h2>
              <p className="t-body-lg" style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 'var(--space-6)', maxWidth: '380px' }}>
                Zephyrix Community is an open space for students, engineers, and designers to collaborate on real projects, build publicly, and grow together.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <button className="btn btn-accent" onClick={() => navigate('community')}>Join the Community</button>
                <button className="btn btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)' }} onClick={() => navigate('projects')}>Explore Projects</button>
              </div>
            </div>

            <div className="community-stats">
              {[
                { val: 'Open', label: 'Membership — No cost' },
                { val: '∞', label: 'Projects to contribute to' },
                { val: 'Real', label: 'GitHub contributions' },
                { val: 'Public', label: 'Recognition profile' },
              ].map((s, i) => (
                <div key={i} className="community-stat-item">
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 600, color: 'var(--text-on-dark)', marginBottom: '4px' }}>{s.val}</div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FUTURE DIRECTION ── */}
      <section className="section future-section">
        <div className="container">
          <div className="section-label" style={{ marginBottom: 'var(--space-8)' }}>
            <span className="section-label-num">07</span>
            <span className="section-label-text">Future Direction</span>
          </div>

          <div className="future-grid">
            <div className="future-text">
              <h2 className="t-headline" style={{ marginBottom: 'var(--space-5)' }}>
                Beyond today's software.
              </h2>
              <p className="t-body-lg" style={{ marginBottom: 'var(--space-4)' }}>
                Zephyrix is exploring what personal computing could become next. This is early, honest research — not a product announcement.
              </p>
              <p className="t-body">
                We are interested in operating systems, human-computer interaction, AI systems, and developer tooling at a foundational level. Zephyrix Labs is where these experiments live.
              </p>
            </div>

            <div className="future-areas">
              {[
                { label: 'Operating Systems', note: 'Research stage' },
                { label: 'Developer Tools', note: 'Active exploration' },
                { label: 'AI Systems', note: 'In progress' },
                { label: 'Human-Computer Interaction', note: 'Research stage' },
              ].map((area) => (
                <div key={area.label} className="future-area-item">
                  <span className="future-area-label">{area.label}</span>
                  <span className="t-mono" style={{ fontSize: '0.7rem', color: 'var(--stone-light)' }}>{area.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section cta-section" style={{ background: 'var(--accent-faint)', borderTop: '1px solid var(--accent-light)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="t-mono" style={{ marginBottom: 'var(--space-4)', color: 'var(--accent)' }}>— Let's build together —</p>
          <h2 className="t-headline" style={{ marginBottom: 'var(--space-5)' }}>
            Have something worth building?
          </h2>
          <p className="t-body-lg" style={{ marginBottom: 'var(--space-8)', maxWidth: '480px', margin: '0 auto var(--space-8)' }}>
            Whether you're a startup, a student team, or someone with a problem that needs solving — we'd like to hear about it.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('contact')} style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
            Start the conversation
          </button>
        </div>
      </section>

    </div>
  );
}
