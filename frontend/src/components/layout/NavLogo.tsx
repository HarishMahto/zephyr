/**
 * NavLogo — Zephyr brand logo lockup used inside the navigation bar and drawer.
 *
 * Renders the circular logo image, the gradient "Zephyr" wordmark, and
 * an optional "AI" badge as a cohesive animated unit.
 */
import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { ROUTES } from '@/constants/routes';

interface NavLogoProps {
  /** Whether the app is currently in dark-mode. */
  isDark: boolean;
  /** Compact variant used inside the mobile slide-out drawer header. */
  compact?: boolean;
  /** Optional click handler (e.g., to close mobile drawer on navigate). */
  onClick?: () => void;
}

/**
 * Brand logo lockup for the navigation bar and mobile drawer.
 */
const NavLogo: React.FC<NavLogoProps> = ({ isDark, compact = false, onClick }) => {
  const content = (
    <Box
      component={Link}
      to={ROUTES.HOME}
      onClick={onClick}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: compact ? 1 : 1.5,
        textDecoration: 'none',
      }}
    >
      <Box
        component="img"
        src="/logo.jpg"
        alt="Zephyr logo"
        sx={{
          width: compact ? 28 : 38,
          height: compact ? 28 : 38,
          borderRadius: compact ? '8px' : '10px',
          objectFit: 'cover',
          boxShadow: compact ? 'none' : `0 0 18px ${alpha(BRAND.cyan, 0.35)}`,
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
          fontSize: compact ? '1.3rem' : '1.4rem',
        }}
      >
        Zephyr
      </Typography>
      {!compact && (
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
      )}
    </Box>
  );

  if (compact) return content;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {content}
    </motion.div>
  );
};

export default NavLogo;
