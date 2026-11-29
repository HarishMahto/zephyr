/**
 * IndoorAirGuideCard — Step-by-step indoor air quality improvement guide card.
 *
 * Renders a numbered checklist of actionable steps a user can take to improve
 * the air quality inside their home (e.g. ventilation timing, air purifier
 * placement, plant selection).  Steps are sourced from {@link INDOOR_AIR_STEPS}.
 */
import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { Home } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { INDOOR_AIR_STEPS } from '@/data/dashboardTips';

/**
 * Full-width card listing numbered indoor air quality improvement steps.
 */
const IndoorAirGuideCard: React.FC = () => (
  <Card>
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <Home sx={{ color: BRAND.cyan }} />
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Complete Indoor Air Quality Guide
        </Typography>
      </Box>
      {INDOOR_AIR_STEPS.map((item) => (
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
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: '0.83rem' }}>
              {item.content}
            </Typography>
          </Box>
        </Box>
      ))}
    </CardContent>
  </Card>
);

export default IndoorAirGuideCard;
