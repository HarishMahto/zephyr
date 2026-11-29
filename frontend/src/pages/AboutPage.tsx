/**
 * AboutPage — Project mission, methodology, technology stack, and data sources.
 */
import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
  Chip, Divider, Link as MuiLink, useTheme,
} from '@mui/material';
import { OpenInNew, Air, Shield, Spa } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';

const ABOUT_PILLARS = [
  {
    icon: <Air />,
    color: BRAND.cyan,
    title: 'The Problem',
    content:
      'Air pollution kills 7 million people annually (WHO). Urban families, especially those with children and elderly members, face daily exposure to PM2.5, NO₂, and ozone without clear guidance on how to protect themselves.',
  },
  {
    icon: <Shield />,
    color: BRAND.blue,
    title: 'Our Approach',
    content:
      'Zephyr combines real-time AQI data from 11,000+ global monitoring stations with Google Gemini AI to deliver hyper-personalized, context-aware guidance — not generic advice — for each unique family situation.',
  },
  {
    icon: <Spa />,
    color: BRAND.emerald,
    title: 'The Impact',
    content:
      'By helping families understand and act on air quality data, Zephyr aims to prevent pollution-related illness and inspire sustainable behavioral change that reduces overall urban air pollution.',
  },
] as const;

const DATA_SOURCES = [
  { name: 'World Air Quality Index (WAQI)', url: 'https://waqi.info', desc: 'Real-time AQI from 11,000+ stations globally' },
  { name: 'Open-Meteo', url: 'https://open-meteo.com', desc: 'Free weather & air quality forecast API' },
  { name: 'Google Gemini AI', url: 'https://ai.google.dev', desc: 'Multi-turn conversational AI backbone' },
] as const;

/**
 * Informational overview page explaining Zephyr's architecture and mission.
 */
const AboutPage: React.FC = () => {
  const theme = useTheme();
  const techStack = [
    { label: 'React + Vite', color: BRAND.cyan },
    { label: 'TypeScript', color: BRAND.blue },
    { label: 'Material UI', color: BRAND.violet },
    { label: 'Framer Motion', color: '#F472B6' },
    { label: 'FastAPI', color: BRAND.emerald },
    { label: 'Google Gemini', color: BRAND.amber },
    { label: 'Zustand', color: BRAND.rose },
    { label: 'Vercel', color: theme.palette.text.primary },
    { label: 'OpenAQ', color: '#06B6D4' },
    { label: 'Open-Meteo', color: '#10B981' },
  ];

  return (
    <Box component="main" sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Box
              component="img"
              src="/logo.jpg"
              alt="Zephyr logo"
              sx={{
                width: 84,
                height: 84,
                borderRadius: '24px',
                objectFit: 'cover',
                mx: 'auto',
                mb: 3,
                display: 'block',
                boxShadow: `0 0 40px ${alpha(BRAND.cyan, 0.35)}`,
              }}
            />
            <Typography variant="h2" sx={{ mb: 2 }}>
              About <span className="gradient-text">Zephyr</span>
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto', lineHeight: 1.8 }}>
              Zephyr is a GenAI-powered assistant that helps families and communities
              navigate severe winter smog and urban air pollution using real-time data
              and personalized AI recommendations.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {ABOUT_PILLARS.map((item) => (
              <Grid key={item.title} item xs={12} md={4}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  style={{ height: '100%' }}
                >
                  <Card sx={{ height: '100%' }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ color: item.color, mb: 2 }}>{item.icon}</Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5, color: item.color }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                        {item.content}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          <Divider sx={{ my: 6 }} />

          <Box sx={{ mb: 6 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
              Technology Stack
            </Typography>
            <Grid container spacing={2} justifyContent="center">
              {techStack.map((tech) => (
                <Grid key={tech.label} item>
                  <Chip
                    label={tech.label}
                    sx={{
                      background: alpha(tech.color, 0.1),
                      border: `1px solid ${alpha(tech.color, 0.3)}`,
                      color: tech.color,
                      fontWeight: 600,
                      fontSize: '0.82rem',
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
              Data Sources
            </Typography>
            <Grid container spacing={2}>
              {DATA_SOURCES.map((source) => (
                <Grid key={source.name} item xs={12} md={4}>
                  <Card>
                    <CardContent sx={{ p: 2.5 }}>
                      <MuiLink
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                          color: BRAND.cyan,
                          fontWeight: 600,
                          mb: 1,
                          textDecoration: 'none',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        {source.name}
                        <OpenInNew sx={{ fontSize: 14 }} />
                      </MuiLink>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {source.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default AboutPage;
