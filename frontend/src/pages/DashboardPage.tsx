import React, { useState } from 'react';
import {
  Box, Container, Grid, Typography, Card, CardContent,
  Button, Tab, Tabs,
} from '@mui/material';
import { Dashboard, Air, Lightbulb, Person, LocationOn, Home } from '@mui/icons-material';
import { motion } from 'framer-motion';
import AQICard from '@/components/aqi/AQICard';
import TipCard from '@/components/tips/TipCard';
import ProfileSetup from '@/components/profile/ProfileSetup';
import { useProfileStore } from '@/store/profileStore';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import type { Tip } from '@/types';

const DEMO_TIPS: Tip[] = [
  {
    id: '1',
    category: 'morning',
    title: 'Check AQI before opening windows',
    description: 'Make it your morning habit to check the AQI index before ventilating your home. On high-pollution mornings, keep windows closed until after 10 AM when inversion layers typically lift.',
    impact: 'Reduces indoor PM2.5 by up to 40%',
    co2Saved: 0,
    difficulty: 'easy',
    tags: ['morning', 'indoor', 'ventilation'],
  },
  {
    id: '2',
    category: 'indoor',
    title: 'Spider plants & peace lilies for indoor air',
    description: 'NASA studies show spider plants can remove up to 95% of formaldehyde. Place one pot per 100 sq ft for measurable indoor air improvement.',
    impact: 'Removes VOCs, formaldehyde, benzene',
    co2Saved: 50,
    difficulty: 'easy',
    tags: ['plants', 'VOC', 'natural'],
  },
  {
    id: '3',
    category: 'commute',
    title: 'Metro + cycle last mile combo',
    description: 'Switching just 2 days per week from car to metro reduces your annual carbon footprint by approximately 1.5 tonnes CO₂, while avoiding peak-hour smog exposure inside car cabins.',
    impact: 'Saves 1.5 tonnes CO₂ annually',
    co2Saved: 4100,
    difficulty: 'medium',
    tags: ['transit', 'carbon', 'commute'],
  },
  {
    id: '4',
    category: 'sustainable',
    title: 'Switch to beeswax or soy candles',
    description: 'Paraffin candles release benzene and toluene — known carcinogens. Beeswax candles actually emit negative ions that neutralize airborne pollutants and allergens.',
    impact: 'Eliminates indoor VOC source',
    co2Saved: 20,
    difficulty: 'easy',
    tags: ['candles', 'VOC', 'swap'],
  },
  {
    id: '5',
    category: 'health',
    title: 'N95 mask protocol for children',
    description: 'On AQI > 150 days, fit-tested N95 masks for children reduce PM2.5 inhalation by 95%. Ensure proper fit — gaps around the nose negate effectiveness completely.',
    impact: '95% reduction in PM2.5 inhalation',
    co2Saved: 0,
    difficulty: 'medium',
    tags: ['mask', 'children', 'protection'],
  },
  {
    id: '6',
    category: 'morning',
    title: 'Cold-start car warm-up elimination',
    description: 'Modern fuel-injected cars warm up better when driven gently — idling for 10 minutes emits the same pollution as driving 8 km. Drive immediately, but gently for the first 2 minutes.',
    impact: 'Cuts cold-start emissions by 50%',
    co2Saved: 320,
    difficulty: 'easy',
    tags: ['car', 'idling', 'morning'],
  },
];

const DashboardPage: React.FC = () => {
  const { profile, isComplete } = useProfileStore();
  const [activeTab, setActiveTab] = useState(0);
  const [showProfile, setShowProfile] = useState(false);

  if (!isComplete || showProfile) {
    return (
      <Container maxWidth="sm" sx={{ pt: 14, pb: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              {isComplete ? 'Update' : 'Set up'} your{' '}
              <span className="gradient-text">family profile</span>
            </Typography>
            <Typography variant="body1" sx={{ color: BRAND.slate400 }}>
              Help Zephyr personalize your air quality recommendations
            </Typography>
          </Box>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <ProfileSetup onComplete={() => setShowProfile(false)} />
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    );
  }

  return (
    <Box component="main" sx={{ pt: 10, pb: 8 }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Dashboard sx={{ color: BRAND.cyan, fontSize: 22 }} />
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  Air Quality Dashboard
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary', flexWrap: 'wrap' }}>
                <LocationOn sx={{ fontSize: 16, color: BRAND.cyan }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {profile?.city} · Family of {profile?.familySize}
                  {profile?.hasChildren && ' · Children'}
                  {profile?.hasElderly && ' · Elderly'}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<Person sx={{ fontSize: '14px !important' }} />}
                onClick={() => setShowProfile(true)}
                sx={{ fontSize: '0.8rem' }}
              >
                Edit Profile
              </Button>
            </Box>
          </Box>
        </motion.div>

        {/* Main layout */}
        <Grid container spacing={3}>
          {/* Left: AQI Card */}
          <Grid item xs={12} md={4} lg={3}>
            <AQICard />
          </Grid>

          {/* Right: Tips + Tabs */}
          <Grid item xs={12} md={8} lg={9}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {/* Tab navigation */}
              <Box sx={{ mb: 3 }}>
                <Tabs
                  value={activeTab}
                  onChange={(_, v) => setActiveTab(v)}
                  sx={{
                    '& .MuiTab-root': { color: BRAND.slate400, fontWeight: 500, minHeight: 44, fontSize: '0.85rem' },
                    '& .Mui-selected': { color: BRAND.cyan },
                    '& .MuiTabs-indicator': { background: 'linear-gradient(90deg, #06B6D4, #3B82F6)', height: 3, borderRadius: '3px 3px 0 0' },
                    borderBottom: `1px solid ${alpha(BRAND.slate400, 0.1)}`,
                  }}
                >
                  <Tab
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <Lightbulb sx={{ fontSize: 16 }} /> Today&apos;s Tips
                      </Box>
                    }
                  />
                  <Tab
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <Air sx={{ fontSize: 16 }} /> Indoor Air Guide
                      </Box>
                    }
                  />
                </Tabs>
              </Box>

              {/* Tips grid */}
              {activeTab === 0 && (
                <Grid container spacing={2.5}>
                  {DEMO_TIPS.map((tip, i) => (
                    <Grid key={tip.id} item xs={12} sm={6} xl={4}>
                      <TipCard tip={tip} index={i} />
                    </Grid>
                  ))}
                </Grid>
              )}

              {/* Indoor guide */}
              {activeTab === 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                        <Home sx={{ color: BRAND.cyan }} />
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Complete Indoor Air Quality Guide
                        </Typography>
                      </Box>
                      {[
                        {
                          step: '1', title: 'Air Purifier Placement',
                          content: 'Place a HEPA H13 purifier in the bedroom (most important — where you spend 8h/night). Second unit in the living area. CADR should be ≥ 2× room volume per hour.',
                          color: BRAND.cyan,
                        },
                        {
                          step: '2', title: 'Ventilation Strategy',
                          content: 'On AQI < 50: Open windows for 20 minutes at noon. AQI 50–100: 10 minutes only. AQI > 100: Keep sealed. Use exhaust fans while cooking to remove PM2.5 generated indoors.',
                          color: BRAND.blue,
                        },
                        {
                          step: '3', title: 'Humidity Control',
                          content: 'Maintain 45–55% humidity. Below 30% increases airborne virus survival and dries mucous membranes. Above 60% enables mold growth. A digital hygrometer costs under ₹500.',
                          color: BRAND.emerald,
                        },
                        {
                          step: '4', title: 'Cooking Emissions',
                          content: 'Gas stoves produce NO₂ at levels exceeding WHO limits. Always use the range hood. Consider switching one burner to induction. Frying at high heat generates more PM2.5 than a cigarette.',
                          color: BRAND.amber,
                        },
                      ].map((item) => (
                        <Box key={item.step} sx={{ display: 'flex', gap: 2, mb: 3 }}>
                          <Box
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: '10px',
                              background: alpha(item.color, 0.12),
                              border: `1px solid ${alpha(item.color, 0.3)}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              fontWeight: 800,
                              color: item.color,
                              fontSize: '0.9rem',
                            }}
                          >
                            {item.step}
                          </Box>
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, color: item.color }}>
                              {item.title}
                            </Typography>
                            <Typography variant="body2" sx={{ color: BRAND.slate400, lineHeight: 1.75, fontSize: '0.83rem' }}>
                              {item.content}
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default DashboardPage;
