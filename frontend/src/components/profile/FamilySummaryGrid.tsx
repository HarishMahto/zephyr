/**
 * FamilySummaryGrid — Responsive grid of family-member AQI summary cards.
 *
 * Provides header actions (Refresh All, Add Member) and renders one
 * {@link FamilyMemberCard} per family member in a 2-column grid on tablet+.
 * Selecting a card fires {@link onSelectMember} to open the detailed dashboard.
 * New members are added via a simple Dialog form backed by {@link useFamilyStore}.
 *
 * @example
 * <FamilySummaryGrid
 *   members={familyMembers}
 *   selectedMemberId={selectedId}
 *   onSelectMember={setSelectedId}
 * />
 */
import React, { useState } from 'react';
import {
  Box, Typography, Grid, Button,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, useTheme,
} from '@mui/material';
import { Add, Refresh } from '@mui/icons-material';
import { INDIA_CITY_PRESETS, useFamilyStore } from '@/store/familyStore';
import type { FamilyMember } from '@/types';
import FamilyMemberCard from './FamilyMemberCard';

interface FamilySummaryGridProps {
  /** All family members currently tracked. */
  members: FamilyMember[];
  /** ID of the currently selected member (highlighted card). */
  selectedMemberId: string | null;
  /** Callback fired when a member card is clicked. */
  onSelectMember: (id: string) => void;
}

/**
 * Grid layout of clickable family-member AQI summary cards with
 * add/refresh controls in the header.
 */
const FamilySummaryGrid: React.FC<FamilySummaryGridProps> = ({
  members,
  selectedMemberId,
  onSelectMember,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { addMember, refreshAllMembers, isRefreshing } = useFamilyStore();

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
      {/* Section header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2.5,
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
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

      {/* Member cards */}
      <Grid container spacing={2}>
        {members.map((member, i) => (
          <Grid key={member.id} item xs={12} sm={6}>
            <FamilyMemberCard
              member={member}
              isSelected={selectedMemberId === member.id}
              index={i}
              hasMultiple={members.length > 1}
              isDark={isDark}
              onSelect={onSelectMember}
            />
          </Grid>
        ))}
      </Grid>

      {/* Add member dialog */}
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
