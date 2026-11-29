/**
 * MemberDetailView — Full detailed dashboard for a single family member.
 *
 * Shows the member's live AQI card, weather/UV card, weather background,
 * personalised eco-tips, and an indoor air quality improvement guide.  A tab
 * strip lets the user switch between "Air Quality" and "Eco Tips" views.
 * Clicking "Back to Family Summary" fires {@link onBack} to return to the grid.
 *
 * @example
 * <MemberDetailView
 *   member={selectedMember}
 *   liveAqi={aqiData}
 *   onBack={handleBack}
 *   onEditProfile={handleEdit}
 * />
 */
import React, { useState } from 'react';
import { Box, Button, Chip, Container, Grid, Tab, Tabs, Typography } from '@mui/material';
import { Air, ArrowBack, Lightbulb, LocationOn, Person } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import AQICard from '@/components/aqi/AQICard';
import WeatherUVCard from '@/components/aqi/WeatherUVCard';
import WeatherBackground from '@/components/aqi/WeatherBackground';
import TipCard from '@/components/tips/TipCard';
import IndoorAirGuideCard from '@/components/dashboard/IndoorAirGuideCard';
import { DEMO_TIPS } from '@/data/dashboardTips';
import { BRAND } from '@/theme/zephyrTheme';
import type { AQIData, FamilyMember } from '@/types';

interface MemberDetailViewProps {
  member: FamilyMember;
  liveAqi: AQIData | null;
  onBack: () => void;
  onEditProfile: () => void;
}

/** Personal area dashboard for a selected family member with weather background, AQI, UV, and tips. */
const MemberDetailView: React.FC<MemberDetailViewProps> = ({
  member,
  liveAqi,
  onBack,
  onEditProfile,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  const cityMatches = liveAqi?.city.toLowerCase().includes(member.city.toLowerCase());
  const memberWeather = cityMatches && liveAqi?.weather ? liveAqi.weather : member.weather;
  const memberUV = cityMatches && liveAqi?.uv ? liveAqi.uv : member.uv;

  return (
    <Box component="main" sx={{ pt: 10, pb: 8, position: 'relative', minHeight: '100vh' }}>
      <WeatherBackground condition={memberWeather.condition} windSpeed={memberWeather.windSpeed} />
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 }, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Button variant="outlined" size="small" startIcon={<ArrowBack />} onClick={onBack} sx={{ mb: 1.5 }}>
              Back to Family Summary
            </Button>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                {member.name}&apos;s Area Dashboard
              </Typography>
              <Chip label={member.relation} size="small" color="primary" variant="outlined" />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
              <LocationOn sx={{ fontSize: 16, color: BRAND.cyan }} />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {member.area} ({member.lat.toFixed(2)}°N, {member.lon.toFixed(2)}°E)
              </Typography>
            </Box>
          </Box>

          <Button
            variant="outlined"
            size="small"
            startIcon={<Person sx={{ fontSize: '14px !important' }} />}
            onClick={onEditProfile}
          >
            Edit Profile
          </Button>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4} lg={4} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <AQICard cityOverride={member.city} />
            <WeatherUVCard city={member.city} weather={memberWeather} uv={memberUV} />
          </Grid>

          <Grid item xs={12} md={8} lg={8}>
            <Box sx={{ mb: 3 }}>
              <Tabs
                value={activeTab}
                onChange={(_, v) => setActiveTab(v)}
                sx={{
                  '& .MuiTab-root': { color: 'text.secondary', fontWeight: 500, minHeight: 44, fontSize: '0.85rem' },
                  '& .Mui-selected': { color: 'primary.main' },
                  '& .MuiTabs-indicator': { background: 'linear-gradient(90deg, #06B6D4, #3B82F6)', height: 3, borderRadius: '3px 3px 0 0' },
                  borderBottom: `1px solid ${alpha(BRAND.slate400, 0.15)}`,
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

            {activeTab === 0 && (
              <Grid container spacing={2.5} alignItems="stretch">
                {DEMO_TIPS.map((tip, i) => (
                  <Grid key={tip.id} item xs={12} sm={6} xl={4} sx={{ display: 'flex' }}>
                    <TipCard tip={tip} index={i} />
                  </Grid>
                ))}
              </Grid>
            )}

            {activeTab === 1 && <IndoorAirGuideCard />}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MemberDetailView;
