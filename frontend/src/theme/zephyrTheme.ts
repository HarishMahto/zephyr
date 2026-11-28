import { createTheme, alpha } from '@mui/material/styles';

// ─── Zephyr Brand Palette ───────────────────────────────────────────────────
const BRAND = {
  cyan: '#06B6D4',
  blue: '#3B82F6',
  violet: '#8B5CF6',
  teal: '#14B8A6',
  emerald: '#10B981',
  amber: '#F59E0B',
  rose: '#F43F5E',
  slate900: '#0F172A',
  slate800: '#1E293B',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748B',
  slate400: '#94A3B8',
  slate300: '#CBD5E1',
  slate200: '#E2E8F0',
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

// ─── Theme ───────────────────────────────────────────────────────────────────
const zephyrTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: BRAND.cyan,
      light: '#67E8F9',
      dark: '#0891B2',
      contrastText: '#000',
    },
    secondary: {
      main: BRAND.violet,
      light: '#A78BFA',
      dark: '#7C3AED',
      contrastText: '#fff',
    },
    background: {
      default: BRAND.slate900,
      paper: BRAND.slate800,
    },
    text: {
      primary: BRAND.white,
      secondary: BRAND.slate400,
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
    divider: alpha(BRAND.slate400, 0.12),
  },

  typography: {
    fontFamily: '"Inter", "Plus Jakarta Sans", "Roboto", sans-serif',
    h1: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
    },
    h2: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h3: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h4: { fontWeight: 600, letterSpacing: '-0.01em' },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500, letterSpacing: '0.005em' },
    body1: { lineHeight: 1.7 },
    body2: { lineHeight: 1.6 },
    button: { fontWeight: 600, letterSpacing: '0.02em', textTransform: 'none' },
    caption: { letterSpacing: '0.03em' },
  },

  shape: { borderRadius: 16 },

  shadows: [
    'none',
    `0 1px 3px ${alpha('#000', 0.4)}`,
    `0 4px 6px ${alpha('#000', 0.3)}`,
    `0 10px 15px ${alpha('#000', 0.3)}`,
    `0 20px 25px ${alpha('#000', 0.3)}`,
    `0 25px 50px ${alpha('#000', 0.4)}`,
    `0 0 0 1px ${alpha(BRAND.cyan, 0.3)}`,
    `0 4px 24px ${alpha(BRAND.cyan, 0.2)}`,
    `0 8px 32px ${alpha(BRAND.violet, 0.25)}`,
    `0 0 40px ${alpha(BRAND.cyan, 0.15)}`,
    ...Array(15).fill('none'),
  ] as unknown as import('@mui/material/styles').Shadows,

  components: {
    // ── Global baseline ──────────────────────────────────────────────────
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
        
        *, *::before, *::after { box-sizing: border-box; }

        :root {
          --gradient-brand: linear-gradient(135deg, #06B6D4 0%, #3B82F6 50%, #8B5CF6 100%);
          --gradient-brand-subtle: linear-gradient(135deg, rgba(6,182,212,0.15) 0%, rgba(59,130,246,0.1) 50%, rgba(139,92,246,0.15) 100%);
          --gradient-mesh: radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(59,130,246,0.06) 0%, transparent 50%);
        }

        html { scroll-behavior: smooth; }

        body {
          margin: 0;
          background-color: #0F172A;
          background-image: var(--gradient-mesh);
          background-attachment: fixed;
          min-height: 100vh;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #1E293B; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #475569; }

        ::selection { background: rgba(6,182,212,0.3); color: #F8FAFC; }

        .gradient-text {
          background: var(--gradient-brand);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-card {
          background: rgba(30, 41, 59, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(148, 163, 184, 0.1);
        }

        .glow-cyan { box-shadow: 0 0 30px rgba(6,182,212,0.3), 0 0 60px rgba(6,182,212,0.1); }
        .glow-violet { box-shadow: 0 0 30px rgba(139,92,246,0.3), 0 0 60px rgba(139,92,246,0.1); }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .animate-shimmer {
          background: linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.08) 50%, transparent 75%);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
      `,
    },

    // ── Button ───────────────────────────────────────────────────────────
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
          boxShadow: `0 4px 15px ${alpha(BRAND.cyan, 0.4)}`,
          '&:hover': {
            background: 'linear-gradient(135deg, #22D3EE, #60A5FA)',
            boxShadow: `0 8px 25px ${alpha(BRAND.cyan, 0.5)}`,
          },
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
          boxShadow: `0 4px 15px ${alpha(BRAND.violet, 0.4)}`,
          '&:hover': {
            background: 'linear-gradient(135deg, #A78BFA, #F472B6)',
            boxShadow: `0 8px 25px ${alpha(BRAND.violet, 0.5)}`,
          },
        },
        outlined: {
          borderColor: alpha(BRAND.cyan, 0.4),
          color: BRAND.cyan,
          '&:hover': {
            borderColor: BRAND.cyan,
            background: alpha(BRAND.cyan, 0.08),
          },
        },
      },
    },

    // ── Card ─────────────────────────────────────────────────────────────
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(30, 41, 59, 0.6)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${alpha(BRAND.slate400, 0.1)}`,
          borderRadius: 20,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            border: `1px solid ${alpha(BRAND.cyan, 0.25)}`,
            transform: 'translateY(-4px)',
            boxShadow: `0 20px 40px ${alpha('#000', 0.4)}, 0 0 20px ${alpha(BRAND.cyan, 0.1)}`,
          },
        },
      },
    },

    // ── TextField ────────────────────────────────────────────────────────
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            background: alpha(BRAND.slate700, 0.4),
            transition: 'all 0.2s',
            '& fieldset': { borderColor: alpha(BRAND.slate400, 0.2) },
            '&:hover fieldset': { borderColor: alpha(BRAND.cyan, 0.4) },
            '&.Mui-focused fieldset': {
              borderColor: BRAND.cyan,
              boxShadow: `0 0 0 3px ${alpha(BRAND.cyan, 0.15)}`,
            },
          },
          '& .MuiInputBase-input': { color: BRAND.white },
        },
      },
    },

    // ── Chip ─────────────────────────────────────────────────────────────
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          fontSize: '0.78rem',
        },
        colorPrimary: {
          background: alpha(BRAND.cyan, 0.15),
          color: BRAND.cyan,
          border: `1px solid ${alpha(BRAND.cyan, 0.3)}`,
        },
        colorSecondary: {
          background: alpha(BRAND.violet, 0.15),
          color: '#A78BFA',
          border: `1px solid ${alpha(BRAND.violet, 0.3)}`,
        },
      },
    },

    // ── AppBar ───────────────────────────────────────────────────────────
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${alpha(BRAND.slate400, 0.1)}`,
          boxShadow: 'none',
        },
      },
    },

    // ── Tooltip ──────────────────────────────────────────────────────────
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: BRAND.slate700,
          borderRadius: 8,
          fontSize: '0.78rem',
          border: `1px solid ${alpha(BRAND.slate400, 0.2)}`,
        },
      },
    },

    // ── LinearProgress ───────────────────────────────────────────────────
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 999, height: 6 },
        bar: { borderRadius: 999 },
      },
    },

    // ── Divider ──────────────────────────────────────────────────────────
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: alpha(BRAND.slate400, 0.1) },
      },
    },

    // ── Paper ────────────────────────────────────────────────────────────
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          background: 'rgba(30, 41, 59, 0.6)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${alpha(BRAND.slate400, 0.08)}`,
        },
      },
    },
  },
});

export default zephyrTheme;
export { BRAND };
