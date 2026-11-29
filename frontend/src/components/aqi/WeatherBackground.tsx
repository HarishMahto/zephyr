/**
 * WeatherBackground — Ambient atmospheric background layer matched to weather.
 *
 * Maps live WMO weather conditions and wind speeds via {@link resolveWeatherScene}
 * onto AI-generated weather backdrop art, contrast scrims, and subtle animated
 * particles (rain drops, lightning flashes, wind streaks, solar halos, clouds).
 */
import React from 'react';
import { Box, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

export type WeatherScene = 'rain' | 'storm' | 'windy' | 'sunny' | 'fog' | 'cloudy';

const CLOUD_BG_COLORS: Record<'fog' | 'cloudy', { dark: string; light: string }> = {
  fog: { dark: 'rgba(148,163,184,0.14)', light: 'rgba(148,163,184,0.28)' },
  cloudy: { dark: 'rgba(148,163,184,0.1)', light: 'rgba(255,255,255,0.65)' },
};

/** Resolve a human-readable condition string and wind speed into a scene key. */
export const resolveWeatherScene = (condition: string, windSpeed = 0): WeatherScene => {
  const c = condition.toLowerCase();
  if (c.includes('thunder') || c.includes('storm')) return 'storm';
  if (c.includes('rain') || c.includes('drizzle') || c.includes('shower')) return 'rain';
  if (windSpeed >= 15 || c.includes('wind')) return 'windy';
  if (c.includes('fog') || c.includes('haze') || c.includes('mist') || c.includes('smog')) return 'fog';
  if (c.includes('clear') || c.includes('sun')) return 'sunny';
  return 'cloudy';
};

interface WeatherBackgroundProps {
  condition: string;
  windSpeed?: number;
}

const RAIN_DROPS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7) % 100}%`,
  delay: (i % 7) * 0.22,
  duration: 0.75 + (i % 4) * 0.18,
  height: 18 + (i % 3) * 10,
}));

const WIND_STREAKS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  top: `${10 + i * 11}%`,
  width: 140 + (i % 3) * 70,
  delay: i * 0.45,
  duration: 2.6 + (i % 3) * 0.7,
}));

const CLOUDS = [
  { id: 1, top: '8%', width: 280, height: 90, duration: 28, delay: 0 },
  { id: 2, top: '24%', width: 340, height: 105, duration: 36, delay: 4 },
  { id: 3, top: '48%', width: 240, height: 80, duration: 32, delay: 8 },
];

const WeatherBackground: React.FC<WeatherBackgroundProps> = ({
  condition,
  windSpeed = 0,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const scene = resolveWeatherScene(condition, windSpeed);

  const backdropGradient: Record<WeatherScene, string> = {
    rain: isDark
      ? 'linear-gradient(180deg, rgba(15,23,42,0.42) 0%, rgba(30,58,138,0.18) 60%, rgba(15,23,42,0.52) 100%)'
      : 'linear-gradient(180deg, rgba(219,234,254,0.28) 0%, rgba(147,197,253,0.16) 60%, rgba(241,245,249,0.35) 100%)',
    storm: isDark
      ? 'linear-gradient(180deg, rgba(15,23,42,0.45) 0%, rgba(49,46,129,0.22) 55%, rgba(15,23,42,0.55) 100%)'
      : 'linear-gradient(180deg, rgba(199,210,254,0.28) 0%, rgba(129,140,248,0.16) 55%, rgba(226,232,240,0.36) 100%)',
    windy: isDark
      ? 'linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(15,23,42,0.42) 55%, rgba(20,184,166,0.12) 100%)'
      : 'linear-gradient(135deg, rgba(165,243,252,0.22) 0%, rgba(240,249,255,0.32) 55%, rgba(153,246,228,0.22) 100%)',
    sunny: isDark
      ? 'radial-gradient(circle at 85% 12%, rgba(245,158,11,0.18) 0%, rgba(234,179,8,0.06) 35%, rgba(15,23,42,0.35) 75%)'
      : 'radial-gradient(circle at 85% 12%, rgba(251,191,36,0.24) 0%, rgba(253,224,71,0.12) 38%, rgba(255,255,255,0.22) 75%)',
    fog: isDark
      ? 'linear-gradient(180deg, rgba(71,85,105,0.22) 0%, rgba(30,41,59,0.38) 50%, rgba(51,65,85,0.28) 100%)'
      : 'linear-gradient(180deg, rgba(203,213,225,0.28) 0%, rgba(226,232,240,0.35) 50%, rgba(241,245,249,0.4) 100%)',
    cloudy: isDark
      ? 'linear-gradient(180deg, rgba(30,41,59,0.35) 0%, rgba(59,130,246,0.08) 50%, rgba(15,23,42,0.48) 100%)'
      : 'linear-gradient(180deg, rgba(224,242,254,0.25) 0%, rgba(241,245,249,0.35) 100%)',
  };

  return (
    <Box
      aria-hidden="true"
      data-testid={`weather-bg-${scene}`}
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* AI-Generated Weather Artwork Layer */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(/weather/${scene}.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: isDark ? 0.72 : 0.62,
          transition: 'opacity 0.6s ease, background-image 0.6s ease',
        }}
      />
      {/* Theme Contrast & Atmospheric Gradient Scrim */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: backdropGradient[scene],
          transition: 'background 0.6s ease',
        }}
      />
      {/* Rain & Storm Drops */}
      {(scene === 'rain' || scene === 'storm') &&
        RAIN_DROPS.map((drop) => (
          <motion.div
            key={drop.id}
            style={{
              position: 'absolute',
              top: -40,
              left: drop.left,
              width: 2,
              height: drop.height,
              borderRadius: 2,
              transform: 'rotate(12deg)',
              background: isDark
                ? 'linear-gradient(180deg, transparent, rgba(96,165,250,0.7))'
                : 'linear-gradient(180deg, transparent, rgba(37,99,235,0.45))',
            }}
            animate={{ y: ['0vh', '110vh'], opacity: [0, 0.85, 0] }}
            transition={{
              duration: scene === 'storm' ? drop.duration * 0.72 : drop.duration,
              repeat: Infinity,
              delay: drop.delay,
              ease: 'linear',
            }}
          />
        ))}

      {/* Storm Lightning Flash */}
      {scene === 'storm' && (
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(224, 231, 255, 0.32)',
          }}
          animate={{ opacity: [0, 0, 0.75, 0, 0.4, 0, 0] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            times: [0, 0.82, 0.84, 0.86, 0.88, 0.91, 1],
          }}
        />
      )}

      {/* Windy Gust Ribbons */}
      {scene === 'windy' &&
        WIND_STREAKS.map((streak) => (
          <motion.div
            key={streak.id}
            style={{
              position: 'absolute',
              top: streak.top,
              left: -240,
              width: streak.width,
              height: 3,
              borderRadius: 999,
              background: isDark
                ? 'linear-gradient(90deg, transparent, rgba(34,211,238,0.45), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(8,145,178,0.35), transparent)',
            }}
            animate={{ x: ['0vw', '130vw'], opacity: [0, 0.9, 0] }}
            transition={{
              duration: streak.duration,
              repeat: Infinity,
              delay: streak.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

      {/* Sunny Halo & Rays */}
      {scene === 'sunny' && (
        <>
          <motion.div
            style={{
              position: 'absolute',
              top: '-60px',
              right: '-40px',
              width: 340,
              height: 340,
              borderRadius: '50%',
              background: isDark
                ? 'radial-gradient(circle, rgba(251,191,36,0.32) 0%, rgba(245,158,11,0.08) 55%, transparent 75%)'
                : 'radial-gradient(circle, rgba(251,191,36,0.48) 0%, rgba(245,158,11,0.16) 55%, transparent 75%)',
              filter: 'blur(8px)',
            }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            style={{
              position: 'absolute',
              top: '30px',
              right: '40px',
              width: 110,
              height: 110,
              borderRadius: '50%',
              border: `2px dashed ${isDark ? 'rgba(251,191,36,0.22)' : 'rgba(217,119,6,0.28)'}`,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          />
        </>
      )}

      {/* Fog / Haze & Cloudy Drifting Layers */}
      {(scene === 'fog' || scene === 'cloudy') &&
        CLOUDS.map((cloud) => (
          <motion.div
            key={cloud.id}
            style={{
              position: 'absolute',
              top: cloud.top,
              left: '-360px',
              width: cloud.width,
              height: cloud.height,
              borderRadius: '999px',
              background: CLOUD_BG_COLORS[scene][isDark ? 'dark' : 'light'],
              filter: scene === 'fog' ? 'blur(26px)' : 'blur(18px)',
            }}
            animate={{ x: ['0vw', '135vw'] }}
            transition={{
              duration: cloud.duration,
              repeat: Infinity,
              delay: cloud.delay,
              ease: 'linear',
            }}
          />
        ))}
    </Box>
  );
};

export default WeatherBackground;
