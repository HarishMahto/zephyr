import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, Chip, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  MenuItem, IconButton, useTheme,
} from '@mui/material';
import {
  Person, LocationOn, WbSunny, Thermostat, ArrowForward,
  Add, DeleteOutline, Refresh, Air,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { getAQILevel } from '@/constants/aqi';
import { INDIA_CITY_PRESETS, useFamilyStore } from '@/store/familyStore';
import type { FamilyMember } from '@/types';

interface FamilySummaryGridProps {
  members: FamilyMember[];
  selectedMemberId: string | null;
  onSelectMember: (id: string) => void;
}

const FamilySummaryGrid: React.FC<FamilySummaryGridProps> = ({
  members,
  selectedMemberId,
  onSelectMember,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { addMember, removeMember, refreshAllMembers, isRefreshing } = useFamilyStore();

  const [openAdd, setOpenAdd] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Family Member');
  const [presetIdx, setPresetIdx] = useState(0);

  const handleAdd = () => {
    if (!name.trim()) return;
    const preset = INDIA_CITY_PRESETS[presetIdx];
    addMember({
      name: name.trim(),
      relation: relation.trim() || 'Family Member',
      area: preset.area,
      city: preset.city,
      lat: preset.lat,
      lon: preset.lon,
      aqi: preset.defaultAqi,
      pm25: preset.pm25,
      weather: { temperature: 22.0, humidity: 58, windSpeed: 8.5, condition: 'Clear Sky' },
      uv: { index: 5.0, maxIndex: 6.5, level: 'Moderate' },
    });
    setName('');
    setRelation('Family Member');
    setOpenAdd(false);
  };

  return (
    <Box>
      {/* Section Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 1.5 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Family Members Air Quality Summary
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Select any family member card to open their detailed AQI, UV &amp; Weather dashboard
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<Refresh sx={{ fontSize: '15px !important' }} />}
            onClick={() => refreshAllMembers()}
            disabled={isRefreshing}
          >
            {isRefreshing ? 'Refreshing...' : 'Refresh All'}
          </Button>
          <Button
            variant="contained"
            size="small"
            startIcon={<Add sx={{ fontSize: '16px !important' }} />}
            onClick={() => setOpenAdd(true)}
          >
            Add Member
          </Button>
        </Box>
      </Box>

      {/* Cards Grid */}
      <Grid container spacing={2}>
        {members.map((member, i) => {
          const level = getAQILevel(member.aqi);
          const isSelected = selectedMemberId === member.id;

          return (
            <Grid key={member.id} item xs={12} sm={6}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                style={{ height: '100%' }}
              >
                <Card
                  onClick={() => onSelectMember(member.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open dashboard for ${member.name} in ${member.area}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectMember(member.id);
                    }
                  }}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    border: isSelected
                      ? `2px solid ${BRAND.cyan}`
                      : `1px solid ${level.border}`,
                    boxShadow: isSelected
                      ? `0 0 24px ${alpha(BRAND.cyan, 0.25)}`
                      : undefined,
                  }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            borderRadius: '10px',
                            background: alpha(level.color, 0.14),
                            border: `1px solid ${level.border}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: level.color,
                          }}
                        >
                          <Person fontSize="small" />
                        </Box>
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                            {member.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {member.relation}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Chip
                          icon={<Air sx={{ fontSize: '13px !important', color: `${level.color} !important` }} />}
                          label={`AQI ${member.aqi}`}
                          size="small"
                          sx={{
                            fontWeight: 700,
                            background: level.bg,
                            color: level.color,
                            border: `1px solid ${level.border}`,
                          }}
                        />
                        {members.length > 1 && (
                          <IconButton
                            size="small"
                            aria-label={`Remove ${member.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              removeMember(member.id);
                            }}
                            sx={{ color: 'text.secondary', '&:hover': { color: BRAND.rose } }}
                          >
                            <DeleteOutline sx={{ fontSize: 16 }} />
                          </IconButton>
                        )}
                      </Box>
                    </Box>

                    {/* Area */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mb: 1.5 }}>
                      <LocationOn sx={{ fontSize: 15, color: BRAND.cyan }} />
                      <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, fontSize: '0.84rem' }}>
                        {member.area}
                      </Typography>
                    </Box>

                    {/* UV & Weather Pills */}
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        pt: 1.5,
                        borderTop: `1px solid ${theme.palette.divider}`,
                        gap: 1,
                        flexWrap: 'wrap',
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                          <Thermostat sx={{ fontSize: 15, color: '#F97316' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                            {member.weather.temperature.toFixed(0)}°C
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                          <WbSunny sx={{ fontSize: 14, color: BRAND.amber }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                            UV {member.uv.index.toFixed(1)} ({member.uv.level})
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.4,
                          color: isDark ? BRAND.cyan : BRAND.cyanDark,
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>
                          Open Dashboard
                        </Typography>
                        <ArrowForward sx={{ fontSize: 13 }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>

      {/* Add Family Member Dialog */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Add Family Member</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '12px !important' }}>
          <TextField
            label="Member Name"
            placeholder="e.g. Grandma, Ananya"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Relationship"
            placeholder="e.g. Parents, Child, Spouse"
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            fullWidth
          />
          <TextField
            select
            label="Indian City / Area"
            value={presetIdx}
            onChange={(e) => setPresetIdx(Number(e.target.value))}
            fullWidth
          >
            {INDIA_CITY_PRESETS.map((p, idx) => (
              <MenuItem key={p.city} value={idx}>
                {p.area} (AQI ~{p.defaultAqi})
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpenAdd(false)} variant="outlined" size="small">
            Cancel
          </Button>
          <Button onClick={handleAdd} variant="contained" size="small" disabled={!name.trim()}>
            Add Member
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FamilySummaryGrid;
