import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Button, IconButton,
  Drawer, List, ListItem, ListItemButton, ListItemIcon,
  ListItemText, Box, Chip, Tooltip, useTheme,
} from '@mui/material';
import {
  Home, Dashboard, Info, Menu as MenuIcon,
  Close, WifiTethering, LightMode, DarkMode,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTES } from '@/constants/routes';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { useThemeStore } from '@/store/themeStore';

const NAV_LINKS = [
  { label: 'Home', path: ROUTES.HOME, icon: <Home /> },
  { label: 'Dashboard', path: ROUTES.DASHBOARD, icon: <Dashboard /> },
  { label: 'About', path: ROUTES.ABOUT, icon: <Info /> },
];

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
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box
              component={Link}
              to={ROUTES.HOME}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none' }}
            >
              <Box
                component="img"
                src="/logo.jpg"
                alt="Zephyr logo"
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  objectFit: 'cover',
                  boxShadow: `0 0 18px ${alpha(BRAND.cyan, 0.35)}`,
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Outfit", sans-serif',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  fontSize: '1.4rem',
                }}
              >
                Zephyr
              </Typography>
              <Chip
                label="AI"
                size="small"
                sx={{
                  height: 20,
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.18), rgba(59,130,246,0.18))',
                  border: `1px solid ${alpha(BRAND.violet, 0.35)}`,
                  color: isDark ? '#A78BFA' : '#6D28D9',
                }}
              />
            </Box>
          </motion.div>

          <Box sx={{ flex: 1 }} />

          {/* Desktop Nav */}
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

            {/* Theme Mode Toggle */}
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

          {/* Mobile Theme Toggle + Hamburger */}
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

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: isDark ? 'rgba(15, 23, 42, 0.98)' : 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            border: `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              component="img"
              src="/logo.jpg"
              alt="Zephyr logo"
              sx={{ width: 28, height: 28, borderRadius: '8px', objectFit: 'cover' }}
            />
            <Typography
              sx={{
                fontFamily: '"Outfit"',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '1.3rem',
              }}
            >
              Zephyr
            </Typography>
          </Box>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: theme.palette.text.secondary }}>
            <Close />
          </IconButton>
        </Box>
        <List sx={{ pt: 1 }}>
          <AnimatePresence>
            {NAV_LINKS.map((link, i) => {
              const isActive = location.pathname === link.path;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <ListItem disablePadding sx={{ mb: 0.5, px: 1 }}>
                    <ListItemButton
                      component={Link}
                      to={link.path}
                      onClick={() => setDrawerOpen(false)}
                      sx={{
                        borderRadius: '10px',
                        background: isActive ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                        border: isActive
                          ? `1px solid ${alpha(theme.palette.primary.main, 0.25)}`
                          : '1px solid transparent',
                        '&:hover': { background: alpha(theme.palette.text.primary, 0.05) },
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                          minWidth: 40,
                        }}
                      >
                        {link.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={link.label}
                        primaryTypographyProps={{
                          fontWeight: isActive ? 600 : 400,
                          color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </List>
        <Box sx={{ px: 2, pt: 1 }}>
          <Button
            component={Link}
            to={ROUTES.CHAT}
            onClick={() => setDrawerOpen(false)}
            variant="contained"
            fullWidth
            startIcon={<WifiTethering sx={{ fontSize: '1rem !important' }} />}
          >
            Ask Zephyr
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
