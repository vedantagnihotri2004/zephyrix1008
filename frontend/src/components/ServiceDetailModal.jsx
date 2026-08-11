import './ServiceDetailModal.css';

export default function ServiceDetailModal({ service, onClose, onStartProject }) {
  if (!service) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="service-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="service-modal-header">
          <div className="service-modal-meta">
            <span className="t-mono" style={{ color: 'var(--accent)', fontSize: '0.75rem' }}>
              SERVICE {service.num}
            </span>
            <span className="badge badge-accent" style={{ fontSize: '0.68rem' }}>
              {service.badge}
            </span>
          </div>

          <h2 className="t-headline" style={{ fontSize: '2rem', marginBottom: '4px' }}>
            {service.title}
          </h2>
          <p className="t-mono" style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
            {service.subtitle}
          </p>
        </div>

        <div className="service-modal-body">
          {/* Problem & Solution */}
          <div className="modal-grid-2">
            <div className="modal-box problem-box">
              <span className="t-label" style={{ fontSize: '0.65rem', marginBottom: '6px', display: 'block' }}>
                The Problem
              </span>
              <p className="t-body" style={{ fontSize: '0.9rem' }}>
                {service.problem}
              </p>
            </div>
            <div className="modal-box solution-box">
              <span className="t-label" style={{ fontSize: '0.65rem', marginBottom: '6px', display: 'block', color: 'var(--accent)' }}>
                The Zephyrix Solution
              </span>
              <p className="t-body" style={{ fontSize: '0.9rem' }}>
                {service.solution}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="modal-section">
            <span className="t-label" style={{ fontSize: '0.68rem', marginBottom: 'var(--space-3)', display: 'block' }}>
              Deliverables
            </span>
            <ul className="modal-deliverables-list">
              {service.deliverables.map((item, i) => (
                <li key={i} className="t-body" style={{ fontSize: '0.88rem' }}>
                  <span className="list-bullet">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Technology & Process */}
          <div className="modal-grid-2">
            <div>
              <span className="t-label" style={{ fontSize: '0.68rem', marginBottom: 'var(--space-2)', display: 'block' }}>
                Technology Stack
              </span>
              <div className="modal-tags">
                {service.technology.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="t-label" style={{ fontSize: '0.68rem', marginBottom: 'var(--space-2)', display: 'block' }}>
                Expected Timeline
              </span>
              <p className="t-mono" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {service.expectedTimeline}
              </p>
            </div>
          </div>
        </div>

        <div className="service-modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onStartProject(service.id);
            }}
          >
            Request This Service →
          </button>
        </div>
      </div>
    </div>
  );
}
