import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SEASONS, SEASON_CONFIG, getCurrentSeason } from '../data/seasonsData';

const SeasonContext = createContext();

export function SeasonProvider({ children }) {
  // Active season (auto-detected or overridden by developer toggle)
  const [season, setSeasonState] = useState(() => getCurrentSeason());
  const [isOverride, setIsOverride] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check system prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Update root CSS variables when season changes
  useEffect(() => {
    const config = SEASON_CONFIG[season];
    if (!config) return;

    const root = document.documentElement;
    root.style.setProperty('--surface-base', config.bg);
    root.style.setProperty('--surface-raised', '#FAFAF8');
    root.style.setProperty('--accent', config.accent);
    root.style.setProperty('--accent-light', config.accentLight);
    root.style.setProperty('--accent-faint', config.accentFaint);
    root.style.setProperty('--accent-warm', config.accentWarm);
    root.style.setProperty('--text-label', config.textLabel);
  }, [season]);

  // Set season manually (for developer testing)
  const setSeason = useCallback((newSeason) => {
    if (SEASON_CONFIG[newSeason]) {
      setSeasonState(newSeason);
      setIsOverride(true);
    }
  }, []);

  // Reset to auto season
  const resetToAutoSeason = useCallback(() => {
    setSeasonState(getCurrentSeason());
    setIsOverride(false);
  }, []);

  const currentConfig = SEASON_CONFIG[season] || SEASON_CONFIG[SEASONS.MONSOON];

  return (
    <SeasonContext.Provider
      value={{
        season,
        seasonConfig: currentConfig,
        setSeason,
        resetToAutoSeason,
        isOverride,
        reducedMotion,
        availableSeasons: Object.values(SEASONS),
      }}
    >
      {children}
    </SeasonContext.Provider>
  );
}

export function useSeason() {
  const context = useContext(SeasonContext);
  if (!context) {
    throw new Error('useSeason must be used within a SeasonProvider');
  }
  return context;
}
