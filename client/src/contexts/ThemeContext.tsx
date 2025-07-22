import React, { createContext, useContext, useState, useEffect } from 'react';

export interface StudyTheme {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    error: string;
    warning: string;
    info: string;
    accent: string;
  };
  fonts: {
    body: string;
    heading: string;
  };
  spacing: {
    compact: boolean;
    cardPadding: string;
    questionSpacing: string;
  };
}

export const studyThemes: StudyTheme[] = [
  {
    id: 'green-white',
    name: 'Green & White',
    description: 'Fresh green and white theme for focused studying',
    colors: {
      primary: '#16a34a',
      secondary: '#15803d',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e5e7eb',
      success: '#16a34a',
      error: '#dc2626',
      warning: '#d97706',
      info: '#2563eb',
      accent: '#22c55e'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'default',
    name: 'Professional Blue',
    description: 'Clean and professional theme optimized for focus',
    colors: {
      primary: '#2563eb',
      secondary: '#0f172a',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f8fafc',
      textSecondary: '#cbd5e1',
      border: '#334155',
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
      accent: '#06b6d4'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'light',
    name: 'Clean Light',
    description: 'Bright and clean theme for daytime studying',
    colors: {
      primary: '#2563eb',
      secondary: '#1f2937',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e5e7eb',
      success: '#059669',
      error: '#dc2626',
      warning: '#d97706',
      info: '#2563eb',
      accent: '#0891b2'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'forest',
    name: 'Forest Green',
    description: 'Calming green theme to reduce eye strain',
    colors: {
      primary: '#059669',
      secondary: '#064e3b',
      background: '#022c22',
      surface: '#064e3b',
      text: '#ecfdf5',
      textSecondary: '#a7f3d0',
      border: '#047857',
      success: '#10b981',
      error: '#f87171',
      warning: '#fbbf24',
      info: '#60a5fa',
      accent: '#34d399'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    description: 'Sophisticated purple theme for focused learning',
    colors: {
      primary: '#7c3aed',
      secondary: '#581c87',
      background: '#2e1065',
      surface: '#581c87',
      text: '#faf5ff',
      textSecondary: '#d8b4fe',
      border: '#7c3aed',
      success: '#10b981',
      error: '#f87171',
      warning: '#fbbf24',
      info: '#60a5fa',
      accent: '#a78bfa'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'compact',
    name: 'Compact Study',
    description: 'Space-efficient theme for smaller screens',
    colors: {
      primary: '#2563eb',
      secondary: '#0f172a',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f8fafc',
      textSecondary: '#cbd5e1',
      border: '#334155',
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
      accent: '#06b6d4'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: true,
      cardPadding: '1rem',
      questionSpacing: '1rem'
    }
  },
  {
    id: 'high-contrast',
    name: 'High Contrast',
    description: 'Maximum contrast theme for accessibility',
    colors: {
      primary: '#ffffff',
      secondary: '#000000',
      background: '#000000',
      surface: '#1a1a1a',
      text: '#ffffff',
      textSecondary: '#e5e5e5',
      border: '#666666',
      success: '#00ff00',
      error: '#ff0000',
      warning: '#ffff00',
      info: '#00ffff',
      accent: '#ffffff'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'soft-peach',
    name: 'Soft Peach',
    description: 'Warm peach theme for comfortable studying',
    colors: {
      primary: '#f97316',
      secondary: '#ea580c',
      background: '#fff7ed',
      surface: '#ffedd5',
      text: '#7c2d12',
      textSecondary: '#9a3412',
      border: '#fed7aa',
      success: '#22c55e',
      error: '#dc2626',
      warning: '#ea580c',
      info: '#2563eb',
      accent: '#ec4899'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    description: 'Calming ocean-inspired blue theme',
    colors: {
      primary: '#0ea5e9',
      secondary: '#0284c7',
      background: '#f0f9ff',
      surface: '#dbeafe',
      text: '#0c4a6e',
      textSecondary: '#0369a1',
      border: '#93c5fd',
      success: '#059669',
      error: '#dc2626',
      warning: '#ea580c',
      info: '#0ea5e9',
      accent: '#06b6d4'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'vintage-rose',
    name: 'Vintage Rose',
    description: 'Elegant rose theme with vintage charm',
    colors: {
      primary: '#be185d',
      secondary: '#9d174d',
      background: '#fdf2f8',
      surface: '#fbcfe8',
      text: '#7c2d12',
      textSecondary: '#831843',
      border: '#f472b6',
      success: '#059669',
      error: '#dc2626',
      warning: '#ea580c',
      info: '#2563eb',
      accent: '#f59e0b'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'midnight-dark',
    name: 'Midnight Dark',
    description: 'Deep dark theme for late-night study sessions',
    colors: {
      primary: '#3b82f6',
      secondary: '#1e40af',
      background: '#0c0c0c',
      surface: '#1a1a1a',
      text: '#f8fafc',
      textSecondary: '#cbd5e1',
      border: '#333333',
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
      accent: '#fbbf24'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  },
  {
    id: 'oakland-cc',
    name: 'Oakland CC',
    description: 'Oakland Community College theme with blue and gold',
    colors: {
      primary: '#005a8b',
      secondary: '#003f5c',
      background: '#ffffff',
      surface: '#f8f9fa',
      text: '#212529',
      textSecondary: '#495057',
      border: '#dee2e6',
      success: '#28a745',
      error: '#dc3545',
      warning: '#fdb71a',
      info: '#17a2b8',
      accent: '#fdb71a'
    },
    fonts: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif'
    },
    spacing: {
      compact: false,
      cardPadding: '1.5rem',
      questionSpacing: '1.5rem'
    }
  }
];

interface ThemeContextType {
  currentTheme: StudyTheme;
  setTheme: (themeId: string) => void;
  themes: StudyTheme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Set Green & White theme as default
  const greenWhiteTheme = studyThemes.find(theme => theme.id === 'green-white') || studyThemes[0];
  const [currentTheme, setCurrentTheme] = useState<StudyTheme>(greenWhiteTheme);

  useEffect(() => {
    // Load saved theme from localStorage
    const savedThemeId = localStorage.getItem('study-theme');
    if (savedThemeId) {
      const savedTheme = studyThemes.find(theme => theme.id === savedThemeId);
      if (savedTheme) {
        setCurrentTheme(savedTheme);
      }
    }
  }, []);

  useEffect(() => {
    // Apply theme CSS variables to document root
    const root = document.documentElement;
    const theme = currentTheme;
    
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-surface', theme.colors.surface);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--color-border', theme.colors.border);
    root.style.setProperty('--color-success', theme.colors.success);
    root.style.setProperty('--color-error', theme.colors.error);
    root.style.setProperty('--color-warning', theme.colors.warning);
    root.style.setProperty('--color-info', theme.colors.info);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--font-body', theme.fonts.body);
    root.style.setProperty('--font-heading', theme.fonts.heading);
    root.style.setProperty('--spacing-card', theme.spacing.cardPadding);
    root.style.setProperty('--spacing-question', theme.spacing.questionSpacing);
    
    // Apply body background color
    document.body.style.backgroundColor = theme.colors.background;
    document.body.style.color = theme.colors.text;
    document.body.style.fontFamily = theme.fonts.body;
  }, [currentTheme]);

  const setTheme = (themeId: string) => {
    const theme = studyThemes.find(t => t.id === themeId);
    if (theme) {
      setCurrentTheme(theme);
      localStorage.setItem('study-theme', themeId);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, themes: studyThemes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}