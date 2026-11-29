/**
 * Navbar — Top application navigation bar for Zephyr.
 *
 * Renders a frosted-glass AppBar that becomes more opaque when the user
 * scrolls down.  On desktop it shows inline nav links and a "Ask Zephyr"
 * CTA button.  On mobile it collapses to a hamburger that opens the
 * {@link NavDrawer} side panel.
 *
 * Sub-components:
 *  - {@link NavLogo}   — brand logo lockup
 *  - {@link NavDrawer} — mobile slide-in drawer
 */
import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Button, IconButton, Box, Tooltip, useTheme,
} from '@mui/material';
import {
  Home, Dashboard, Info, Menu as MenuIcon,
  WifiTethering, LightMode, DarkMode,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '@/constants/routes';
import { alpha } from '@mui/material/styles';
import { useThemeStore } from '@/store/themeStore';
import NavLogo from './NavLogo';
import NavDrawer, { type NavLinkItem } from './NavDrawer';

/** Navigation link definitions shared between desktop bar and mobile drawer. */
const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', path: ROUTES.HOME, icon: <Home /> },
  { label: 'Dashboard', path: ROUTES.DASHBOARD, icon: <Dashboard /> },
  { label: 'About', path: ROUTES.ABOUT, icon: <Info /> },
];

/**
 * Primary application navigation bar.
 * Sticky at the top; adapts layout for mobile and desktop viewports.
 */
const Navbar: React.FC = () => {
  const location = useLocation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { toggleMode } = useThemeStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          transition: 'all 0.3s ease',
          background: isDark
            ? scrolled ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.72)'
            : scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.78)',
          borderBottom: scrolled
            ? `1px solid ${alpha(theme.palette.primary.main, 0.18)}`
            : `1px solid ${theme.palette.divider}`,
        }}
      >
        <Toolbar sx={{ maxWidth: 1200, mx: 'auto', width: '100%', px: { xs: 2, md: 3 } }}>
          <NavLogo isDark={isDark} />

          <Box sx={{ flex: 1 }} />

          {/* Desktop nav links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
            {NAV_LINKS.map((link, i) => {
              const isActive = location.pathname === link.path;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Button
                    component={Link}
                    to={link.path}
                    sx={{
                      color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                      px: 2,
                      py: 1,
                      borderRadius: '10px',
                      position: 'relative',
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.875rem',
                      background: isActive ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                      border: isActive
                        ? `1px solid ${alpha(theme.palette.primary.main, 0.25)}`
                        : '1px solid transparent',
                      '&:hover': {
                        color: theme.palette.text.primary,
                        background: alpha(theme.palette.text.primary, 0.05),
                        transform: 'none',
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                </motion.div>
              );
            })}

            {/* Theme toggle */}
            <Tooltip title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
              <IconButton
                onClick={toggleMode}
                aria-label="Toggle color mode"
                sx={{
                  ml: 0.5,
                  color: theme.palette.text.secondary,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '10px',
                  width: 38,
                  height: 38,
                  '&:hover': {
                    color: theme.palette.primary.main,
                    borderColor: alpha(theme.palette.primary.main, 0.4),
                  },
                }}
              >
                {isDark ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
              </IconButton>
            </Tooltip>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                component={Link}
                to={ROUTES.CHAT}
                variant="contained"
                startIcon={<WifiTethering sx={{ fontSize: '1rem !important' }} />}
                sx={{ ml: 1, py: 0.9, px: 2.5, fontSize: '0.85rem' }}
              >
                Ask Zephyr
              </Button>
            </motion.div>
          </Box>

          {/* Mobile: theme toggle + hamburger */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 0.5 }}>
            <IconButton
              onClick={toggleMode}
              aria-label="Toggle color mode"
              sx={{ color: theme.palette.text.secondary }}
            >
              {isDark ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ color: theme.palette.text.secondary }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <NavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        links={NAV_LINKS}
      />
    </>
  );
};

export default Navbar;
