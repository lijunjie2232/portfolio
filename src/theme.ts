import { createTheme, PaletteMode } from '@mui/material';

export const createPortfolioTheme = (mode: PaletteMode) => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#38BDF8' : '#0284C7',
        light: isDark ? '#7DD3FC' : '#38BDF8',
        dark: isDark ? '#0284C7' : '#0369A1',
      },
      secondary: {
        main: isDark ? '#818CF8' : '#4F46E5',
        light: isDark ? '#A5B4FC' : '#6366F1',
        dark: isDark ? '#4F46E5' : '#3730A3',
      },
      success: {
        main: isDark ? '#34D399' : '#059669',
      },
      background: {
        default: isDark ? '#090E1A' : '#F8FAFC',
        paper: isDark ? '#111827' : '#FFFFFF',
      },
      text: {
        primary: isDark ? '#F1F5F9' : '#0F172A',
        secondary: isDark ? '#94A3B8' : '#475569',
      },
      divider: isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.1)',
    },
    typography: {
      fontFamily: '"Inter", "Noto Sans JP", -apple-system, BlinkMacSystemFont, sans-serif',
      h1: {
        fontWeight: 800,
        letterSpacing: '-0.03em',
        lineHeight: 1.2,
      },
      h2: {
        fontWeight: 700,
        letterSpacing: '-0.025em',
        lineHeight: 1.25,
      },
      h3: {
        fontWeight: 700,
        letterSpacing: '-0.015em',
      },
      h5: {
        fontWeight: 700,
      },
      h6: {
        fontWeight: 600,
      },
      overline: {
        fontFamily: '"JetBrains Mono", monospace',
        fontWeight: 600,
        letterSpacing: '0.12em',
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 14,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
          },
          body: {
            overflowX: 'hidden',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingLeft: 18,
            paddingRight: 18,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)'}`,
            transition: 'transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            borderRadius: 8,
          },
        },
      },
    },
  });
};
