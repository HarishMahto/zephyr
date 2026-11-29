/**
 * CtaSection — Bottom call-to-action banner on the Home page.
 *
 * Presents a gradient-background panel with a headline, brief copy, and two
 * CTA buttons ("Get Started Free" → chat, "See Live AQI Map" → dashboard).
 * The entire block animates in with Framer Motion when it enters the viewport.
 */
import React from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '@/constants/routes';

/**
 * Conversion-optimised CTA banner rendered at the bottom of the Home page.
 */
const CtaSection: React.FC = () => (
  <Box sx={{ py: 12, position: 'relative', overflow: 'hidden' }}>
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(59,130,246,0.06) 50%, rgba(139,92,246,0.06) 100%)',
      }}
    />
    <Container maxWidth="md" sx={{ position: 'relative', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Typography variant="h2" sx={{ mb: 2, fontSize: { xs: '1.75rem', md: '2.5rem' } }}>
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
);

export default CtaSection;
