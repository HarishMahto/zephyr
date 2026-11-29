/**
 * App — Root application component for Zephyr.
 *
 * Sets up the Material UI theme (light/dark driven by {@link useThemeStore}),
 * wraps the entire tree in an {@link ErrorBoundary} to catch render errors,
 * and uses React Router v6 for client-side navigation.
 *
 * All page-level routes are code-split with {@link React.lazy} + {@link Suspense}
 * so each page chunk loads on demand — this keeps the initial bundle small and
 * eliminates the "> 500 KB" chunk-size build warning.
 */
import React, { Suspense, lazy, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, CircularProgress } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import { getZephyrTheme, BRAND } from '@/theme/zephyrTheme';
import { useThemeStore } from '@/store/themeStore';
import Navbar from '@/components/layout/Navbar';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import { ROUTES } from '@/constants/routes';

// ── Code-split page chunks ─────────────────────────────────────────────────────
const HomePage = lazy(() => import('@/pages/HomePage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const ChatPage = lazy(() => import('@/pages/ChatPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));

/** Full-screen centered spinner shown while a lazy page chunk loads. */
const PageLoader: React.FC = () => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
    }}
  >
    <CircularProgress sx={{ color: BRAND.cyan }} size={40} thickness={3} />
  </Box>
);

/**
 * Root component: theme + routing + error boundary.
 * Re-renders only when the colour-mode preference changes.
 */
const App: React.FC = () => {
  const mode = useThemeStore((s) => s.mode);
  const theme = useMemo(() => getZephyrTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Navbar />
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path={ROUTES.HOME} element={<HomePage />} />
                <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
                <Route path={ROUTES.CHAT} element={<ChatPage />} />
                <Route path={ROUTES.ABOUT} element={<AboutPage />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    </ThemeProvider>
  );
};

export default App;
