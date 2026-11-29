import React from 'react';
import { Box } from '@mui/material';
import { HeroSection } from '@/components/home/HeroSection';
import { StatsSection } from '@/components/home/StatsSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { CtaSection } from '@/components/home/CtaSection';

/** Main landing page composing hero, stats, feature grid, and CTA sections. */
const HomePage: React.FC = () => (
  <Box component="main">
    <HeroSection />
    <StatsSection />
    <FeaturesSection />
    <CtaSection />
  </Box>
);

export default HomePage;
