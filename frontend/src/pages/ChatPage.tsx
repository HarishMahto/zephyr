/**
 * ChatPage — Two-column AI consultation workspace combining the interactive
 * {@link ChatWindow}, a compact live {@link AQICard}, and accessible sidebar
 * quick-prompt buttons wired to {@link useChatStore}.
 */
import React from 'react';
import {
  Box, ButtonBase, Container, Grid, Paper, Typography, useTheme,
} from '@mui/material';
import { LightbulbOutlined } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import ChatWindow from '@/components/chat/ChatWindow';
import AQICard from '@/components/aqi/AQICard';
import { useChatStore } from '@/store/chatStore';
import { BRAND } from '@/theme/zephyrTheme';

const QUICK_PROMPTS = [
  'What mask should I buy for PM2.5?',
  'Safe exercise times for today?',
  'Best air purifier for 500 sqft?',
  'How to protect my child at school?',
] as const;

/**
 * Full-page AI chat experience with live local AQI context and quick prompts.
 */
const ChatPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const setDraftText = useChatStore((s) => s.setDraftText);

  return (
    <Box
      component="main"
      sx={{
        pt: 9,
        pb: 4,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Container
        maxWidth="xl"
        sx={{ flex: 1, display: 'flex', flexDirection: 'column', px: { xs: 2, md: 3 }, py: 2 }}
      >
        <Grid container spacing={2.5} sx={{ flex: 1 }}>
          {/* Chat */}
          <Grid item xs={12} md={8} sx={{ display: 'flex', flexDirection: 'column' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <Paper
                sx={{
                  height: { xs: '72vh', md: 'calc(100vh - 120px)' },
                  minHeight: 520,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  borderRadius: '20px',
                  border: `1px solid ${alpha(BRAND.cyan, 0.12)}`,
                }}
              >
                <ChatWindow />
              </Paper>
            </motion.div>
          </Grid>

          {/* Sidebar AQI & quick prompts */}
          <Grid item xs={12} md={4} sx={{ display: { xs: 'none', md: 'block' } }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <AQICard compact />

              <Box
                sx={{
                  mt: 1.5,
                  p: 1.75,
                  borderRadius: '16px',
                  background: isDark ? alpha(BRAND.slate800, 0.6) : alpha('#FFFFFF', 0.85),
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1, color: 'text.secondary' }}>
                  <LightbulbOutlined sx={{ fontSize: 14, color: BRAND.amber }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      fontSize: '0.66rem',
                    }}
                  >
                    Quick prompts to try
                  </Typography>
                </Box>
                {QUICK_PROMPTS.map((prompt) => (
                  <ButtonBase
                    key={prompt}
                    onClick={() => setDraftText(prompt)}
                    aria-label={`Use prompt: ${prompt}`}
                    sx={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      py: 0.65,
                      px: 1.25,
                      mb: 0.5,
                      borderRadius: '8px',
                      border: `1px solid ${theme.palette.divider}`,
                      background: isDark ? alpha(BRAND.slate700, 0.3) : alpha(BRAND.slate100, 0.8),
                      transition: 'all 0.2s',
                      '&:hover, &:focus-visible': {
                        background: alpha(theme.palette.primary.main, 0.08),
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                      },
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{ color: 'text.secondary', fontSize: '0.73rem', display: 'block', lineHeight: 1.3 }}
                    >
                      {prompt}
                    </Typography>
                  </ButtonBase>
                ))}
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ChatPage;
