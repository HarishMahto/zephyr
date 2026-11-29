/**
 * ProfileStepFields — Modular step views for the 4-step {@link ProfileSetup} wizard.
 *
 * Isolates form step rendering (Location, Household, Lifestyle, Concerns)
 * from the wizard navigation container for cleaner separation of concerns
 * and stronger type safety.
 */
import React from 'react';
import {
  Box, Typography, TextField, FormControlLabel,
  Checkbox, FormGroup, Chip, Slider, useTheme,
} from '@mui/material';
import {
  LocationOn, People, DirectionsCar, DirectionsBike, DirectionsBus,
  DirectionsWalk, HomeWork, LocalFireDepartment, GasMeter, ElectricBolt,
  AcUnit, ChildCare, Elderly, Check,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import type { UserProfile } from '@/types';

const CONCERNS = [
  "Children's health", 'Elderly care', 'Respiratory conditions', 'Outdoor exercise',
  'Morning commute', 'Indoor air quality', 'Sustainable living', 'Energy efficiency',
] as const;

const COMMUTE_OPTIONS: ReadonlyArray<{
  value: UserProfile['commuteType'];
  label: string;
  icon: React.ReactElement;
}> = [
  { value: 'car', label: 'Car', icon: <DirectionsCar sx={{ fontSize: '16px !important' }} /> },
  { value: 'bike', label: 'Bicycle', icon: <DirectionsBike sx={{ fontSize: '16px !important' }} /> },
  { value: 'public', label: 'Public Transit', icon: <DirectionsBus sx={{ fontSize: '16px !important' }} /> },
  { value: 'walk', label: 'Walk', icon: <DirectionsWalk sx={{ fontSize: '16px !important' }} /> },
  { value: 'wfh', label: 'Work From Home', icon: <HomeWork sx={{ fontSize: '16px !important' }} /> },
];

const HEATING_OPTIONS: ReadonlyArray<{
  value: UserProfile['heatingType'];
  label: string;
  icon: React.ReactElement;
}> = [
  { value: 'wood', label: 'Wood / Biomass', icon: <LocalFireDepartment sx={{ fontSize: '16px !important' }} /> },
  { value: 'gas', label: 'Natural Gas', icon: <GasMeter sx={{ fontSize: '16px !important' }} /> },
  { value: 'electric', label: 'Electric', icon: <ElectricBolt sx={{ fontSize: '16px !important' }} /> },
  { value: 'none', label: 'None / AC Only', icon: <AcUnit sx={{ fontSize: '16px !important' }} /> },
];

const HOUSEHOLD_MARKS = Array.from({ length: 10 }, (_, idx) => ({
  value: idx + 1,
  label: `${idx + 1}`,
}));

export interface ProfileStepProps {
  /** Zero-based index of the active step (0–3). */
  step: number;
  /** Controlled form state matching {@link UserProfile}. */
  form: UserProfile;
  /** Type-safe field updater. */
  onUpdate: <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => void;
  /** Toggle a health/lifestyle priority concern tag. */
  onToggleConcern: (concern: string) => void;
}

const LocationStep: React.FC<Pick<ProfileStepProps, 'form' | 'onUpdate'>> = ({ form, onUpdate }) => (
  <Box>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
      <LocationOn sx={{ color: BRAND.cyan }} />
      <Typography variant="h6" sx={{ fontWeight: 700 }}>Where are you located?</Typography>
    </Box>
    <TextField
      fullWidth
      label="City name"
      placeholder="e.g. Delhi, Mumbai, Beijing..."
      value={form.city}
      onChange={(e) => onUpdate('city', e.target.value)}
      aria-label="Enter your city"
    />
    <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1.5, display: 'block' }}>
      We use your city to fetch real-time AQI and tailor advice to local conditions.
    </Typography>
  </Box>
);

const HouseholdStep: React.FC<Pick<ProfileStepProps, 'form' | 'onUpdate'>> = ({ form, onUpdate }) => {
  const theme = useTheme();
  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <People sx={{ color: BRAND.cyan }} />
        <Typography variant="h6" sx={{ fontWeight: 700 }}>Tell us about your household</Typography>
      </Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          Household size: <strong style={{ color: theme.palette.text.primary }}>{form.familySize}</strong>
        </Typography>
        <Slider
          value={form.familySize}
          onChange={(_, v) => onUpdate('familySize', typeof v === 'number' ? v : v[0])}
          min={1}
          max={10}
          step={1}
          marks={HOUSEHOLD_MARKS}
          sx={{
            color: BRAND.cyan,
            '& .MuiSlider-thumb': { boxShadow: `0 0 10px ${alpha(BRAND.cyan, 0.5)}` },
          }}
          aria-label="Family size"
        />
      </Box>
      <FormGroup sx={{ gap: 1 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={form.hasChildren}
              onChange={(e) => onUpdate('hasChildren', e.target.checked)}
              sx={{ color: 'text.secondary', '&.Mui-checked': { color: BRAND.cyan } }}
            />
          }
          label={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ChildCare fontSize="small" sx={{ color: BRAND.cyan }} />
              <Typography variant="body2">Children under 12 in household</Typography>
            </Box>
          }
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={form.hasElderly}
              onChange={(e) => onUpdate('hasElderly', e.target.checked)}
              sx={{ color: 'text.secondary', '&.Mui-checked': { color: BRAND.cyan } }}
            />
          }
          label={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Elderly fontSize="small" sx={{ color: BRAND.violet }} />
              <Typography variant="body2">Elderly (60+) in household</Typography>
            </Box>
          }
        />
      </FormGroup>
    </Box>
  );
};

const LifestyleStep: React.FC<Pick<ProfileStepProps, 'form' | 'onUpdate'>> = ({ form, onUpdate }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const inactiveBg = isDark ? alpha(BRAND.slate700, 0.4) : alpha(BRAND.slate100, 0.9);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <DirectionsCar sx={{ color: BRAND.cyan }} />
        <Typography variant="h6" sx={{ fontWeight: 700 }}>Daily commute & heating</Typography>
      </Box>

      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>Primary commute method</Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {COMMUTE_OPTIONS.map((opt) => {
          const active = form.commuteType === opt.value;
          return (
            <Chip
              key={opt.value}
              icon={opt.icon}
              label={opt.label}
              onClick={() => onUpdate('commuteType', opt.value)}
              variant={active ? 'filled' : 'outlined'}
              sx={{
                cursor: 'pointer',
                background: active ? alpha(theme.palette.primary.main, 0.18) : inactiveBg,
                border: `1px solid ${active ? theme.palette.primary.main : theme.palette.divider}`,
                color: active ? theme.palette.primary.main : theme.palette.text.secondary,
                fontWeight: active ? 600 : 400,
              }}
            />
          );
        })}
      </Box>

      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>Home heating type</Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {HEATING_OPTIONS.map((opt) => {
          const active = form.heatingType === opt.value;
          const activeColor = isDark ? '#A78BFA' : '#6D28D9';
          return (
            <Chip
              key={opt.value}
              icon={opt.icon}
              label={opt.label}
              onClick={() => onUpdate('heatingType', opt.value)}
              variant={active ? 'filled' : 'outlined'}
              sx={{
                cursor: 'pointer',
                background: active ? alpha(BRAND.violet, 0.18) : inactiveBg,
                border: `1px solid ${active ? BRAND.violet : theme.palette.divider}`,
                color: active ? activeColor : theme.palette.text.secondary,
                fontWeight: active ? 600 : 400,
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
};

const ConcernsStep: React.FC<Pick<ProfileStepProps, 'form' | 'onToggleConcern'>> = ({
  form,
  onToggleConcern,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const inactiveBg = isDark ? alpha(BRAND.slate700, 0.4) : alpha(BRAND.slate100, 0.9);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>What matters most to you?</Typography>
      </Box>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
        Select all that apply — Zephyr will tailor advice to your priorities.
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {CONCERNS.map((concern) => {
          const selected = form.concerns.includes(concern);
          return (
            <Chip
              key={concern}
              label={concern}
              onClick={() => onToggleConcern(concern)}
              icon={selected ? <Check sx={{ fontSize: '14px !important' }} /> : undefined}
              sx={{
                cursor: 'pointer',
                background: selected ? alpha(BRAND.emerald, 0.15) : inactiveBg,
                border: `1px solid ${selected ? BRAND.emerald : theme.palette.divider}`,
                color: selected ? BRAND.emerald : theme.palette.text.secondary,
                fontWeight: selected ? 600 : 400,
                transition: 'all 0.2s',
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
};

/**
 * Renders the appropriate form fields for the active wizard step index.
 */
const ProfileStepFields: React.FC<ProfileStepProps> = ({
  step,
  form,
  onUpdate,
  onToggleConcern,
}) => {
  switch (step) {
    case 0:
      return <LocationStep form={form} onUpdate={onUpdate} />;
    case 1:
      return <HouseholdStep form={form} onUpdate={onUpdate} />;
    case 2:
      return <LifestyleStep form={form} onUpdate={onUpdate} />;
    default:
      return <ConcernsStep form={form} onToggleConcern={onToggleConcern} />;
  }
};

export default ProfileStepFields;
