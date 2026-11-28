import { createTheme, alpha, type Shadows } from '@mui/material/styles';
import type { ThemeMode } from '@/store/themeStore';

// ─── Zephyr Brand Palette ───────────────────────────────────────────────────
const BRAND = {
  cyan: '#06B6D4',
  cyanDark: '#0891B2',
  blue: '#3B82F6',
  violet: '#8B5CF6',
  teal: '#14B8A6',
  emerald: '#10B981',
  amber: '#F59E0B',
  rose: '#F43F5E',
  slate950: '#020617',
  slate900: '#0F172A',
  slate800: '#1E293B',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748B',
  slate400: '#94A3B8',
  slate300: '#CBD5E1',
  slate200: '#E2E8F0',
  slate100: '#F1F5F9',
  slate50: '#F8FAFC',
  white: '#F8FAFC',
};

// ─── Custom Augmentation ────────────────────────────────────────────────────
declare module '@mui/material/styles' {
  interface Palette {
    brand: typeof BRAND;
    aqi: {
      good: string;
      moderate: string;
      sensitive: string;
      unhealthy: string;
      veryUnhealthy: string;
      hazardous: string;
    };
  }
  interface PaletteOptions {
    brand?: typeof BRAND;
    aqi?: {
      good: string;
      moderate: string;
      sensitive: string;
      unhealthy: string;
      veryUnhealthy: string;
      hazardous: string;
    };
  }
}

export const getZephyrTheme = (mode: ThemeMode = 'dark') => {
  const isDark = mode === 'dark';

  const bgDefault = isDark ? BRAND.slate900 : '#F4F7FB';
  const bgPaper = isDark ? BRAND.slate800 : '#FFFFFF';
  const textPrimary = isDark ? BRAND.slate50 : BRAND.slate900;
  const textSecondary = isDark ? BRAND.slate400 : BRAND.slate600;
  const cardBg = isDark ? 'rgba(30, 41, 59, 0.65)' : 'rgba(255, 255, 255, 0.85)';
  const cardBorder = isDark ? alpha(BRAND.slate400, 0.12) : alpha(BRAND.slate900, 0.08);
  const appBarBg = isDark ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.85)';
  const inputBg = isDark ? alpha(BRAND.slate700, 0.4) : alpha(BRAND.slate100, 0.9);
  const primaryMain = isDark ? BRAND.cyan : BRAND.cyanDark;

  return createTheme({
    palette: {
      mode,
      primary: {
        main: primaryMain,
        light: '#67E8F9',
        dark: '#0E7490',
        contrastText: isDark ? '#000000' : '#FFFFFF',
      },
      secondary: {
        main: BRAND.violet,
        light: '#A78BFA',
        dark: '#7C3AED',
        contrastText: '#FFFFFF',
      },
      background: {
        default: bgDefault,
        paper: bgPaper,
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
      },
      success: { main: BRAND.emerald },
      warning: { main: BRAND.amber },
      error: { main: BRAND.rose },
      info: { main: BRAND.blue },
      brand: BRAND,
      aqi: {
        good: '#22C55E',
        moderate: '#EAB308',
        sensitive: '#F97316',
        unhealthy: '#EF4444',
        veryUnhealthy: '#A855F7',
        hazardous: '#7F1D1D',
      },
      divider: isDark ? alpha(BRAND.slate400, 0.12) : alpha(BRAND.slate900, 0.08),
    },

    typography: {
      fontFamily: '"DM Sans", "Segoe UI", sans-serif',
      h1: {
        fontFamily: '"Outfit", "DM Sans", sans-serif',
        fontWeight: 800,
        letterSpacing: '-0.03em',
        lineHeight: 1.08,
      },
      h2: {
        fontFamily: '"Outfit", "DM Sans", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.025em',
        lineHeight: 1.18,
      },
      h3: {
        fontFamily: '"Outfit", "DM Sans", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h4: {
        fontFamily: '"Outfit", "DM Sans", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.015em',
      },
      h5: {
        fontFamily: '"Outfit", "DM Sans", sans-serif',
        fontWeight: 600,
      },
      h6: {
        fontFamily: '"Outfit", "DM Sans", sans-serif',
        fontWeight: 600,
      },
      subtitle1: { fontWeight: 500, letterSpacing: '0.005em' },
      body1: { lineHeight: 1.7 },
      body2: { lineHeight: 1.6 },
      button: {
        fontFamily: '"Outfit", "DM Sans", sans-serif',
        fontWeight: 600,
        letterSpacing: '0.01em',
        textTransform: 'none',
      },
      caption: { letterSpacing: '0.02em' },
    },

    shape: { borderRadius: 16 },

    shadows: [
      'none',
      `0 1px 3px ${alpha('#000', isDark ? 0.4 : 0.08)}`,
      `0 4px 6px ${alpha('#000', isDark ? 0.3 : 0.07)}`,
      `0 10px 15px ${alpha('#000', isDark ? 0.3 : 0.08)}`,
      `0 20px 25px ${alpha('#000', isDark ? 0.3 : 0.1)}`,
      `0 25px 50px ${alpha('#000', isDark ? 0.4 : 0.12)}`,
      `0 0 0 1px ${alpha(primaryMain, 0.3)}`,
      `0 4px 24px ${alpha(primaryMain, 0.2)}`,
      `0 8px 32px ${alpha(BRAND.violet, 0.2)}`,
      `0 0 40px ${alpha(primaryMain, 0.15)}`,
      ...Array(15).fill('none'),
    ] as unknown as Shadows,

    components: {
      MuiCssBaseline: {
        styleOverrides: `
          *, *::before, *::after { box-sizing: border-box; }

          :root {
            --gradient-brand: linear-gradient(135deg, #06B6D4 0%, #3B82F6 50%, #8B5CF6 100%);
            --gradient-mesh: ${
              isDark
                ? 'radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(59,130,246,0.06) 0%, transparent 50%)'
                : 'radial-gradient(ellipse at 20% 20%, rgba(6,182,212,0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 10%, rgba(139,92,246,0.09) 0%, transparent 50%), radial-gradient(ellipse at 50% 90%, rgba(59,130,246,0.08) 0%, transparent 50%)'
            };
          }

          html { scroll-behavior: smooth; }

          body {
            margin: 0;
            background-color: ${bgDefault};
            background-image: var(--gradient-mesh);
            background-attachment: fixed;
            color: ${textPrimary};
            min-height: 100vh;
            transition: background-color 0.25s ease, color 0.25s ease;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          ::-webkit-scrollbar { width: 6px; height: 6px; }
          ::-webkit-scrollbar-track { background: ${isDark ? BRAND.slate800 : BRAND.slate100}; }
          ::-webkit-scrollbar-thumb { background: ${isDark ? BRAND.slate700 : BRAND.slate300}; border-radius: 3px; }
          ::-webkit-scrollbar-thumb:hover { background: ${isDark ? BRAND.slate600 : BRAND.slate400}; }

          ::selection { background: rgba(6,182,212,0.28); color: ${textPrimary}; }

          .gradient-text {
            background: var(--gradient-brand);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .glass-card {
            background: ${cardBg};
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid ${cardBorder};
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
          }
          @keyframes pulse-glow {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          .animate-float { animation: float 6s ease-in-out infinite; }
          .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        `,
      },

      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            fontWeight: 600,
            fontSize: '0.9rem',
            padding: '10px 24px',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': { transform: 'translateY(-2px)' },
            '&:active': { transform: 'translateY(0)' },
          },
          containedPrimary: {
            background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
            color: '#FFFFFF',
            boxShadow: `0 4px 15px ${alpha(BRAND.cyan, 0.35)}`,
            '&:hover': {
              background: 'linear-gradient(135deg, #0891B2, #2563EB)',
              boxShadow: `0 8px 25px ${alpha(BRAND.cyan, 0.45)}`,
            },
          },
          containedSecondary: {
            background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
            color: '#FFFFFF',
            boxShadow: `0 4px 15px ${alpha(BRAND.violet, 0.35)}`,
            '&:hover': {
              background: 'linear-gradient(135deg, #7C3AED, #DB2777)',
              boxShadow: `0 8px 25px ${alpha(BRAND.violet, 0.45)}`,
            },
          },
          outlined: {
            borderColor: alpha(primaryMain, 0.45),
            color: primaryMain,
            '&:hover': {
              borderColor: primaryMain,
              background: alpha(primaryMain, 0.08),
            },
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            background: cardBg,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: `1px solid ${cardBorder}`,
            borderRadius: 20,
            boxShadow: isDark
              ? `0 8px 30px ${alpha('#000', 0.25)}`
              : `0 8px 30px ${alpha(BRAND.slate900, 0.06)}`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              border: `1px solid ${alpha(primaryMain, 0.3)}`,
              transform: 'translateY(-4px)',
              boxShadow: isDark
                ? `0 20px 40px ${alpha('#000', 0.4)}, 0 0 20px ${alpha(BRAND.cyan, 0.1)}`
                : `0 20px 40px ${alpha(BRAND.slate900, 0.1)}, 0 0 20px ${alpha(BRAND.cyan, 0.08)}`,
            },
          },
        },
      },

      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              background: inputBg,
              transition: 'all 0.2s',
              '& fieldset': { borderColor: cardBorder },
              '&:hover fieldset': { borderColor: alpha(primaryMain, 0.45) },
              '&.Mui-focused fieldset': {
                borderColor: primaryMain,
                boxShadow: `0 0 0 3px ${alpha(primaryMain, 0.15)}`,
              },
            },
            '& .MuiInputBase-input': { color: textPrimary },
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 500,
            fontSize: '0.78rem',
          },
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            background: appBarBg,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${cardBorder}`,
            boxShadow: 'none',
          },
        },
      },

      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            background: isDark ? BRAND.slate700 : BRAND.slate800,
            color: '#F8FAFC',
            borderRadius: 8,
            fontSize: '0.78rem',
            border: `1px solid ${alpha(BRAND.slate400, 0.2)}`,
          },
        },
      },

      MuiLinearProgress: {
        styleOverrides: {
          root: { borderRadius: 999, height: 6 },
          bar: { borderRadius: 999 },
        },
      },

      MuiDivider: {
        styleOverrides: {
          root: { borderColor: cardBorder },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            background: cardBg,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: `1px solid ${cardBorder}`,
          },
        },
      },
    },
  });
};

const zephyrTheme = getZephyrTheme('dark');
export default zephyrTheme;
export { BRAND };
