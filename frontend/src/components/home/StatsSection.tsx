/**
 * StatsSection — Animated platform-statistics band on the Home page.
 *
 * Four counters (AQI stations, people affected, accuracy, cities) animate
 * into view when the section enters the viewport, using react-countup with
 * scroll-spy.  The band sits between the Hero and Features sections as a
 * social-proof element.
 */
import React from 'react';
import { Box, Container, Grid, Typography, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { BRAND } from '@/theme/zephyrTheme';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  color: string;
}

const STATS: StatItem[] = [
  { value: 11000, suffix: '+', label: 'AQI monitoring stations', color: BRAND.cyan },
  { value: 7, suffix: 'B+', label: 'People affected by air pollution', color: BRAND.violet },
  { value: 95, suffix: '%', label: 'Accuracy of AI recommendations', color: BRAND.emerald },
  { value: 200, suffix: '+', label: 'Cities supported globally', color: BRAND.amber },
];

/**
 * Individual animated counter card used inside {@link StatsSection}.
 * Triggers the counter animation once when it scrolls into view.
 */
const StatCard: React.FC<StatItem> = ({ value, suffix, label, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <Box sx={{ textAlign: 'center' }}>
      <Typography
        variant="h3"
        sx={{ fontWeight: 800, fontFamily: '"Plus Jakarta Sans"', lineHeight: 1 }}
      >
        <span style={{ color }}>
          <CountUp end={value} duration={2.5} enableScrollSpy scrollSpyOnce />
        </span>
        <span style={{ color, fontSize: '1.5rem' }}>{suffix}</span>
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
        {label}
      </Typography>
    </Box>
  </motion.div>
);

/**
 * Animated platform statistics band with scroll-triggered CountUp counters.
 * Rendered between the Hero and Features sections on the Home page.
 */
const StatsSection: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        py: 10,
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`,
        background: isDark ? alpha(BRAND.slate800, 0.3) : alpha(BRAND.slate200, 0.4),
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="center">
          {STATS.map((stat) => (
            <Grid key={stat.label} item xs={6} md={3}>
              <StatCard {...stat} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default StatsSection;
