import React from 'react';
import { Box, Container, Grid, Paper, Typography, useTheme } from '@mui/material';
import { LightbulbOutlined } from '@mui/icons-material';
import { motion } from 'framer-motion';
import ChatWindow from '@/components/chat/ChatWindow';
import AQICard from '@/components/aqi/AQICard';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';

const ChatPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
  <Box
    component="main"
    sx={{
      pt: 8,
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}
  >
    <Container
      maxWidth="xl"
      sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', px: { xs: 2, md: 3 }, py: 2 }}
    >
      <Grid container spacing={2.5} sx={{ flex: 1, minHeight: 0 }}>
        {/* Chat */}
        <Grid item xs={12} md={8} sx={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
          >
            <Paper
              sx={{
                flex: 1,
                minHeight: 0,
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

        {/* Sidebar AQI */}
        <Grid
          item
          xs={12}
          md={4}
          sx={{ display: { xs: 'none', md: 'block' }, overflowY: 'auto' }}
        >
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <AQICard />

            {/* Quick tips */}
            <Box
              sx={{
                mt: 2,
                p: 2.5,
                borderRadius: '20px',
                background: isDark ? alpha(BRAND.slate800, 0.6) : alpha('#FFFFFF', 0.85),
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5, color: 'text.secondary' }}>
                <LightbulbOutlined sx={{ fontSize: 15, color: BRAND.amber }} />
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.68rem' }}>
                  Quick prompts to try
                </Typography>
              </Box>
              {[
                'What mask should I buy for PM2.5?',
                'Safe exercise times for today?',
                'Best air purifier for 500 sqft?',
                'How to protect my child at school?',
              ].map((prompt) => (
                <Box
                  key={prompt}
                  sx={{
                    py: 1,
                    px: 1.5,
                    mb: 0.75,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    border: `1px solid ${theme.palette.divider}`,
                    background: isDark ? alpha(BRAND.slate700, 0.3) : alpha(BRAND.slate100, 0.8),
                    transition: 'all 0.2s',
                    '&:hover': {
                      background: alpha(theme.palette.primary.main, 0.08),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                    },
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem', display: 'block', lineHeight: 1.4 }}>
                    {prompt}
                  </Typography>
                </Box>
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
