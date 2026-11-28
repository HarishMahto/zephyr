import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Button, IconButton,
  Drawer, List, ListItem, ListItemButton, ListItemIcon,
  ListItemText, Box, useScrollTrigger, Fade, Chip,
} from '@mui/material';
import {
  Home, Chat, Dashboard, Info, Menu as MenuIcon,
  Close, Air, WifiTethering,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTES } from '@/constants/routes';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';

const NAV_LINKS = [
  { label: 'Home', path: ROUTES.HOME, icon: <Home /> },
  { label: 'Dashboard', path: ROUTES.DASHBOARD, icon: <Dashboard /> },
  { label: 'AI Chat', path: ROUTES.CHAT, icon: <Chat /> },
  { label: 'About', path: ROUTES.ABOUT, icon: <Info /> },
];

const Navbar: React.FC = () => {
  const location = useLocation();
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
          background: scrolled
            ? 'rgba(15, 23, 42, 0.95)'
            : 'rgba(15, 23, 42, 0.7)',
          borderBottom: scrolled
            ? `1px solid ${alpha(BRAND.cyan, 0.15)}`
            : `1px solid ${alpha(BRAND.slate400, 0.08)}`,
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
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 20px ${alpha(BRAND.cyan, 0.4)}`,
                }}
              >
                <Air sx={{ fontSize: 20, color: '#000' }} />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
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
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.2))',
                  border: `1px solid ${alpha(BRAND.violet, 0.4)}`,
                  color: '#A78BFA',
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
                      color: isActive ? BRAND.cyan : BRAND.slate400,
                      px: 2,
                      py: 1,
                      borderRadius: '10px',
                      position: 'relative',
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.875rem',
                      background: isActive ? alpha(BRAND.cyan, 0.1) : 'transparent',
                      border: isActive ? `1px solid ${alpha(BRAND.cyan, 0.2)}` : '1px solid transparent',
                      '&:hover': {
                        color: BRAND.white,
                        background: alpha(BRAND.slate400, 0.08),
                        transform: 'none',
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                </motion.div>
              );
            })}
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

          {/* Mobile hamburger */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { md: 'none' }, color: BRAND.slate400 }}
            aria-label="Open menu"
          >
            <MenuIcon />
          </IconButton>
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
            background: 'rgba(15, 23, 42, 0.98)',
            backdropFilter: 'blur(20px)',
            border: `1px solid ${alpha(BRAND.cyan, 0.1)}`,
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans"',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '1.3rem',
            }}
          >
            Zephyr
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: BRAND.slate400 }}>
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
                        background: isActive ? alpha(BRAND.cyan, 0.1) : 'transparent',
                        border: isActive ? `1px solid ${alpha(BRAND.cyan, 0.2)}` : '1px solid transparent',
                        '&:hover': { background: alpha(BRAND.slate400, 0.08) },
                      }}
                    >
                      <ListItemIcon sx={{ color: isActive ? BRAND.cyan : BRAND.slate400, minWidth: 40 }}>
                        {link.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={link.label}
                        primaryTypographyProps={{
                          fontWeight: isActive ? 600 : 400,
                          color: isActive ? BRAND.cyan : BRAND.slate400,
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
