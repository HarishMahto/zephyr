/**
 * ChatEmptyState — Welcome screen shown when no messages exist in the chat yet.
 *
 * Displays the Zephyr AI avatar, a greeting headline, and a grid of suggested
 * prompt chips.  Clicking a chip fires {@link onSelectPrompt} to pre-fill the
 * input bar and kick off the conversation.
 */
import React from 'react';
import { Box, Chip, Typography, useTheme } from '@mui/material';
import { WbSunny, Home, DirectionsBus, Masks, Spa } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { BRAND } from '@/theme/zephyrTheme';

const SUGGESTED_PROMPTS = [
  { label: 'Best morning routine for high AQI days?', icon: <WbSunny sx={{ fontSize: '14px !important' }} /> },
  { label: 'Top indoor air quality hacks for my home', icon: <Home sx={{ fontSize: '14px !important' }} /> },
  { label: 'Low-emission commute alternatives in my city', icon: <DirectionsBus sx={{ fontSize: '14px !important' }} /> },
  { label: 'Which mask is best for PM2.5 protection?', icon: <Masks sx={{ fontSize: '14px !important' }} /> },
  { label: 'Sustainable swaps to reduce my air impact', icon: <Spa sx={{ fontSize: '14px !important' }} /> },
];

interface ChatEmptyStateProps {
  onSelectPrompt: (prompt: string) => void;
}

/** Empty-conversation welcome view with one-click suggested prompts. */
const ChatEmptyState: React.FC<ChatEmptyStateProps> = ({ onSelectPrompt }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
    >
      <Box
        component="img"
        src="/logo.jpg"
        alt="Zephyr AI"
        sx={{
          width: 80,
          height: 80,
          borderRadius: '24px',
          objectFit: 'cover',
          boxShadow: `0 0 30px ${alpha(BRAND.cyan, 0.3)}`,
          mb: 3,
        }}
        className="animate-float"
      />
      <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
        Hi! I&apos;m Zephyr
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: 'text.secondary', textAlign: 'center', maxWidth: 320, mb: 3, lineHeight: 1.7 }}
      >
        Your AI guardian against urban air pollution. Ask me anything about air quality,
        healthy routines, or sustainable living.
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
        {SUGGESTED_PROMPTS.map((prompt) => (
          <Chip
            key={prompt.label}
            icon={prompt.icon}
            label={prompt.label}
            onClick={() => onSelectPrompt(prompt.label)}
            sx={{
              cursor: 'pointer',
              background: isDark ? alpha(BRAND.slate700, 0.5) : alpha(BRAND.slate200, 0.6),
              border: `1px solid ${theme.palette.divider}`,
              color: 'text.primary',
              fontSize: '0.78rem',
              height: 'auto',
              py: 0.5,
              '&:hover': {
                background: alpha(theme.palette.primary.main, 0.1),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                color: theme.palette.primary.main,
              },
              transition: 'all 0.2s',
            }}
          />
        ))}
      </Box>
    </motion.div>
  );
};

export default ChatEmptyState;
