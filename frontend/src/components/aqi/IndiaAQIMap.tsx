/**
 * IndiaAQIMap — Interactive Leaflet map showing India-wide AQI heatmap and
 * family member location pins.
 *
 * Data is fetched live from the Open-Meteo air-quality API via
 * {@link fetchIndiaHeatmap}. While data loads, hardcoded baseline city
 * readings keep the map immediately interactive.
 *
 * Sub-components:
 *  - {@link HeatmapOverlay} — native Leaflet Canvas radial-gradient overlay
 *  - {@link MapLegend}      — AQI colour-scale legend + station count footer
 */
import React, { useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Switch, FormControlLabel,
  Chip, useTheme,
} from '@mui/material';
import { Map as MapIcon, Layers, WifiTethering } from '@mui/icons-material';
import {
  MapContainer, TileLayer, CircleMarker, Tooltip as LeafletTooltip,
} from 'react-leaflet';
import { BRAND } from '@/theme/zephyrTheme';
import { getAQILevel } from '@/constants/aqi';
import { fetchIndiaHeatmap } from '@/services/api';
import { GOOGLE_MAPS_API_KEY } from '@/config/env';
import type { FamilyMember, HeatmapPoint } from '@/types';
import HeatmapOverlay from './HeatmapOverlay';
import MapLegend from './MapLegend';

/** Default baseline readings shown while live data loads. */
const DEFAULT_INDIA_POINTS: HeatmapPoint[] = [
  { city: 'Delhi', lat: 28.6139, lon: 77.209, aqi: 186, pm25: 72, pm10: 140 },
  { city: 'Lucknow', lat: 26.8467, lon: 80.9462, aqi: 198, pm25: 79, pm10: 152 },
  { city: 'Patna', lat: 25.5941, lon: 85.1376, aqi: 192, pm25: 75, pm10: 145 },
  { city: 'Jaipur', lat: 26.9124, lon: 75.7873, aqi: 142, pm25: 53, pm10: 108 },
  { city: 'Kolkata', lat: 22.5726, lon: 88.3639, aqi: 164, pm25: 61, pm10: 122 },
  { city: 'Mumbai', lat: 19.076, lon: 72.8777, aqi: 112, pm25: 41, pm10: 84 },
  { city: 'Bengaluru', lat: 12.9716, lon: 77.5946, aqi: 58, pm25: 19, pm10: 42 },
  { city: 'Chennai', lat: 13.0827, lon: 80.2707, aqi: 64, pm25: 21, pm10: 46 },
];

interface IndiaAQIMapProps {
  /** Family members to place as clickable pins on the map. */
  members: FamilyMember[];
  /** ID of the currently selected family member (highlighted pin). */
  selectedMemberId: string | null;
  /** Callback fired when the user clicks a family-member pin. */
  onSelectMember: (id: string) => void;
}

/**
 * Full interactive India AQI map card with live data, family pins, and legend.
 */
const IndiaAQIMap: React.FC<IndiaAQIMapProps> = ({
  members,
  selectedMemberId,
  onSelectMember,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [heatPoints, setHeatPoints] = useState<HeatmapPoint[]>(DEFAULT_INDIA_POINTS);
  const [dataSource, setDataSource] = useState<string>('loading');

  useEffect(() => {
    let active = true;
    fetchIndiaHeatmap()
      .then((res) => {
        if (!active) return;
        if (res.points.length > 0) {
          setHeatPoints(res.points);
          setDataSource(res.source);
        }
      })
      .catch(() => {
        if (active) setDataSource('baseline-fallback');
      });
    return () => {
      active = false;
    };
  }, []);

  const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <MapIcon sx={{ color: BRAND.cyan, fontSize: 22 }} />
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                  India Live AQI Heatmap
                </Typography>
                <Chip
                  icon={<WifiTethering sx={{ fontSize: '12px !important' }} />}
                  label={dataSource === 'open-meteo-live' ? 'Live · Open-Meteo' : 'Open-Meteo'}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ height: 20, fontSize: '0.65rem' }}
                />
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Click any family marker on the map to open their area dashboard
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
                  Heatmap
                </Typography>
              </Box>
            }
          />
        </Box>

        {/* Leaflet map */}
        <Box
          sx={{
            borderRadius: '16px',
            overflow: 'hidden',
            border: `1px solid ${theme.palette.divider}`,
            height: 460,
            width: '100%',
            position: 'relative',
            '& .leaflet-container': {
              width: '100%',
              height: '460px',
              background: isDark ? '#0F172A' : '#E2E8F0',
              fontFamily: '"DM Sans", sans-serif',
            },
            '& .leaflet-tile-pane': isDark
              ? { filter: 'invert(100%) hue-rotate(180deg) brightness(92%) contrast(90%)' }
              : {},
          }}
        >
          <MapContainer
            center={[22.35, 79.0]}
            zoom={5}
            minZoom={4}
            maxZoom={12}
            scrollWheelZoom
            style={{ width: '100%', height: '460px' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url={tileUrl}
            />

            <HeatmapOverlay points={heatPoints} visible={showHeatmap} />
            {showHeatmap && GOOGLE_MAPS_API_KEY && (
              <TileLayer
                url={`https://airquality.googleapis.com/v1/mapTypes/US_AQI/heatmapTiles/{z}/{x}/{y}?key=${GOOGLE_MAPS_API_KEY}`}
                opacity={0.55}
              />
            )}

            {/* Live station dots */}
            {heatPoints.map((pt) => {
              const lvl = getAQILevel(pt.aqi);
              return (
                <CircleMarker
                  key={`station-${pt.city}`}
                  center={[pt.lat, pt.lon]}
                  radius={5}
                  pathOptions={{
                    color: lvl.color,
                    fillColor: lvl.color,
                    fillOpacity: 0.55,
                    weight: 1,
                  }}
                >
                  <LeafletTooltip direction="top" offset={[0, -6]}>
                    <span>
                      <strong>{pt.city}</strong> · AQI {pt.aqi} (PM2.5: {pt.pm25} μg/m³)
                    </span>
                  </LeafletTooltip>
                </CircleMarker>
              );
            })}

            {/* Family member pins */}
            {members.map((member) => {
              const lvl = getAQILevel(member.aqi);
              const isSelected = selectedMemberId === member.id;
              return (
                <CircleMarker
                  key={member.id}
                  center={[member.lat, member.lon]}
                  radius={isSelected ? 12 : 9}
                  pathOptions={{
                    color: '#FFFFFF',
                    fillColor: lvl.color,
                    fillOpacity: 0.95,
                    weight: isSelected ? 3 : 2,
                  }}
                  eventHandlers={{
                    click: () => onSelectMember(member.id),
                  }}
                >
                  <LeafletTooltip permanent direction="right" offset={[10, 0]}>
                    <span>
                      <strong>{member.name}</strong> ({member.city}) · AQI {member.aqi}
                    </span>
                  </LeafletTooltip>
                </CircleMarker>
              );
            })}
          </MapContainer>
        </Box>

        <MapLegend stationCount={heatPoints.length} memberCount={members.length} />
      </CardContent>
    </Card>
  );
};

export default IndiaAQIMap;
