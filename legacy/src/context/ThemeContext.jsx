import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const THEMES = {
  light: {
    id: 'light',
    label: 'Light',
    vars: {
      '--app-bg': '#f0f9f4',
      '--app-surface': '#ffffff',
      '--app-surface-soft': '#f9fafb',
      '--app-text': '#1b1b1b',
      '--app-muted': '#6b7280',
      '--app-border': '#e5e7eb',
      '--app-primary': '#2d6a4f',
      '--app-primary-strong': '#235c42',
      '--app-on-primary': '#ffffff',
      '--app-accent': '#52b788',
      '--app-danger': '#dc2626',
      '--app-navbar-bg': '#ffffff',
      '--app-navbar-border': 'rgba(0,0,0,0.06)',
      '--app-link': '#2d6a4f',
    },
  },
  sage: {
    id: 'sage',
    label: 'Sage',
    vars: {
      '--app-bg': '#eaf4ef',
      '--app-surface': '#f7fbf9',
      '--app-surface-soft': '#edf5f1',
      '--app-text': '#1a2b22',
      '--app-muted': '#5f6f66',
      '--app-border': '#d7e4dd',
      '--app-primary': '#2f6e52',
      '--app-primary-strong': '#245740',
      '--app-on-primary': '#ffffff',
      '--app-accent': '#5fbf98',
      '--app-danger': '#b42318',
      '--app-navbar-bg': '#f7fbf9',
      '--app-navbar-border': 'rgba(38,70,53,0.12)',
      '--app-link': '#2f6e52',
    },
  },
  dusk: {
    id: 'dusk',
    label: 'Dusk',
    vars: {
      '--app-bg': '#f5f1fb',
      '--app-surface': '#ffffff',
      '--app-surface-soft': '#f3eefb',
      '--app-text': '#2a2238',
      '--app-muted': '#6c5b87',
      '--app-border': '#e2d8f3',
      '--app-primary': '#6b46c1',
      '--app-primary-strong': '#5a34a8',
      '--app-on-primary': '#ffffff',
      '--app-accent': '#8b6adf',
      '--app-danger': '#c026d3',
      '--app-navbar-bg': '#ffffff',
      '--app-navbar-border': 'rgba(75,46,131,0.12)',
      '--app-link': '#6b46c1',
    },
  },
  sepia: {
    id: 'sepia',
    label: 'Sepia',
    vars: {
      '--app-bg': '#f7efe4',
      '--app-surface': '#fffaf3',
      '--app-surface-soft': '#f7eddc',
      '--app-text': '#3b2f25',
      '--app-muted': '#7a6757',
      '--app-border': '#e5d6c2',
      '--app-primary': '#9a5f2b',
      '--app-primary-strong': '#7f4d22',
      '--app-on-primary': '#ffffff',
      '--app-accent': '#d28a42',
      '--app-danger': '#b93815',
      '--app-navbar-bg': '#fffaf3',
      '--app-navbar-border': 'rgba(86,56,33,0.14)',
      '--app-link': '#9a5f2b',
    },
  },
  dark: {
    id: 'dark',
    label: 'Dark',
    vars: {
      '--app-bg': '#111827',
      '--app-surface': '#1f2937',
      '--app-surface-soft': '#243244',
      '--app-text': '#e5e7eb',
      '--app-muted': '#9ca3af',
      '--app-border': '#374151',
      '--app-primary': '#52b788',
      '--app-primary-strong': '#3a9f71',
      '--app-on-primary': '#04150f',
      '--app-accent': '#7cd7ab',
      '--app-danger': '#f87171',
      '--app-navbar-bg': '#111827',
      '--app-navbar-border': 'rgba(255,255,255,0.12)',
      '--app-link': '#7cd7ab',
    },
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight',
    vars: {
      '--app-bg': '#0b1020',
      '--app-surface': '#111a33',
      '--app-surface-soft': '#162346',
      '--app-text': '#dbe6ff',
      '--app-muted': '#94a3c4',
      '--app-border': '#2b3b65',
      '--app-primary': '#7c8cff',
      '--app-primary-strong': '#6575f2',
      '--app-on-primary': '#ffffff',
      '--app-accent': '#59c1ff',
      '--app-danger': '#ff7a8a',
      '--app-navbar-bg': '#0b1020',
      '--app-navbar-border': 'rgba(148,163,196,0.2)',
      '--app-link': '#9eb0ff',
    },
  },
};

const STORAGE_KEY = 'recraft.theme';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return THEMES[saved] ? saved : 'light';
  });

  useEffect(() => {
    const theme = THEMES[themeId] || THEMES.light;
    const root = document.documentElement;
    root.setAttribute('data-theme', theme.id);

    Object.entries(theme.vars).forEach(([name, value]) => {
      root.style.setProperty(name, value);
    });

    document.body.style.background = theme.vars['--app-bg'];
    document.body.style.color = theme.vars['--app-text'];

    localStorage.setItem(STORAGE_KEY, theme.id);
  }, [themeId]);

  const value = useMemo(() => ({
    themeId,
    theme: THEMES[themeId] || THEMES.light,
    themes: Object.values(THEMES),
    setTheme: setThemeId,
  }), [themeId]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
