/**
 * AQIGauge — Circular SVG gauge displaying the current AQI reading.
 *
 * Renders a colour-coded arc scaled to the 0–500 AQI range with an animated
 * CountUp figure in the centre. Supports a `compact` variant for sidebars.
 */
import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

interface AQIGaugeProps {
  /** Numeric US/EU Air Quality Index value (clamped to 500 for arc fill). */
  aqi: number;
  /** CSS colour matching the current AQI risk tier. */
  color: string;
  /** Reduced gauge size for sidebar cards. */
  compact?: boolean;
}

/** Circular animated SVG gauge displaying the numeric AQI score. */
const AQIGauge: React.FC<AQIGaugeProps> = ({ aqi, color, compact = false }) => {
  const size = compact ? 108 : 160;
  const center = size / 2;
  const r = compact ? 42 : 54;
  const strokeW = compact ? 9 : 12;
  const pct = Math.min((aqi / 500) * 100, 100);
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <Box
      sx={{ position: 'relative', width: size, height: size, mx: 'auto' }}
      role="img"
      aria-label={`AQI gauge: ${aqi}`}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={center}
          cy={center}
          r={r}
          fill="none"
          stroke="rgba(148,163,184,0.1)"
          strokeWidth={strokeW}
        />
        <motion.circle
          cx={center}
          cy={center}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}
      >
        <Typography
          variant={compact ? 'h4' : 'h3'}
          sx={{ fontWeight: 800, color, lineHeight: 1, fontFamily: '"Plus Jakarta Sans"' }}
        >
          <CountUp end={aqi} duration={1.5} />
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', display: 'block' }}>
          AQI
        </Typography>
      </Box>
    </Box>
  );
};

export default AQIGauge;
