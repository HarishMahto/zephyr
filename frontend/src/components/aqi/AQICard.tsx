import React, { useEffect } from 'react';
import {
  Box, Typography, Card, CardContent,
  Skeleton, Chip, LinearProgress, Tooltip, IconButton,
} from '@mui/material';
import {
  Refresh, LocationOn, AccessTime, Air, LightbulbOutlined,
  SentimentSatisfiedAlt, SentimentNeutral, Masks, WarningAmber,
  Dangerous, ReportProblem,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useAQIStore } from '@/store/aqiStore';
import { useProfileStore } from '@/store/profileStore';
import { getAQILevel, POLLUTANTS } from '@/constants/aqi';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { formatDistanceToNow } from 'date-fns';

const AQI_ICONS: Record<string, React.ReactNode> = {
  good: <SentimentSatisfiedAlt fontSize="small" />,
  moderate: <SentimentNeutral fontSize="small" />,
  sensitive: <Masks fontSize="small" />,
  unhealthy: <WarningAmber fontSize="small" />,
  veryUnhealthy: <ReportProblem fontSize="small" />,
  hazardous: <Dangerous fontSize="small" />,
};

// ── AQI Gauge ─────────────────────────────────────────────────────────────────
const AQIGauge: React.FC<{ aqi: number; color: string }> = ({ aqi, color }) => {
  const pct = Math.min((aqi / 500) * 100, 100);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <Box
      sx={{ position: 'relative', width: 160, height: 160, mx: 'auto' }}
      role="img"
      aria-label={`AQI gauge: ${aqi}`}
    >
      <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
        {/* Track */}
        <circle
          cx="80" cy="80" r="54"
          fill="none"
          stroke="rgba(148,163,184,0.1)"
          strokeWidth="12"
        />
        {/* Progress */}
        <motion.circle
          cx="80" cy="80" r="54"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      {/* Center text */}
      <Box
        sx={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}
      >
        <Typography
          variant="h3"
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

// ── Pollutant row ─────────────────────────────────────────────────────────────
const PollutantRow: React.FC<{
  label: string; value: number; unit: string;
  description: string; threshold: number; delay: number;
}> = ({ label, value, unit, description, threshold, delay }) => {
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
                color: 'text.secondary', fontWeight: 600,
                fontSize: '0.78rem', cursor: 'default',
              }}
              dangerouslySetInnerHTML={{ __html: label }}
            />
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

// ── Main AQICard ──────────────────────────────────────────────────────────────
interface AQICardProps {
  cityOverride?: string;
}

const AQICard: React.FC<AQICardProps> = ({ cityOverride }) => {
  const { data, isLoading, error, loadAQI } = useAQIStore();
  const { profile } = useProfileStore();

  useEffect(() => {
    const city = cityOverride ?? profile?.city ?? 'Delhi';
    loadAQI(city);
  }, [loadAQI, cityOverride, profile?.city]);

  if (isLoading && !data) {
    return (
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Skeleton variant="circular" width={160} height={160} sx={{ mx: 'auto', mb: 2 }} />
          <Skeleton variant="text" width="60%" sx={{ mx: 'auto', mb: 1 }} />
          <Skeleton variant="text" width="80%" sx={{ mx: 'auto' }} />
        </CardContent>
      </Card>
    );
  }

  if (error && !data) {
    return (
      <Card>
        <CardContent sx={{ p: 3, textAlign: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1, color: 'error.main' }}>
            <WarningAmber fontSize="small" />
            <Typography color="error">{error}</Typography>
          </Box>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Showing demo data. Please check your connection.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const mockData = data ?? {
    city: 'Delhi',
    aqi: 178,
    dominantPollutant: 'pm25',
    timestamp: new Date().toISOString(),
    pollutants: { pm25: 68.4, pm10: 142.1, no2: 58.3, o3: 24.6, co: 0.8, so2: 12.4 },
  };

  const mockLevel = getAQILevel(mockData.aqi);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card
        sx={{
          border: `1px solid ${mockLevel.border}`,
          boxShadow: `0 0 40px ${alpha(mockLevel.color, 0.1)}`,
        }}
      >
        <CardContent sx={{ p: 3 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                <LocationOn sx={{ fontSize: 16, color: BRAND.cyan }} />
                <Typography variant="subtitle2" sx={{ color: BRAND.cyan, fontWeight: 600, fontSize: '0.85rem' }}>
                  {mockData.city}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <AccessTime sx={{ fontSize: 13, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem' }}>
                  {formatDistanceToNow(new Date(mockData.timestamp), { addSuffix: true })}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              {isLoading && (
                <Chip
                  label="Updating..."
                  size="small"
                  sx={{ fontSize: '0.65rem', height: 20, background: alpha(BRAND.cyan, 0.1), color: 'primary.main' }}
                />
              )}
              <Tooltip title="Refresh AQI">
                <IconButton
                  size="small"
                  onClick={() => loadAQI(mockData.city)}
                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                  aria-label="Refresh air quality data"
                >
                  <Refresh fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Gauge */}
          <AQIGauge aqi={mockData.aqi} color={mockLevel.color} />

          {/* Level badge */}
          <Box sx={{ textAlign: 'center', mt: 2.5, mb: 3 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2.5,
                py: 1,
                borderRadius: '999px',
                background: mockLevel.bg,
                border: `1px solid ${mockLevel.border}`,
              }}
            >
              <Box sx={{ color: mockLevel.color, display: 'flex' }}>
                {AQI_ICONS[mockLevel.iconKey]}
              </Box>
              <Typography
                variant="subtitle2"
                sx={{ color: mockLevel.color, fontWeight: 700, fontSize: '0.9rem' }}
              >
                {mockLevel.label}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary', mt: 1.5, lineHeight: 1.6, fontSize: '0.82rem' }}
            >
              {mockLevel.description}
            </Typography>
          </Box>

          {/* Dominant pollutant */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 2 }}>
              <Air sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.7rem' }}>
                Pollutants
              </Typography>
            </Box>

            {Object.entries(mockData.pollutants).map(([key, value], i) => {
              const meta = POLLUTANTS[key as keyof typeof POLLUTANTS];
              if (!meta || value === undefined) return null;
              return (
                <PollutantRow
                  key={key}
                  label={meta.label}
                  value={value as number}
                  unit={meta.unit}
                  description={meta.description}
                  threshold={meta.dangerThreshold}
                  delay={i * 0.08}
                />
              );
            })}
          </Box>

          {/* Advice chip */}
          <Box
            sx={{
              p: 1.5,
              borderRadius: '12px',
              background: mockLevel.bg,
              border: `1px solid ${mockLevel.border}`,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: mockLevel.color }}>
              <LightbulbOutlined sx={{ fontSize: 15 }} />
              <Typography variant="caption" sx={{ color: mockLevel.color, fontWeight: 600 }}>
                Today&apos;s Advice
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.6, mt: 0.5, display: 'block' }}>
              {mockLevel.advice}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AQICard;
