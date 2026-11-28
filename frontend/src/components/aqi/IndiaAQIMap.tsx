import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Switch, FormControlLabel,
  Tooltip, Chip, useTheme,
} from '@mui/material';
import { Map as MapIcon, Layers, LocationOn } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { getAQILevel } from '@/constants/aqi';
import type { FamilyMember } from '@/types';

// Project (lat, lon) onto 500x560 India SVG coordinate space
const LON_MIN = 68.0;
const LON_MAX = 97.5;
const LAT_MAX = 37.5;
const LAT_MIN = 6.5;

export const projectIndiaCoords = (lat: number, lon: number) => ({
  x: Math.max(12, Math.min(488, ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * 500)),
  y: Math.max(12, Math.min(548, ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 560)),
});

// Stylized India boundary path aligned to 500x560 bounding box
const INDIA_PATH =
  'M 122,42 L 148,18 L 178,24 L 195,52 L 212,68 L 222,95 L 254,116 L 298,136 ' +
  'L 340,148 L 372,145 L 384,128 L 418,122 L 456,112 L 478,128 L 468,158 ' +
  'L 446,184 L 434,218 L 416,225 L 404,205 L 386,210 L 366,245 L 348,266 ' +
  'L 334,295 L 302,328 L 268,358 L 238,386 L 214,424 L 198,468 L 176,518 ' +
  'L 160,540 L 144,515 L 128,472 L 114,420 L 96,368 L 80,322 L 66,288 ' +
  'L 42,276 L 34,252 L 56,232 L 44,210 L 66,185 L 92,155 L 106,120 L 110,82 Z';

// Regional AQI stations for the heatmap overlay
const INDIA_AQI_HEAT_NODES = [
  { name: 'Delhi NCR', lat: 28.61, lon: 77.21, aqi: 186, r: 78 },
  { name: 'Lucknow', lat: 26.85, lon: 80.95, aqi: 198, r: 68 },
  { name: 'Patna', lat: 25.59, lon: 85.14, aqi: 192, r: 64 },
  { name: 'Jaipur', lat: 26.91, lon: 75.79, aqi: 142, r: 58 },
  { name: 'Ahmedabad', lat: 23.02, lon: 72.57, aqi: 128, r: 56 },
  { name: 'Kolkata', lat: 22.57, lon: 88.36, aqi: 164, r: 62 },
  { name: 'Mumbai', lat: 19.08, lon: 72.88, aqi: 112, r: 56 },
  { name: 'Pune', lat: 18.52, lon: 73.86, aqi: 92, r: 48 },
  { name: 'Hyderabad', lat: 17.39, lon: 78.49, aqi: 84, r: 54 },
  { name: 'Bengaluru', lat: 12.97, lon: 77.59, aqi: 58, r: 52 },
  { name: 'Chennai', lat: 13.08, lon: 80.27, aqi: 64, r: 48 },
  { name: 'Guwahati', lat: 26.14, lon: 91.74, aqi: 118, r: 52 },
];

interface IndiaAQIMapProps {
  members: FamilyMember[];
  selectedMemberId: string | null;
  onSelectMember: (id: string) => void;
}

const IndiaAQIMap: React.FC<IndiaAQIMapProps> = ({
  members,
  selectedMemberId,
  onSelectMember,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [showHeatmap, setShowHeatmap] = useState(true);

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <MapIcon sx={{ color: BRAND.cyan, fontSize: 22 }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                India AQI Heatmap &amp; Family Locations
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Click any highlighted family pin to open their area dashboard
              </Typography>
            </Box>
          </Box>

          <FormControlLabel
            control={
              <Switch
                checked={showHeatmap}
                onChange={(e) => setShowHeatmap(e.target.checked)}
                size="small"
                color="primary"
                inputProps={{ 'aria-label': 'Toggle AQI heatmap' }}
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Layers sx={{ fontSize: 15, color: BRAND.cyan }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                  AQI Heatmap
                </Typography>
              </Box>
            }
          />
        </Box>

        {/* Map Canvas */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '16px',
            p: 1.5,
            background: isDark ? alpha(BRAND.slate950, 0.55) : alpha(BRAND.slate100, 0.9),
            border: `1px solid ${theme.palette.divider}`,
            position: 'relative',
            minHeight: 380,
          }}
        >
          <svg
            viewBox="0 0 500 560"
            role="img"
            aria-label="Interactive India map with AQI heatmap and family member coordinates"
            style={{ width: '100%', maxWidth: 430, height: 'auto', display: 'block' }}
          >
            <defs>
              <clipPath id="india-boundary-clip">
                <path d={INDIA_PATH} />
              </clipPath>
              <filter id="aqi-heat-blur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="16" />
              </filter>
              {INDIA_AQI_HEAT_NODES.map((node, idx) => {
                const lvl = getAQILevel(node.aqi);
                return (
                  <radialGradient key={node.name} id={`heat-grad-${idx}`}>
                    <stop offset="0%" stopColor={lvl.color} stopOpacity="0.85" />
                    <stop offset="55%" stopColor={lvl.color} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={lvl.color} stopOpacity="0" />
                  </radialGradient>
                );
              })}
            </defs>

            {/* Subtle grid lines */}
            {[100, 200, 300, 400].map((pos) => (
              <line
                key={`v-${pos}`}
                x1={pos} y1={10} x2={pos} y2={550}
                stroke={isDark ? 'rgba(148,163,184,0.06)' : 'rgba(15,23,42,0.06)'}
                strokeDasharray="4 4"
              />
            ))}
            {[120, 240, 360, 480].map((pos) => (
              <line
                key={`h-${pos}`}
                x1={10} y1={pos} x2={490} y2={pos}
                stroke={isDark ? 'rgba(148,163,184,0.06)' : 'rgba(15,23,42,0.06)'}
                strokeDasharray="4 4"
              />
            ))}

            {/* India Base Silhouette */}
            <path
              d={INDIA_PATH}
              fill={isDark ? '#1E293B' : '#E2E8F0'}
              stroke={isDark ? 'rgba(6,182,212,0.45)' : 'rgba(8,145,178,0.55)'}
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* AQI Heatmap Overlay */}
            {showHeatmap && (
              <g clipPath="url(#india-boundary-clip)" filter="url(#aqi-heat-blur)">
                {INDIA_AQI_HEAT_NODES.map((node, idx) => {
                  const pt = projectIndiaCoords(node.lat, node.lon);
                  return (
                    <circle
                      key={node.name}
                      cx={pt.x}
                      cy={pt.y}
                      r={node.r}
                      fill={`url(#heat-grad-${idx})`}
                    />
                  );
                })}
              </g>
            )}

            {/* Family Member Coordinate Pins */}
            {members.map((member) => {
              const pt = projectIndiaCoords(member.lat, member.lon);
              const lvl = getAQILevel(member.aqi);
              const isSelected = selectedMemberId === member.id;

              return (
                <Tooltip
                  key={member.id}
                  arrow
                  placement="top"
                  title={
                    <Box sx={{ p: 0.5 }}>
                      <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>
                        {member.name} ({member.relation})
                      </Typography>
                      <Typography variant="caption" sx={{ display: 'block', opacity: 0.85 }}>
                        {member.area} ({member.lat.toFixed(2)}°N, {member.lon.toFixed(2)}°E)
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: lvl.color }}>
                        AQI {member.aqi} · UV {member.uv.index.toFixed(1)} · {member.weather.temperature.toFixed(0)}°C
                      </Typography>
                    </Box>
                  }
                >
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Open dashboard for ${member.name} in ${member.area}, AQI ${member.aqi}`}
                    onClick={() => onSelectMember(member.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectMember(member.id);
                      }
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Outer pulse ring */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 18 : 13}
                      fill={lvl.color}
                      fillOpacity={0.25}
                      stroke={lvl.color}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    {/* Inner dot */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={6.5}
                      fill={lvl.color}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    {/* Label */}
                    <rect
                      x={pt.x + 10}
                      y={pt.y - 11}
                      width={Math.max(66, member.city.length * 7 + 34)}
                      height={22}
                      rx={6}
                      fill={isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.94)'}
                      stroke={isSelected ? BRAND.cyan : lvl.color}
                      strokeWidth="1"
                    />
                    <text
                      x={pt.x + 16}
                      y={pt.y + 4}
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="Outfit, sans-serif"
                      fill={isDark ? '#F8FAFC' : '#0F172A'}
                    >
                      {member.city} · {member.aqi}
                    </text>
                  </g>
                </Tooltip>
              );
            })}
          </svg>
        </Box>

        {/* AQI Heatmap Legend */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2, alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {[
              { label: 'Good (0-50)', color: '#22C55E' },
              { label: 'Moderate (51-100)', color: '#EAB308' },
              { label: 'Sensitive (101-150)', color: '#F97316' },
              { label: 'Unhealthy (151-200)', color: '#EF4444' },
              { label: 'Severe (201+)', color: '#A855F7' },
            ].map((item) => (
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
              {members.length} family locations tracked
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default IndiaAQIMap;
