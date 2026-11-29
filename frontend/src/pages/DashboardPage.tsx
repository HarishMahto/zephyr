import React, { useState } from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, Button, Chip } from '@mui/material';
import { Dashboard, Person, LocationOn, Groups } from '@mui/icons-material';
import { motion } from 'framer-motion';
import WeatherUVCard from '@/components/aqi/WeatherUVCard';
import IndiaAQIMap from '@/components/aqi/IndiaAQIMap';
import FamilySummaryGrid from '@/components/profile/FamilySummaryGrid';
import ProfileSetup from '@/components/profile/ProfileSetup';
import { MemberDetailView } from '@/components/dashboard/MemberDetailView';
import { useProfileStore } from '@/store/profileStore';
import { useFamilyStore } from '@/store/familyStore';
import { useAQIStore } from '@/store/aqiStore';
import { BRAND } from '@/theme/zephyrTheme';

/** Family Summary Dashboard and router to personal member dashboards or profile setup. */
const DashboardPage: React.FC = () => {
  const { profile, isComplete } = useProfileStore();
  const { members, selectedMemberId, selectMember } = useFamilyStore();
  const { data: liveAqi } = useAQIStore();
  const [showProfile, setShowProfile] = useState(false);

  const activeMember = members.find((m) => m.id === selectedMemberId) ?? null;

  if (showProfile) {
    return (
      <Container maxWidth="sm" sx={{ pt: 14, pb: 8 }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              {isComplete ? 'Update' : 'Set up'} your{' '}
              <span className="gradient-text">family profile</span>
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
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

  if (activeMember) {
    return (
      <MemberDetailView
        member={activeMember}
        liveAqi={liveAqi}
        onBack={() => selectMember(null)}
        onEditProfile={() => setShowProfile(true)}
      />
    );
  }

  const primaryMember = members[0];

  return (
    <Box component="main" sx={{ pt: 10, pb: 8 }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                <Dashboard sx={{ color: BRAND.cyan, fontSize: 24 }} />
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  Family Summary Dashboard
                </Typography>
                <Chip
                  icon={<Groups sx={{ fontSize: '15px !important' }} />}
                  label={`${members.length} Members`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary', flexWrap: 'wrap' }}>
                <LocationOn sx={{ fontSize: 16, color: BRAND.cyan }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {profile?.city || primaryMember?.city || 'India'} · Monitor family air quality, UV radiation &amp; weather across India
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Person sx={{ fontSize: '14px !important' }} />}
              onClick={() => setShowProfile(true)}
              sx={{ fontSize: '0.8rem' }}
            >
              {isComplete ? 'Edit Profile' : 'Setup Profile'}
            </Button>
          </Box>
        </motion.div>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={7} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <FamilySummaryGrid
              members={members}
              selectedMemberId={selectedMemberId}
              onSelectMember={(id) => selectMember(id)}
            />
            {primaryMember && (
              <WeatherUVCard
                city={primaryMember.city}
                weather={primaryMember.weather}
                uv={primaryMember.uv}
              />
            )}
          </Grid>

          <Grid item xs={12} lg={5}>
            <IndiaAQIMap
              members={members}
              selectedMemberId={selectedMemberId}
              onSelectMember={(id) => selectMember(id)}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default DashboardPage;
