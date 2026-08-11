import { useState } from 'react';
import { useSeason } from '../context/SeasonContext';
import './SeasonSwitcher.css';

export default function SeasonSwitcher() {
  const { season, seasonConfig, setSeason, resetToAutoSeason, isOverride, availableSeasons } = useSeason();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="season-switcher-wrap">
      <button
        className={`season-pill-badge ${isOverride ? 'override' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        title="Current seasonal visual atmosphere — Click to preview seasons"
        aria-label="Season theme menu"
      >
        <span
          className="season-dot"
          style={{ backgroundColor: seasonConfig.accent }}
        />
        <span className="season-name t-mono">{seasonConfig.name}</span>
        {isOverride && <span className="season-tag t-mono">DEV</span>}
        <span className="season-arrow">▼</span>
      </button>

      {isOpen && (
        <div className="season-dropdown" role="menu">
          <div className="season-dropdown-header">
            <span className="t-label" style={{ fontSize: '0.65rem' }}>ENVIRONMENT ENGINE</span>
            <p className="t-body" style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
              {isOverride ? 'Developer Season Override' : 'Auto-detected by date'}
            </p>
          </div>

          <div className="season-options">
            {availableSeasons.map((s) => (
              <button
                key={s}
                className={`season-option-btn ${season === s ? 'active' : ''}`}
                onClick={() => {
                  setSeason(s);
                  setIsOpen(false);
                }}
              >
                <span className="season-opt-name">{s.toUpperCase()}</span>
                {season === s && <span className="season-opt-check">✓</span>}
              </button>
            ))}
          </div>

          {isOverride && (
            <button
              className="season-reset-btn"
              onClick={() => {
                resetToAutoSeason();
                setIsOpen(false);
              }}
            >
              Reset to Auto Detection
            </button>
          )}
        </div>
      )}
    </div>
  );
}
