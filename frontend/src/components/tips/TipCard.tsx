import React from 'react';
import {
  Box, Typography, Card, CardContent, Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import type { Tip } from '@/types';
import { Co2, DirectionsBike, Home, WbSunny, Spa, Favorite } from '@mui/icons-material';

const CATEGORY_META = {
  morning: { icon: <WbSunny />, label: 'Morning Routine', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
  indoor: { icon: <Home />, label: 'Indoor Air', color: '#06B6D4', bg: 'rgba(6,182,212,0.12)' },
  commute: { icon: <DirectionsBike />, label: 'Commute', color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  sustainable: { icon: <Spa />, label: 'Sustainable', color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
  health: { icon: <Favorite />, label: 'Health', color: '#F43F5E', bg: 'rgba(244,63,94,0.12)' },
};

const DIFFICULTY_COLOR: Record<string, string> = {
  easy: '#10B981',
  medium: '#F59E0B',
  hard: '#EF4444',
};

interface TipCardProps {
  tip: Tip;
  index?: number;
}

const TipCard: React.FC<TipCardProps> = ({ tip, index = 0 }) => {
  const meta = CATEGORY_META[tip.category] ?? CATEGORY_META.sustainable;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -4 }}
      style={{ height: '100%', width: '100%', display: 'flex' }}
    >
      <Card
        sx={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          border: `1px solid ${alpha(meta.color, 0.15)}`,
          '&:hover': {
            border: `1px solid ${alpha(meta.color, 0.4)}`,
            boxShadow: `0 12px 32px ${alpha(meta.color, 0.15)}, 0 0 0 1px ${alpha(meta.color, 0.2)}`,
          },
        }}
      >
        <CardContent sx={{ p: 2.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Category badge */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.5,
                py: 0.5,
                borderRadius: '8px',
                background: meta.bg,
                border: `1px solid ${alpha(meta.color, 0.25)}`,
              }}
            >
              <Box sx={{ color: meta.color, display: 'flex', '& svg': { fontSize: 14 } }}>
                {meta.icon}
              </Box>
              <Typography variant="caption" sx={{ color: meta.color, fontWeight: 600, fontSize: '0.72rem' }}>
                {meta.label}
              </Typography>
            </Box>

            <Chip
              label={tip.difficulty}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.65rem',
                fontWeight: 600,
                textTransform: 'capitalize',
                background: alpha(DIFFICULTY_COLOR[tip.difficulty] ?? '#94A3B8', 0.12),
                border: `1px solid ${alpha(DIFFICULTY_COLOR[tip.difficulty] ?? '#94A3B8', 0.3)}`,
                color: DIFFICULTY_COLOR[tip.difficulty] ?? '#94A3B8',
              }}
            />
          </Box>

          {/* Title */}
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, color: 'text.primary', mb: 1, lineHeight: 1.4, flex: 0 }}
          >
            {tip.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', lineHeight: 1.65, mb: 2, flex: 1, fontSize: '0.83rem' }}
          >
            {tip.description}
          </Typography>

          {/* Impact */}
          <Box
            sx={{
              p: 1.5,
              minHeight: 62,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderRadius: '10px',
              background: 'rgba(16,185,129,0.08)',
              border: '1px solid rgba(16,185,129,0.2)',
              mb: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Co2 sx={{ fontSize: 16, color: BRAND.emerald }} />
              <Typography variant="caption" sx={{ color: BRAND.emerald, fontWeight: 600, fontSize: '0.75rem' }}>
                {tip.impact}
              </Typography>
            </Box>
            {tip.co2Saved && (
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', mt: 0.3, display: 'block' }}>
                Saves ~{tip.co2Saved}g CO₂ per day
              </Typography>
            )}
          </Box>

          {/* Tags */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {tip.tags.slice(0, 3).map((tag) => (
              <Chip
                key={tag}
                label={`#${tag}`}
                size="small"
                sx={{
                  height: 18,
                  fontSize: '0.65rem',
                  background: 'action.hover',
                  color: 'text.secondary',
                  border: 'none',
                }}
              />
            ))}
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TipCard;
