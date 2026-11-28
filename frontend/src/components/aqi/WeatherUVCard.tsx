import React from 'react';
import {
  Box, Card, CardContent, Typography, Grid, LinearProgress, Chip, useTheme,
} from '@mui/material';
import {
  Thermostat, WaterDrop, Air, WbSunny, Shield, Cloud,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import type { WeatherData, UVData } from '@/types';

const getUVColor = (index: number): string => {
  if (index < 3) return '#22C55E';
  if (index < 6) return '#EAB308';
  if (index < 8) return '#F97316';
  if (index < 11) return '#EF4444';
  return '#A855F7';
};

const getUVAdvice = (index: number): string => {
  if (index < 3) return 'Minimal risk. Safe for outdoor activities without extra UV protection.';
  if (index < 6) return 'Moderate UV. Wear sunglasses and SPF 30+ if outdoors for over 30 mins.';
  if (index < 8) return 'High UV. Seek shade between 10 AM – 4 PM and apply broad-spectrum SPF 50.';
  if (index < 11) return 'Very High UV. Minimize midday sun exposure; protective clothing advised.';
  return 'Extreme UV. Avoid direct sun exposure; full UV protection required.';
};

interface WeatherUVCardProps {
  weather?: WeatherData;
  uv?: UVData;
  city: string;
}

const WeatherUVCard: React.FC<WeatherUVCardProps> = ({ weather, uv, city }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const currentWeather: WeatherData = weather ?? {
    temperature: 18.5,
    humidity: 64,
    windSpeed: 7.2,
    condition: 'Fog / Haze',
  };

  const currentUV: UVData = uv ?? {
    index: 4.2,
    maxIndex: 6.1,
    level: 'Moderate',
  };

  const uvColor = getUVColor(currentUV.index);
  const uvPct = Math.min((currentUV.index / 12) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Cloud sx={{ color: BRAND.cyan, fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Weather &amp; UV Radiation
              </Typography>
            </Box>
            <Chip
              label={city}
              size="small"
              sx={{
                fontSize: '0.7rem',
                background: alpha(BRAND.cyan, 0.12),
                color: theme.palette.primary.main,
                border: `1px solid ${alpha(BRAND.cyan, 0.25)}`,
              }}
            />
          </Box>

          {/* Weather Metrics Grid */}
          <Grid container spacing={1.5} sx={{ mb: 3 }}>
            {[
              {
                icon: <Thermostat sx={{ fontSize: 18, color: '#F97316' }} />,
                label: 'Temperature',
                value: `${currentWeather.temperature.toFixed(1)}°C`,
              },
              {
                icon: <WaterDrop sx={{ fontSize: 18, color: BRAND.blue }} />,
                label: 'Humidity',
                value: `${currentWeather.humidity}%`,
              },
              {
                icon: <Air sx={{ fontSize: 18, color: BRAND.teal }} />,
                label: 'Wind Speed',
                value: `${currentWeather.windSpeed.toFixed(1)} km/h`,
              },
              {
                icon: <Cloud sx={{ fontSize: 18, color: BRAND.violet }} />,
                label: 'Condition',
                value: currentWeather.condition,
              },
            ].map((item) => (
              <Grid key={item.label} item xs={6}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: '12px',
                    background: isDark ? alpha(BRAND.slate700, 0.35) : alpha(BRAND.slate100, 0.85),
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                    {item.icon}
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                      {item.label}
                    </Typography>
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {item.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* UV Radiation Section */}
          <Box
            sx={{
              p: 2,
              borderRadius: '14px',
              background: alpha(uvColor, 0.08),
              border: `1px solid ${alpha(uvColor, 0.25)}`,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <WbSunny sx={{ fontSize: 18, color: uvColor }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  UV Index: {currentUV.index.toFixed(1)}
                </Typography>
              </Box>
              <Chip
                label={`${currentUV.level} · Max ${currentUV.maxIndex.toFixed(1)}`}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  background: alpha(uvColor, 0.18),
                  color: uvColor,
                  border: `1px solid ${alpha(uvColor, 0.35)}`,
                }}
              />
            </Box>

            <LinearProgress
              variant="determinate"
              value={uvPct}
              aria-label={`UV index ${currentUV.index}`}
              sx={{
                mb: 1.5,
                height: 6,
                background: alpha(BRAND.slate500, 0.2),
                '& .MuiLinearProgress-bar': {
                  background: `linear-gradient(90deg, #22C55E, ${uvColor})`,
                },
              }}
            />

            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.75 }}>
              <Shield sx={{ fontSize: 15, color: uvColor, mt: 0.2, flexShrink: 0 }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                {getUVAdvice(currentUV.index)}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default WeatherUVCard;
