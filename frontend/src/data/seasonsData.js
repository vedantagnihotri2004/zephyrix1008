/* ─────────────────────────────────────────────
   ZEPHYRIX — SEASONS CONFIGURATION & DATA
───────────────────────────────────────────── */

export const SEASONS = {
  SPRING: 'spring',
  SUMMER: 'summer',
  MONSOON: 'monsoon',
  AUTUMN: 'autumn',
  WINTER: 'winter',
};

export const SEASON_CONFIG = {
  [SEASONS.SPRING]: {
    id: SEASONS.SPRING,
    name: 'Spring',
    subtitle: 'Vibrant Growth · March–May',
    bg: '#F7F5F0',
    bgSecondary: '#EFECE4',
    accent: '#5B8266',
    accentLight: '#A3C4BC',
    accentFaint: '#F0F5F2',
    accentWarm: '#3E5C46',
    textLabel: '#5B8266',
    particleType: 'botanical',
    description: 'Soft sage tones, botanical linework, drifting organic particles.',
  },
  [SEASONS.SUMMER]: {
    id: SEASONS.SUMMER,
    name: 'Summer',
    subtitle: 'Solstice Warmth · June–July',
    bg: '#FAF9F5',
    bgSecondary: '#F3EFE6',
    accent: '#B57C38',
    accentLight: '#E5C9A3',
    accentFaint: '#FAF4EC',
    accentWarm: '#8C5B23',
    textLabel: '#B57C38',
    particleType: 'sunlight',
    description: 'Warm ivory, muted amber, soft sunlight-inspired geometric light rays.',
  },
  [SEASONS.MONSOON]: {
    id: SEASONS.MONSOON,
    name: 'Monsoon',
    subtitle: 'Equatorial Rain · August–September',
    bg: '#F4F5F2',
    bgSecondary: '#EAECE8',
    accent: '#3D6B5E',
    accentLight: '#A8C4BC',
    accentFaint: '#EBF2F0',
    accentWarm: '#2D5449',
    textLabel: '#3D6B5E',
    particleType: 'rain',
    description: 'Cool atmosphere, muted teal, subtle rain-line movement & ripple accents.',
  },
  [SEASONS.AUTUMN]: {
    id: SEASONS.AUTUMN,
    name: 'Autumn',
    subtitle: 'Harvest Amber · October–November',
    bg: '#F7F4EF',
    bgSecondary: '#EFEAE0',
    accent: '#C46243',
    accentLight: '#E8B4A2',
    accentFaint: '#FBF2EF',
    accentWarm: '#943E24',
    textLabel: '#C46243',
    particleType: 'leaves',
    description: 'Terracotta, muted orange, organic falling leaf geometry.',
  },
  [SEASONS.WINTER]: {
    id: SEASONS.WINTER,
    name: 'Winter',
    subtitle: 'Frost Precision · December–February',
    bg: '#F4F6F8',
    bgSecondary: '#E9ECEF',
    accent: '#4C6A85',
    accentLight: '#A5B9CB',
    accentFaint: '#F0F4F8',
    accentWarm: '#2E475E',
    textLabel: '#4C6A85',
    particleType: 'crystal',
    description: 'Cool white, stone grey, crystalline geometric precision.',
  },
};

/**
 * Detect current season automatically based on current date
 */
export function getCurrentSeason() {
  const month = new Date().getMonth(); // 0 = Jan, 11 = Dec
  if (month >= 2 && month <= 4) return SEASONS.SPRING;   // Mar, Apr, May
  if (month >= 5 && month <= 6) return SEASONS.SUMMER;   // Jun, Jul
  if (month >= 7 && month <= 8) return SEASONS.MONSOON;  // Aug, Sep
  if (month >= 9 && month <= 10) return SEASONS.AUTUMN;  // Oct, Nov
  return SEASONS.WINTER;                                 // Dec, Jan, Feb
}
