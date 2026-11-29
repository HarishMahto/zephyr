import React, { useMemo, useRef } from 'react';
import {
  Box, Typography, Button, Container, Grid, Chip, useTheme,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Dashboard, Bolt, ArrowForward, WifiTethering,
  CheckCircleOutline, LockOutlined, Public, LocationOn, Masks,
} from '@mui/icons-material';
import { TypeAnimation } from 'react-type-animation';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { ROUTES } from '@/constants/routes';

const TRUST_BADGES = [
  { icon: <CheckCircleOutline sx={{ fontSize: 15, color: BRAND.emerald }} />, text: 'Free to use' },
  { icon: <LockOutlined sx={{ fontSize: 15, color: BRAND.cyan }} />, text: 'Privacy-first' },
  { icon: <Public sx={{ fontSize: 15, color: BRAND.blue }} />, text: '11,000+ AQI stations' },
  { icon: <Bolt sx={{ fontSize: 15, color: BRAND.amber }} />, text: 'Real-time data' },
];

const HERO_POLLUTANTS = ['PM2.5', 'NO₂', 'O₃'];

/** Deterministic ambient floating particles behind the hero section. */
const Particles: React.FC = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        size: ((i * 7) % 4) + 2,
        color: i % 3 === 0 ? BRAND.cyan : i % 3 === 1 ? BRAND.blue : BRAND.violet,
        left: `${(i * 17 + 5) % 100}%`,
        top: `${(i * 23 + 11) % 100}%`,
        opacity: 0.15 + ((i * 3) % 4) * 0.08,
        yOffset: -20 - ((i * 13) % 50),
        xOffset: ((i * 11) % 30) - 15,
        duration: 6 + ((i * 5) % 8),
        delay: (i % 5) * 0.8,
      })),
    [],
  );

  return (
    <Box
      sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.color,
            left: p.left,
            top: p.top,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, p.yOffset, 0],
            x: [0, p.xOffset, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}
    </Box>
  );
};

/** Landing page hero section with animated headline, CTAs, and live AQI preview. */
export const HeroSection: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <Box
      ref={heroRef}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        pt: 10,
      }}
    >
      <Particles />

      {/* Background gradient orbs */}
      <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Box sx={{
          position: 'absolute', top: '15%', left: '10%', width: 400, height: 400,
          borderRadius: '50%', background: `radial-gradient(circle, ${alpha(BRAND.cyan, 0.08)} 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }} />
        <Box sx={{
          position: 'absolute', top: '30%', right: '15%', width: 350, height: 350,
          borderRadius: '50%', background: `radial-gradient(circle, ${alpha(BRAND.violet, 0.08)} 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }} />
        <Box sx={{
          position: 'absolute', bottom: '20%', left: '40%', width: 300, height: 300,
          borderRadius: '50%', background: `radial-gradient(circle, ${alpha(BRAND.blue, 0.06)} 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }} />
      </Box>

      <motion.div style={{ y: heroY, opacity: heroOpacity, width: '100%' }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 4 } }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Chip
                    icon={<WifiTethering sx={{ fontSize: '14px !important', color: `${BRAND.cyan} !important` }} />}
                    label="Powered by Google Gemini AI"
                    size="small"
                    sx={{
                      background: alpha(BRAND.cyan, 0.1),
                      border: `1px solid ${alpha(BRAND.cyan, 0.25)}`,
                      color: BRAND.cyan,
                      fontWeight: 600,
                      fontSize: '0.78rem',
                    }}
                  />
                </Box>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <Typography
                  variant="h1"
                  sx={{ fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.2rem' }, mb: 2, color: 'text.primary' }}
                >
                  <span>Breathe{' '}</span>
                  <span className="gradient-text" style={{ display: 'inline-block' }}>Smarter.</span>
                  <br />
                  <span>Live{' '}</span>
                  <span className="gradient-text" style={{ display: 'inline-block' }}>Cleaner.</span>
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <Typography
                  variant="h5"
                  sx={{ color: 'text.secondary', mb: 4, fontWeight: 400, lineHeight: 1.6, fontSize: { xs: '1rem', md: '1.2rem' } }}
                >
                  Your AI guardian against winter smog and urban air pollution — personalized{' '}
                  <Box component="span" sx={{ color: BRAND.cyan, fontWeight: 600 }}>
                    <TypeAnimation
                      sequence={[
                        'daily routines', 2000,
                        'indoor air hacks', 2000,
                        'commute alternatives', 2000,
                        'health advice', 2000,
                        'impact insights', 2000,
                      ]}
                      wrapper="span"
                      speed={50}
                      repeat={Infinity}
                    />
                  </Box>
                  {' '}for your family.
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
              >
                <Button
                  component={Link}
                  to={ROUTES.CHAT}
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{ py: 1.5, px: 4, fontSize: '1rem' }}
                >
                  Talk to Zephyr
                </Button>
                <Button
                  component={Link}
                  to={ROUTES.DASHBOARD}
                  variant="outlined"
                  size="large"
                  startIcon={<Dashboard />}
                  sx={{ py: 1.5, px: 3.5, fontSize: '1rem' }}
                >
                  View AQI Dashboard
                </Button>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
                <Box sx={{ display: 'flex', gap: 2.5, mt: 4, flexWrap: 'wrap' }}>
                  {TRUST_BADGES.map((badge) => (
                    <Box key={badge.text} sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                      {badge.icon}
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.78rem' }}>
                        {badge.text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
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
                    background: 'linear-gradient(135deg, rgba(6,182,212,0.08) 0%, rgba(59,130,246,0.08) 50%, rgba(139,92,246,0.08) 100%)',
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
                    {HERO_POLLUTANTS.map((p) => (
                      <Chip
                        key={p}
                        label={p}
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
            </Grid>
          </Grid>
        </Container>
      </motion.div>
    </Box>
  );
};
