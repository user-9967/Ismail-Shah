import { useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme-mode';

function resolveThemeFromClock(mode, now) {
  if (mode === 'day' || mode === 'night') return mode;
  const hour = now.getHours();
  return hour >= 6 && hour < 18 ? 'day' : 'night';
}

/**
 * Compute paper-cut Sun / Moon arc coordinates in Hero SVG (1440x420 viewBox).
 * Keeps celestial body inside open upper-right sky [1135..1345, y 168..244] on both desktop & mobile.
 */
function getCelestialState(resolvedTheme, mode, now) {
  const hourFloat = now.getHours() + now.getMinutes() / 60;
  let progress;

  if (resolvedTheme === 'day') {
    if (mode === 'day' && (hourFloat < 6 || hourFloat >= 18)) {
      progress = 0.62; // Pleasant afternoon sun arc when manually previewing Day at night
    } else {
      progress = Math.min(1, Math.max(0, (hourFloat - 6) / 12));
    }
  } else {
    if (mode === 'night' && hourFloat >= 6 && hourFloat < 18) {
      progress = 0.35; // High evening crescent moon arc when manually previewing Night during day
    } else {
      const hoursIntoNight = hourFloat >= 18 ? hourFloat - 18 : hourFloat + 6;
      progress = Math.min(1, Math.max(0, hoursIntoNight / 12));
    }
  }

  const cx = Math.round(1140 + progress * 200);
  const cy = Math.round(240 - Math.sin(progress * Math.PI) * 68);
  const timeLabel = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  return { cx, cy, progress, timeLabel };
}

export function useDayNightTheme() {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'auto';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'day' || saved === 'night' ? saved : 'auto';
    } catch {
      return 'auto';
    }
  });

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);

  const theme = resolveThemeFromClock(mode, now);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === 'night' ? 'dark' : 'light';
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [mode, theme]);

  const cycleMode = () => {
    setMode((prev) => {
      if (prev === 'auto') return theme === 'night' ? 'day' : 'night';
      if (prev === 'day') return 'night';
      return 'auto';
    });
  };

  const celestial = getCelestialState(theme, mode, now);

  return { mode, theme, cycleMode, celestial };
}
