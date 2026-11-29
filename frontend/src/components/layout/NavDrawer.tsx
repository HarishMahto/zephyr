/**
 * NavDrawer — Slide-in mobile navigation drawer for the Zephyr app.
 *
 * Displays the shared {@link NavLogo}, an animated list of nav links, and the
 * primary "Ask Zephyr" CTA button. Closes automatically when any link or
 * action inside it is activated.
 */
import React from 'react';
import {
  Box, Drawer, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Button, IconButton, useTheme,
} from '@mui/material';
import { Close, WifiTethering } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { ROUTES } from '@/constants/routes';
import NavLogo from './NavLogo';

/** A single navigation link descriptor. */
export interface NavLinkItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

interface NavDrawerProps {
  /** Whether the drawer is currently visible. */
  open: boolean;
  /** Callback to close the drawer. */
  onClose: () => void;
  /** Navigation links to render in the list. */
  links: NavLinkItem[];
}

/**
 * Responsive mobile navigation drawer.
 * Anchors to the right side and renders nav links with entry animations.
 */
const NavDrawer: React.FC<NavDrawerProps> = ({ open, onClose, links }) => {
  const location = useLocation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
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
        <NavLogo isDark={isDark} compact onClick={onClose} />
        <IconButton onClick={onClose} sx={{ color: theme.palette.text.secondary }} aria-label="Close menu">
          <Close />
        </IconButton>
      </Box>

      <List sx={{ pt: 1 }}>
        <AnimatePresence>
          {links.map((link, i) => {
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
                    onClick={onClose}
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
          onClick={onClose}
          variant="contained"
          fullWidth
          startIcon={<WifiTethering sx={{ fontSize: '1rem !important' }} />}
        >
          Ask Zephyr
        </Button>
      </Box>
    </Drawer>
  );
};

export default NavDrawer;
