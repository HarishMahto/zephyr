/**
 * PollutantRow — Single-row progress indicator for an individual air pollutant.
 *
 * Displays the pollutant label, current concentration, unit, and an animated
 * LinearProgress bar scaled relative to its safe threshold.
 */
import React from 'react';
import { Box, LinearProgress, Tooltip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { BRAND } from '@/theme/zephyrTheme';

interface PollutantRowProps {
  label: string;
  value: number;
  unit: string;
  description: string;
  threshold: number;
  delay: number;
}

/** Single pollutant concentration bar with threshold highlighting. */
const PollutantRow: React.FC<PollutantRowProps> = ({
  label,
  value,
  unit,
  description,
  threshold,
  delay,
}) => {
  const pct = Math.min((value / threshold) * 100, 100);
  const isHigh = value > threshold * 0.8;

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
          <Tooltip title={description} placement="top">
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 600,
                fontSize: '0.78rem',
                cursor: 'default',
              }}
            >
              {label}
            </Typography>
          </Tooltip>
          <Typography
            variant="caption"
            sx={{
              color: isHigh ? '#EF4444' : 'text.primary',
              fontWeight: 700,
              fontSize: '0.8rem',
            }}
          >
            {value.toFixed(1)} {unit}
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={pct}
          sx={{
            height: 5,
            background: alpha(BRAND.slate600, 0.3),
            '& .MuiLinearProgress-bar': {
              background: isHigh
                ? 'linear-gradient(90deg, #EF4444, #F97316)'
                : 'linear-gradient(90deg, #06B6D4, #3B82F6)',
            },
          }}
          aria-label={`${label}: ${value.toFixed(1)} ${unit}`}
        />
      </Box>
    </motion.div>
  );
};

export default PollutantRow;
