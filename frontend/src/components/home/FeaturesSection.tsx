/**
 * FeaturesSection — Six-card feature showcase grid on the Home page.
 *
 * Each card animates into view using Framer Motion's `whileInView` trigger.
 * Cards highlight on hover with a colour-matched border and an icon rotation
 * micro-animation via CSS transition.
 *
 * Features presented:
 *  - AI-Powered Chat (Gemini 2.0)
 *  - Real-Time AQI Dashboard
 *  - Family Profiles
 *  - Personalised Eco Tips
 *  - Health Impact Insights
 *  - Instant AQI Alerts
 */
import React from 'react';
import { Box, Card, CardContent, Chip, Container, Grid, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { Chat, Dashboard, Shield, Bolt, People, Spa } from '@mui/icons-material';
import { BRAND } from '@/theme/zephyrTheme';

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  delay: number;
}

const FEATURES: FeatureItem[] = [
  {
    icon: <Chat sx={{ fontSize: 28 }} />,
    title: 'AI-Powered Chat',
    description: 'Ask Zephyr anything about air quality, indoor air hacks, mask recommendations, or sustainable living. Powered by Google Gemini 2.0.',
    color: BRAND.cyan,
    delay: 0,
  },
  {
    icon: <Dashboard sx={{ fontSize: 28 }} />,
    title: 'Real-Time AQI Dashboard',
    description: 'Live PM2.5, PM10, NO₂, O₃ readings from 11,000+ global monitoring stations with 10-minute refresh and 7-day forecasts.',
    color: BRAND.blue,
    delay: 0.1,
  },
  {
    icon: <People sx={{ fontSize: 28 }} />,
    title: 'Family Profiles',
    description: 'Tailored advice based on your household — children, elderly, respiratory conditions, and lifestyle factors all considered.',
    color: BRAND.violet,
    delay: 0.2,
  },
  {
    icon: <Spa sx={{ fontSize: 28 }} />,
    title: 'Personalised Eco Tips',
    description: 'Actionable daily tips organized by category: morning routines, indoor air, commute alternatives, and sustainable product swaps.',
    color: BRAND.emerald,
    delay: 0.3,
  },
  {
    icon: <Shield sx={{ fontSize: 28 }} />,
    title: 'Health Impact Insights',
    description: 'Understand exactly how each action reduces your exposure. See real CO₂ savings and health benefit metrics for every suggestion.',
    color: BRAND.amber,
    delay: 0.4,
  },
  {
    icon: <Bolt sx={{ fontSize: 28 }} />,
    title: 'Instant Alerts',
    description: 'Smart notifications when AQI spikes above your personal threshold, with immediate protective action recommendations.',
    color: '#F43F5E',
    delay: 0.5,
  },
];

/**
 * Individual animated feature card used inside {@link FeaturesSection}.
 * Fades and slides up when it enters the viewport for the first time.
 */
const FeatureCard: React.FC<FeatureItem> = ({ icon, title, description, color, delay }) => (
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

/** Six-card feature showcase section on the Home page. */
const FeaturesSection: React.FC = () => (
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
        {FEATURES.map((feature) => (
          <Grid key={feature.title} item xs={12} sm={6} md={4}>
            <FeatureCard {...feature} />
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

export default FeaturesSection;
