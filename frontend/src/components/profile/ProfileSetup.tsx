/**
 * ProfileSetup — Multi-step onboarding wizard collecting user household context.
 *
 * Manages step progression (Location → Household → Lifestyle → Concerns),
 * stores completed settings into {@link useProfileStore}, and delegates field
 * rendering to {@link ProfileStepFields}.
 */
import React, { useState } from 'react';
import {
  Box, Button, Stepper, Step, StepLabel, useTheme,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { NavigateNext, NavigateBefore, Check } from '@mui/icons-material';
import { BRAND } from '@/theme/zephyrTheme';
import { useProfileStore } from '@/store/profileStore';
import type { UserProfile } from '@/types';
import ProfileStepFields from './ProfileStepFields';

const STEPS = ['Location', 'Household', 'Lifestyle', 'Concerns'] as const;

const INITIAL_PROFILE: UserProfile = {
  city: '',
  familySize: 2,
  hasChildren: false,
  hasElderly: false,
  commuteType: 'public',
  heatingType: 'gas',
  isWFH: false,
  lifestyle: 'moderate',
  concerns: [],
};

interface ProfileSetupProps {
  /** Optional callback triggered after saving the profile on the final step. */
  onComplete?: () => void;
}

/**
 * Multi-step household onboarding form wizard.
 */
const ProfileSetup: React.FC<ProfileSetupProps> = ({ onComplete }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { setProfile } = useProfileStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<UserProfile>(INITIAL_PROFILE);

  const update = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleConcern = (concern: string) => {
    const updated = form.concerns.includes(concern)
      ? form.concerns.filter((c) => c !== concern)
      : [...form.concerns, concern];
    update('concerns', updated);
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
      return;
    }
    setProfile(form);
    onComplete?.();
  };

  return (
    <Box>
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

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Box sx={{ minHeight: 240 }}>
            <ProfileStepFields
              step={step}
              form={form}
              onUpdate={update}
              onToggleConcern={toggleConcern}
            />
          </Box>
        </motion.div>
      </AnimatePresence>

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
          disabled={step === 0 && !form.city.trim()}
          endIcon={step === STEPS.length - 1 ? <Check /> : <NavigateNext />}
        >
          {step === STEPS.length - 1 ? 'Save Profile' : 'Next'}
        </Button>
      </Box>
    </Box>
  );
};

export default ProfileSetup;
