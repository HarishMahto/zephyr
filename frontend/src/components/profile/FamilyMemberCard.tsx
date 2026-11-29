/**
 * FamilyMemberCard — Summary card for a single family member's air quality.
 *
 * Displays the member's name, relation, AQI chip, location area, and
 * temperature/UV pill row.  Clicking or pressing Enter/Space on the card
 * fires {@link onSelect} to open that member's detailed dashboard.
 *
 * A delete button is shown when there are multiple members in the list,
 * and its click event is stopped from propagating to the card.
 */
import React from 'react';
import {
  Box, Card, CardContent, Typography, Chip, IconButton,
} from '@mui/material';
import {
  Person, LocationOn, WbSunny, Thermostat, ArrowForward, Air, DeleteOutline,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { getAQILevel } from '@/constants/aqi';
import { useFamilyStore } from '@/store/familyStore';
import type { FamilyMember } from '@/types';

interface FamilyMemberCardProps {
  /** The family member data to display. */
  member: FamilyMember;
  /** Whether this card is currently selected/highlighted. */
  isSelected: boolean;
  /** Animation index used to stagger entry animations. */
  index: number;
  /** Whether multiple members exist (controls delete-button visibility). */
  hasMultiple: boolean;
  /** Whether the app is in dark mode (affects colour rendering). */
  isDark: boolean;
  /** Callback fired when the user selects this member. */
  onSelect: (id: string) => void;
}

/**
 * Animated, keyboard-accessible card representing one family member's AQI summary.
 */
const FamilyMemberCard: React.FC<FamilyMemberCardProps> = ({
  member,
  isSelected,
  index,
  hasMultiple,
  isDark,
  onSelect,
}) => {
  const { removeMember } = useFamilyStore();
  const level = getAQILevel(member.aqi);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      style={{ height: '100%' }}
    >
      <Card
        onClick={() => onSelect(member.id)}
        role="button"
        tabIndex={0}
        aria-label={`Open dashboard for ${member.name} in ${member.area}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(member.id);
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
          {/* Header row: avatar + name + AQI chip + delete */}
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
              {hasMultiple && (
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

          {/* Location */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mb: 1.5 }}>
            <LocationOn sx={{ fontSize: 15, color: BRAND.cyan }} />
            <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, fontSize: '0.84rem' }}>
              {member.area}
            </Typography>
          </Box>

          {/* Weather + UV + link row */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pt: 1.5,
              borderTop: '1px solid',
              borderTopColor: 'divider',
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
  );
};

export default FamilyMemberCard;
