import { useState } from 'react';
import './Contact.css';

const API_BASE = 'http://localhost:5001/api';

const CHANNELS = [
  {
    type: 'Project Inquiry',
    desc: 'You have a software, AI, or product project you want to build.',
    email: 'techzephyrix@gmail.com',
    action: 'Start a project',
    hint: 'Describe what you want to build, your timeline, and your budget.',
  },
  {
    type: 'Community',
    desc: 'You want to join the Zephyrix Community and contribute to open projects.',
    email: 'techzephyrix@gmail.com',
    action: 'Join the community',
    hint: 'Tell us who you are, what you build, and what you\'d like to work on.',
  },
  {
    type: 'Press & Media',
    desc: 'You\'re a journalist, creator, or publication looking to feature Zephyrix.',
    email: 'techzephyrix@gmail.com',
    action: 'Press inquiry',
    hint: 'Include your publication, the angle, and your deadline.',
  },
  {
    type: 'General',
    desc: 'Anything else — partnerships, ideas, feedback, questions.',
    email: 'techzephyrix@gmail.com',
    action: 'Say hello',
    hint: 'We read every message and reply to the interesting ones.',
  },
];

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', type: 'Project Inquiry', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'sent' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setStatus('sending');

    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send message.');
      }

      setStatus('sent');
    } catch (error) {
      setErrorMessage(error.message || 'Unable to send message.');
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="contact-form-success">
        <div className="success-icon">✓</div>
        <h3 className="t-title" style={{ marginBottom: 'var(--space-3)' }}>Message received.</h3>
        <p className="t-body">
          We saved your message and will review it shortly. If it's urgent, email us directly at <a href="mailto:hello@zephyrix.dev" style={{ color: 'var(--accent)' }}>hello@zephyrix.dev</a>.
        </p>
        <button className="btn btn-secondary" style={{ marginTop: 'var(--space-5)' }} onClick={() => {
          setForm({ name: '', email: '', type: 'Project Inquiry', message: '' });
          setStatus(null);
        }}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-field">
          <label className="form-label" htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            className="form-input"
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={e => set('name', e.target.value)}
            autoComplete="name"
          />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            className="form-input"
            type="email"
            required
            placeholder="your@email.com"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="form-field">
        <label className="form-label">Inquiry type</label>
        <div className="form-type-grid" role="group" aria-label="Select inquiry type">
          {CHANNELS.map(c => (
            <button
              type="button"
              key={c.type}
              className={`form-type-btn ${form.type === c.type ? 'active' : ''}`}
              onClick={() => set('type', c.type)}
              aria-pressed={form.type === c.type}
            >
              {c.type}
            </button>
          ))}
        </div>
        <p className="form-hint">
          {CHANNELS.find(c => c.type === form.type)?.hint}
        </p>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          className="form-textarea"
          required
          rows={6}
          placeholder="Describe what you're building, what you need, or what you want to talk about..."
          value={form.message}
          onChange={e => set('message', e.target.value)}
        />
      </div>

      {errorMessage ? (
        <div className="contact-form-error" style={{ marginBottom: 'var(--space-4)', color: 'var(--danger)' }}>
          {errorMessage}
        </div>
      ) : null}

      <div className="form-footer">
        <p className="t-mono" style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>
          This submits to {CHANNELS.find(c => c.type === form.type)?.email}
        </p>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === 'sending' || !form.name || !form.email || !form.message}
          style={{ opacity: status === 'sending' ? 0.7 : 1 }}
        >
          {status === 'sending' ? 'Sending...' : 'Send message →'}
        </button>
      </div>
    </form>
  );
}

export default function Contact({ navigate }) {
  return (
    <div className="page contact-page">

      {/* ── HEADER ── */}
      <section className="section contact-hero">
        <div className="container">
          <div className="section-label">
            <span className="section-label-num">05</span>
            <span className="section-label-text">Contact</span>
          </div>

          <div className="contact-hero-grid">
            <div>
              <h1 className="t-headline" style={{ marginBottom: 'var(--space-5)' }}>
                Start a conversation.
              </h1>
              <p className="t-body-lg" style={{ maxWidth: '380px', marginBottom: 'var(--space-6)' }}>
                We're a small team that reads every message. Tell us what you're working on and we'll reply.
              </p>

              {/* Direct channels */}
              <div className="contact-channels">
                {CHANNELS.map(c => (
                  <div key={c.type} className="contact-channel">
                    <div className="contact-channel-type t-label" style={{ fontSize: '0.65rem' }}>{c.type}</div>
                    <a href={`mailto:${c.email}`} className="contact-channel-email">{c.email}</a>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrap">
              <div className="contact-form-header">
                <h2 className="t-title" style={{ fontSize: '1.2rem' }}>Send a message</h2>
                <p className="t-body" style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>Usually replied within 2–3 business days.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <div className="rule" style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}></div>

      {/* ── WHERE WE ARE ── */}
      <section className="section-sm">
        <div className="container">
          <div className="location-grid">
            <div className="location-block">
              <div className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
                <span className="section-label-num">—</span>
                <span className="section-label-text">Location</span>
              </div>
              <div className="location-place">Agra, Uttar Pradesh</div>
              <div className="location-country">India · UTC+5:30</div>
            </div>

            <div className="location-block">
              <div className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
                <span className="section-label-num">—</span>
                <span className="section-label-text">Response Time</span>
              </div>
              <div className="location-place">2–3 business days</div>
              <div className="location-country">We reply to every serious inquiry.</div>
            </div>

            <div className="location-block">
              <div className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
                <span className="section-label-num">—</span>
                <span className="section-label-text">Working Hours</span>
              </div>
              <div className="location-place">Flexible & async</div>
              <div className="location-country">We don't do 9-to-5. We ship.</div>
            </div>

            <div className="location-block">
              <div className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
                <span className="section-label-num">—</span>
                <span className="section-label-text">Founded</span>
              </div>
              <div className="location-place">2026</div>
              <div className="location-country">By a student engineer.</div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
