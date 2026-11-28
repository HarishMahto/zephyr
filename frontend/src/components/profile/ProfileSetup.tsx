import React, { useState } from 'react';
import {
  Box, Typography, TextField, Button, Stepper, Step, StepLabel,
  FormControlLabel, Checkbox, FormGroup, Chip, Slider, useTheme,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LocationOn, People, DirectionsCar, DirectionsBike, DirectionsBus,
  DirectionsWalk, HomeWork, LocalFireDepartment, GasMeter, ElectricBolt,
  AcUnit, ChildCare, Elderly, NavigateNext, NavigateBefore, Check,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { useProfileStore } from '@/store/profileStore';
import type { UserProfile } from '@/types';

const STEPS = ['Location', 'Household', 'Lifestyle', 'Concerns'];

const CONCERNS = [
  'Children\'s health', 'Elderly care', 'Respiratory conditions', 'Outdoor exercise',
  'Morning commute', 'Indoor air quality', 'Sustainable living', 'Energy efficiency',
];

const COMMUTE_OPTIONS = [
  { value: 'car', label: 'Car', icon: <DirectionsCar sx={{ fontSize: '16px !important' }} />, desc: 'Private vehicle' },
  { value: 'bike', label: 'Bicycle', icon: <DirectionsBike sx={{ fontSize: '16px !important' }} />, desc: 'Zero emissions' },
  { value: 'public', label: 'Public Transit', icon: <DirectionsBus sx={{ fontSize: '16px !important' }} />, desc: 'Bus / Metro / Train' },
  { value: 'walk', label: 'Walk', icon: <DirectionsWalk sx={{ fontSize: '16px !important' }} />, desc: 'Zero emissions' },
  { value: 'wfh', label: 'Work From Home', icon: <HomeWork sx={{ fontSize: '16px !important' }} />, desc: 'No commute' },
];

const HEATING_OPTIONS = [
  { value: 'wood', label: 'Wood / Biomass', icon: <LocalFireDepartment sx={{ fontSize: '16px !important' }} />, desc: 'High emissions' },
  { value: 'gas', label: 'Natural Gas', icon: <GasMeter sx={{ fontSize: '16px !important' }} />, desc: 'Medium emissions' },
  { value: 'electric', label: 'Electric', icon: <ElectricBolt sx={{ fontSize: '16px !important' }} />, desc: 'Low emissions' },
  { value: 'none', label: 'None / AC Only', icon: <AcUnit sx={{ fontSize: '16px !important' }} />, desc: 'No heating' },
];

interface ProfileSetupProps {
  onComplete?: () => void;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ onComplete }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { setProfile } = useProfileStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Partial<UserProfile>>({
    city: '',
    familySize: 2,
    hasChildren: false,
    hasElderly: false,
    commuteType: 'public',
    heatingType: 'gas',
    isWFH: false,
    lifestyle: 'moderate',
    concerns: [],
  });

  const update = (key: keyof UserProfile, value: unknown) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleConcern = (concern: string) => {
    const current = form.concerns ?? [];
    const updated = current.includes(concern)
      ? current.filter((c) => c !== concern)
      : [...current, concern];
    update('concerns', updated);
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
    else {
      setProfile(form as UserProfile);
      onComplete?.();
    }
  };

  const stepContent: Record<number, React.ReactNode> = {
    0: (
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <LocationOn sx={{ color: BRAND.cyan }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Where are you located?</Typography>
        </Box>
        <TextField
          fullWidth
          label="City name"
          placeholder="e.g. Delhi, Mumbai, Beijing..."
          value={form.city ?? ''}
          onChange={(e) => update('city', e.target.value)}
          aria-label="Enter your city"
        />
        <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1.5, display: 'block' }}>
          We use your city to fetch real-time AQI and tailor advice to local conditions.
        </Typography>
      </Box>
    ),
    1: (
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
            value={form.familySize ?? 2}
            onChange={(_, v) => update('familySize', v)}
            min={1} max={10} step={1}
            marks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => ({ value: v, label: `${v}` }))}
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
                onChange={(e) => update('hasChildren', e.target.checked)}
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
                onChange={(e) => update('hasElderly', e.target.checked)}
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
    ),
    2: (
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <DirectionsCar sx={{ color: BRAND.cyan }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Daily commute & heating</Typography>
        </Box>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>Primary commute method</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
          {COMMUTE_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              icon={opt.icon}
              label={opt.label}
              onClick={() => update('commuteType', opt.value)}
              variant={form.commuteType === opt.value ? 'filled' : 'outlined'}
              sx={{
                cursor: 'pointer',
                background: form.commuteType === opt.value
                  ? alpha(theme.palette.primary.main, 0.18)
                  : isDark ? alpha(BRAND.slate700, 0.4) : alpha(BRAND.slate100, 0.9),
                border: `1px solid ${form.commuteType === opt.value ? theme.palette.primary.main : theme.palette.divider}`,
                color: form.commuteType === opt.value ? theme.palette.primary.main : theme.palette.text.secondary,
                fontWeight: form.commuteType === opt.value ? 600 : 400,
              }}
            />
          ))}
        </Box>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>Home heating type</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {HEATING_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              icon={opt.icon}
              label={opt.label}
              onClick={() => update('heatingType', opt.value)}
              variant={form.heatingType === opt.value ? 'filled' : 'outlined'}
              sx={{
                cursor: 'pointer',
                background: form.heatingType === opt.value
                  ? alpha(BRAND.violet, 0.18)
                  : isDark ? alpha(BRAND.slate700, 0.4) : alpha(BRAND.slate100, 0.9),
                border: `1px solid ${form.heatingType === opt.value ? BRAND.violet : theme.palette.divider}`,
                color: form.heatingType === opt.value ? (isDark ? '#A78BFA' : '#6D28D9') : theme.palette.text.secondary,
                fontWeight: form.heatingType === opt.value ? 600 : 400,
              }}
            />
          ))}
        </Box>
      </Box>
    ),
    3: (
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>What matters most to you?</Typography>
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
          Select all that apply — Zephyr will tailor advice to your priorities.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {CONCERNS.map((concern) => {
            const selected = (form.concerns ?? []).includes(concern);
            return (
              <Chip
                key={concern}
                label={concern}
                onClick={() => toggleConcern(concern)}
                icon={selected ? <Check sx={{ fontSize: '14px !important' }} /> : undefined}
                sx={{
                  cursor: 'pointer',
                  background: selected
                    ? alpha(BRAND.emerald, 0.15)
                    : isDark ? alpha(BRAND.slate700, 0.4) : alpha(BRAND.slate100, 0.9),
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
    ),
  };

  return (
    <Box>
      {/* Stepper */}
      <Stepper activeStep={step} sx={{ mb: 4 }}>
        {STEPS.map((label) => (
          <Step key={label}>
            <StepLabel
              sx={{
                '& .MuiStepLabel-label': { color: 'text.secondary', fontSize: '0.78rem' },
                '& .MuiStepLabel-label.Mui-active': { color: 'primary.main' },
                '& .MuiStepLabel-label.Mui-completed': { color: BRAND.emerald },
                '& .MuiStepIcon-root': { color: isDark ? BRAND.slate700 : BRAND.slate300 },
                '& .MuiStepIcon-root.Mui-active': { color: 'primary.main' },
                '& .MuiStepIcon-root.Mui-completed': { color: BRAND.emerald },
              }}
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Box sx={{ minHeight: 240 }}>{stepContent[step]}</Box>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
        <Button
          variant="outlined"
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
          startIcon={<NavigateBefore />}
          sx={{ visibility: step === 0 ? 'hidden' : 'visible' }}
        >
          Back
        </Button>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={step === 0 && !form.city}
          endIcon={step === STEPS.length - 1 ? <Check /> : <NavigateNext />}
        >
          {step === STEPS.length - 1 ? 'Save Profile' : 'Next'}
        </Button>
      </Box>
    </Box>
  );
};

export default ProfileSetup;
