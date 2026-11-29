/**
 * MapLegend — AQI colour-scale legend and station/pin count footer for the
 * India AQI map.
 *
 * Displays five colour-coded chips (Good → Severe) and a trailing info line
 * showing how many live Open-Meteo stations and family member pins are
 * currently rendered on the map.
 */
import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import { LocationOn } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';

/** A single AQI band descriptor. */
interface LegendItem {
  label: string;
  color: string;
}

const AQI_LEGEND: LegendItem[] = [
  { label: 'Good (0-50)', color: '#22C55E' },
  { label: 'Moderate (51-100)', color: '#EAB308' },
  { label: 'Sensitive (101-150)', color: '#F97316' },
  { label: 'Unhealthy (151-200)', color: '#EF4444' },
  { label: 'Severe (201+)', color: '#A855F7' },
];

interface MapLegendProps {
  /** Number of live Open-Meteo station dots currently visible on the map. */
  stationCount: number;
  /** Number of family-member pins currently placed on the map. */
  memberCount: number;
}

/**
 * Colour-coded AQI legend and station/pin counter displayed below the map.
 */
const MapLegend: React.FC<MapLegendProps> = ({ stationCount, memberCount }) => (
  <Box
    sx={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 1,
      mt: 2,
      alignItems: 'center',
      justifyContent: 'space-between',
    }}
  >
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
      {AQI_LEGEND.map((item) => (
        <Chip
          key={item.label}
          size="small"
          icon={
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: item.color,
                ml: '6px !important',
              }}
            />
          }
          label={item.label}
          sx={{
            height: 22,
            fontSize: '0.68rem',
            background: alpha(item.color, 0.1),
            color: 'text.secondary',
            border: `1px solid ${alpha(item.color, 0.25)}`,
          }}
        />
      ))}
    </Box>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
      <LocationOn sx={{ fontSize: 14, color: BRAND.cyan }} />
      <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>
        {stationCount} live stations · {memberCount} family pins
      </Typography>
    </Box>
  </Box>
);

export default MapLegend;
