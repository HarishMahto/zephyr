import React, { useEffect } from 'react';
import {
  Box, Typography, Card, CardContent,
  Skeleton, Chip, Tooltip, IconButton,
} from '@mui/material';
import {
  Refresh, LocationOn, AccessTime, Air, LightbulbOutlined,
  SentimentSatisfiedAlt, SentimentNeutral, Masks, WarningAmber,
  Dangerous, ReportProblem,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { formatDistanceToNow } from 'date-fns';
import { useAQIStore } from '@/store/aqiStore';
import { useProfileStore } from '@/store/profileStore';
import { getAQILevel, POLLUTANTS } from '@/constants/aqi';
import { BRAND } from '@/theme/zephyrTheme';
import { AQIGauge } from '@/components/aqi/AQIGauge';
import { PollutantRow } from '@/components/aqi/PollutantRow';

const AQI_ICONS: Record<string, React.ReactNode> = {
  good: <SentimentSatisfiedAlt fontSize="small" />,
  moderate: <SentimentNeutral fontSize="small" />,
  sensitive: <Masks fontSize="small" />,
  unhealthy: <WarningAmber fontSize="small" />,
  veryUnhealthy: <ReportProblem fontSize="small" />,
  hazardous: <Dangerous fontSize="small" />,
};

interface AQICardProps {
  cityOverride?: string;
  compact?: boolean;
}

/** Displays live AQI gauge, level badge, pollutant breakdown, and daily advice. */
const AQICard: React.FC<AQICardProps> = ({ cityOverride, compact = false }) => {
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
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card sx={{ border: `1px solid ${mockLevel.border}`, boxShadow: `0 0 40px ${alpha(mockLevel.color, 0.1)}` }}>
        <CardContent sx={{ p: compact ? 2 : 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: compact ? 1.5 : 3 }}>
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

          <AQIGauge aqi={mockData.aqi} color={mockLevel.color} compact={compact} />

          <Box sx={{ textAlign: 'center', mt: compact ? 1.5 : 2.5, mb: compact ? 1.5 : 3 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: compact ? 2 : 2.5,
                py: compact ? 0.5 : 1,
                borderRadius: '999px',
                background: mockLevel.bg,
                border: `1px solid ${mockLevel.border}`,
              }}
            >
              <Box sx={{ color: mockLevel.color, display: 'flex' }}>{AQI_ICONS[mockLevel.iconKey]}</Box>
              <Typography variant="subtitle2" sx={{ color: mockLevel.color, fontWeight: 700, fontSize: compact ? '0.82rem' : '0.9rem' }}>
                {mockLevel.label}
              </Typography>
            </Box>
            {!compact && (
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1.5, lineHeight: 1.6, fontSize: '0.82rem' }}>
                {mockLevel.description}
              </Typography>
            )}
          </Box>

          <Box sx={{ mb: compact ? 1.5 : 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: compact ? 1 : 2 }}>
              <Air sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography
                variant="caption"
                sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.7rem' }}
              >
                Pollutants
              </Typography>
            </Box>

            {Object.entries(mockData.pollutants)
              .slice(0, compact ? 3 : undefined)
              .map(([key, value], i) => {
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

          <Box sx={{ p: 1.5, borderRadius: '12px', background: mockLevel.bg, border: `1px solid ${mockLevel.border}` }}>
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
