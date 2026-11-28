import React, { useRef } from 'react';
import {
  Box, Typography, Button, Container, Grid, Card,
  CardContent, Chip, useTheme,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Chat, Dashboard, Shield, Bolt, People,
  ArrowForward, WifiTethering, Spa, CheckCircleOutline,
  LockOutlined, Public, LocationOn, Masks,
} from '@mui/icons-material';
import { TypeAnimation } from 'react-type-animation';
import CountUp from 'react-countup';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { ROUTES } from '@/constants/routes';

// ── Floating particles ─────────────────────────────────────────────────────────
const Particles: React.FC = () => (
  <Box
    sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}
    aria-hidden="true"
  >
    {Array.from({ length: 20 }).map((_, i) => (
      <motion.div
        key={i}
        style={{
          position: 'absolute',
          width: Math.random() * 4 + 2,
          height: Math.random() * 4 + 2,
          borderRadius: '50%',
          background: i % 3 === 0 ? BRAND.cyan : i % 3 === 1 ? BRAND.blue : BRAND.violet,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          opacity: Math.random() * 0.4 + 0.1,
        }}
        animate={{
          y: [0, Math.random() * -60 - 20, 0],
          x: [0, Math.random() * 30 - 15, 0],
          opacity: [0.1, 0.5, 0.1],
        }}
        transition={{
          duration: Math.random() * 8 + 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: Math.random() * 4,
        }}
      />
    ))}
  </Box>
);

// ── Stat card ─────────────────────────────────────────────────────────────────
interface StatCardProps { value: number; suffix: string; label: string; color: string }
const StatCard: React.FC<StatCardProps> = ({ value, suffix, label, color }) => (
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
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>{label}</Typography>
    </Box>
  </motion.div>
);

// ── Feature card ──────────────────────────────────────────────────────────────
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  delay: number;
}
const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    style={{ height: '100%' }}
  >
    <Card
      sx={{
        height: '100%',
        p: 1,
        '&:hover': {
          border: `1px solid ${alpha(color, 0.4)}`,
          '& .feature-icon': { transform: 'scale(1.1) rotate(5deg)' },
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          className="feature-icon"
          sx={{
            width: 56,
            height: 56,
            borderRadius: '16px',
            background: alpha(color, 0.12),
            border: `1px solid ${alpha(color, 0.25)}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2.5,
            transition: 'transform 0.3s ease',
            color,
          }}
        >
          {icon}
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  </motion.div>
);

// ── Main HomePage ─────────────────────────────────────────────────────────────
const HomePage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <Box component="main">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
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
                {/* Badge */}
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

                {/* Headline */}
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
                    <span
                      className="gradient-text"
                      style={{ display: 'inline-block' }}
                    >
                      Smarter.
                    </span>
                    <br />
                    <span>Live{' '}</span>
                    <span
                      className="gradient-text"
                      style={{ display: 'inline-block' }}
                    >
                      Cleaner.
                    </span>
                  </Typography>
                </motion.div>

                {/* Typewriter subtitle */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <Typography
                    variant="h5"
                    sx={{ color: 'text.secondary', mb: 4, fontWeight: 400, lineHeight: 1.6, fontSize: { xs: '1rem', md: '1.2rem' } }}
                  >
                    Your AI guardian against winter smog and urban air pollution —
                    personalized{' '}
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

                {/* CTA buttons */}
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

                {/* Trust badges */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <Box sx={{ display: 'flex', gap: 2.5, mt: 4, flexWrap: 'wrap' }}>
                    {[
                      { icon: <CheckCircleOutline sx={{ fontSize: 15, color: BRAND.emerald }} />, text: 'Free to use' },
                      { icon: <LockOutlined sx={{ fontSize: 15, color: BRAND.cyan }} />, text: 'Privacy-first' },
                      { icon: <Public sx={{ fontSize: 15, color: BRAND.blue }} />, text: '11,000+ AQI stations' },
                      { icon: <Bolt sx={{ fontSize: 15, color: BRAND.amber }} />, text: 'Real-time data' },
                    ].map((badge) => (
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

              {/* Hero visual */}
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
                    {/* Animated rings */}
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

                    {/* Center logo */}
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

                    {/* AQI mockup */}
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
                      {['PM2.5', 'NO₂', 'O₃'].map((p) => (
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

      {/* ── STATS ─────────────────────────────────────────────────────────── */}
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
            {[
              { value: 11000, suffix: '+', label: 'AQI monitoring stations', color: BRAND.cyan },
              { value: 7, suffix: 'B+', label: 'People affected by air pollution', color: BRAND.violet },
              { value: 95, suffix: '%', label: 'Accuracy of AI recommendations', color: BRAND.emerald },
              { value: 200, suffix: '+', label: 'Cities supported globally', color: BRAND.amber },
            ].map((stat) => (
              <Grid key={stat.label} item xs={6} md={3}>
                <StatCard {...stat} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── FEATURES ──────────────────────────────────────────────────────── */}
      <Box sx={{ py: 12 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Chip
                label="Features"
                sx={{
                  mb: 2,
                  background: alpha(BRAND.violet, 0.1),
                  border: `1px solid ${alpha(BRAND.violet, 0.3)}`,
                  color: '#A78BFA',
                  fontWeight: 600,
                }}
              />
              <Typography variant="h2" sx={{ mb: 2, fontSize: { xs: '2rem', md: '2.75rem' } }}>
                Everything you need to{' '}
                <span className="gradient-text">stay protected</span>
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 560, mx: 'auto', lineHeight: 1.8 }}>
                Zephyr combines real-time air quality data with Gemini AI to deliver
                hyper-personalized guidance for every family.
              </Typography>
            </motion.div>
          </Box>

          <Grid container spacing={3}>
            {[
              {
                icon: <Chat sx={{ fontSize: 28 }} />,
                title: 'AI-Powered Chat',
                description: 'Ask Zephyr anything about air quality, indoor air hacks, mask recommendations, or sustainable living. Powered by Google Gemini 2.0.',
                color: BRAND.cyan, delay: 0,
              },
              {
                icon: <Dashboard sx={{ fontSize: 28 }} />,
                title: 'Real-Time AQI Dashboard',
                description: 'Live PM2.5, PM10, NO₂, O₃ readings from 11,000+ global monitoring stations with 10-minute refresh and 7-day forecasts.',
                color: BRAND.blue, delay: 0.1,
              },
              {
                icon: <People sx={{ fontSize: 28 }} />,
                title: 'Family Profiles',
                description: 'Tailored advice based on your household — children, elderly, respiratory conditions, and lifestyle factors all considered.',
                color: BRAND.violet, delay: 0.2,
              },
              {
                icon: <Spa sx={{ fontSize: 28 }} />,
                title: 'Personalised Eco Tips',
                description: 'Actionable daily tips organized by category: morning routines, indoor air, commute alternatives, and sustainable product swaps.',
                color: BRAND.emerald, delay: 0.3,
              },
              {
                icon: <Shield sx={{ fontSize: 28 }} />,
                title: 'Health Impact Insights',
                description: 'Understand exactly how each action reduces your exposure. See real CO₂ savings and health benefit metrics for every suggestion.',
                color: BRAND.amber, delay: 0.4,
              },
              {
                icon: <Bolt sx={{ fontSize: 28 }} />,
                title: 'Instant Alerts',
                description: 'Smart notifications when AQI spikes above your personal threshold, with immediate protective action recommendations.',
                color: '#F43F5E', delay: 0.5,
              },
            ].map((feature) => (
              <Grid key={feature.title} item xs={12} sm={6} md={4}>
                <FeatureCard {...feature} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA BANNER ────────────────────────────────────────────────────── */}
      <Box sx={{ py: 12, position: 'relative', overflow: 'hidden' }}>
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(59,130,246,0.06) 50%, rgba(139,92,246,0.06) 100%)',
          }}
        />
        <Container maxWidth="md" sx={{ position: 'relative', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              sx={{ mb: 2, fontSize: { xs: '1.75rem', md: '2.5rem' } }}
            >
              Ready to breathe{' '}
              <span className="gradient-text">better today?</span>
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5, lineHeight: 1.8 }}>
              Set up your family profile and get your first personalized air quality report
              in under 2 minutes. It&apos;s free, no account required.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                component={Link}
                to={ROUTES.CHAT}
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{ py: 1.75, px: 5, fontSize: '1.05rem' }}
              >
                Get Started Free
              </Button>
              <Button
                component={Link}
                to={ROUTES.DASHBOARD}
                variant="outlined"
                size="large"
                sx={{ py: 1.75, px: 4, fontSize: '1.05rem' }}
              >
                See Live AQI Map
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
