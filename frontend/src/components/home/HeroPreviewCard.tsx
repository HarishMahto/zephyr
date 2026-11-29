/**
 * HeroPreviewCard — Animated live-AQI showcase card displayed on the right side
 * of the landing hero section on desktop viewports.
 *
 * Features orbiting rings, the Zephyr AI brand icon, a sample Delhi AQI reading,
 * and monitored pollutant chips (`PM2.5`, `NO₂`, `O₃`).
 */
import React from 'react';
import { Box, Chip, Typography, useTheme } from '@mui/material';
import { LocationOn, Masks } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { BRAND } from '@/theme/zephyrTheme';

const HERO_POLLUTANTS = ['PM2.5', 'NO₂', 'O₃'] as const;

/**
 * Floating ambient showcase preview card for the hero section.
 */
const HeroPreviewCard: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.7, type: 'spring', stiffness: 100 }}
      className="animate-float"
    >
      <Box
        sx={{
          width: '100%',
          aspectRatio: '1',
          borderRadius: '32px',
          background:
            'linear-gradient(135deg, rgba(6,182,212,0.08) 0%, rgba(59,130,246,0.08) 50%, rgba(139,92,246,0.08) 100%)',
          border: `1px solid ${alpha(BRAND.cyan, 0.15)}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          p: 4,
          backdropFilter: 'blur(20px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {[1, 2, 3].map((ring) => (
          <Box
            key={ring}
            aria-hidden="true"
            sx={{
              position: 'absolute',
              width: `${ring * 30}%`,
              aspectRatio: '1',
              borderRadius: '50%',
              border: `1px solid ${alpha(BRAND.cyan, 0.1 / ring)}`,
              animation: `spin-slow ${ring * 10}s linear infinite`,
            }}
          />
        ))}

        <Box
          component="img"
          src="/logo.jpg"
          alt="Zephyr AI logo"
          sx={{
            width: 104,
            height: 104,
            borderRadius: '28px',
            objectFit: 'cover',
            boxShadow: `0 0 60px ${alpha(BRAND.cyan, 0.45)}`,
            mb: 1,
            zIndex: 1,
          }}
        />

        <Box
          sx={{
            px: 3,
            py: 2,
            borderRadius: '16px',
            background: isDark ? alpha(BRAND.slate800, 0.85) : alpha('#FFFFFF', 0.9),
            border: `1px solid ${alpha(BRAND.amber, 0.3)}`,
            textAlign: 'center',
            zIndex: 1,
            minWidth: 190,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
            <LocationOn sx={{ fontSize: 14, color: BRAND.cyan }} />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
              Delhi, India
            </Typography>
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F97316', fontFamily: '"Outfit"' }}>
            178
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, color: '#F97316' }}>
            <Masks sx={{ fontSize: 14 }} />
            <Typography variant="caption" sx={{ color: '#F97316', fontWeight: 600, fontSize: '0.75rem' }}>
              Unhealthy for Sensitive
            </Typography>
          </Box>
        </Box>

        <Box sx={{ zIndex: 1, display: 'flex', gap: 1 }}>
          {HERO_POLLUTANTS.map((pollutant) => (
            <Chip
              key={pollutant}
              label={pollutant}
              size="small"
              sx={{
                background: alpha(BRAND.cyan, 0.1),
                border: `1px solid ${alpha(BRAND.cyan, 0.2)}`,
                color: BRAND.cyan,
                fontSize: '0.68rem',
              }}
            />
          ))}
        </Box>
      </Box>
    </motion.div>
  );
};

export default HeroPreviewCard;
