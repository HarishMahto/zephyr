/**
 * ChatInputBar — Sticky input row at the bottom of the Zephyr chat interface.
 *
 * Contains a multi-line text field that expands up to 4 rows, a send button
 * that disables while a response is loading, and a character-count indicator.
 * Pressing Enter without Shift submits the message; Shift+Enter adds a newline.
 */
import React from 'react';
import { Box, CircularProgress, IconButton, TextField, Tooltip, Typography, useTheme } from '@mui/material';
import { Send } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';

interface ChatInputBarProps {
  inputRef: React.RefObject<HTMLInputElement>;
  value: string;
  isLoading: boolean;
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onSend: () => void;
}

/** Multiline chat input field and send button with screen-reader loading status. */
const ChatInputBar: React.FC<ChatInputBarProps> = ({
  inputRef,
  value,
  isLoading,
  onChange,
  onKeyDown,
  onSend,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        px: { xs: 2, md: 3 },
        py: 2.5,
        borderTop: `1px solid ${theme.palette.divider}`,
        background: isDark ? 'rgba(15, 23, 42, 0.5)' : 'rgba(248, 250, 252, 0.8)',
      }}
    >
      <span
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
        style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}
      >
        {isLoading ? 'Zephyr is thinking...' : ''}
      </span>

      <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
        <TextField
          inputRef={inputRef}
          fullWidth
          multiline
          maxRows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask about air quality, routines, sustainable tips..."
          disabled={isLoading}
          aria-label="Type a message to Zephyr"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '14px',
              fontSize: '0.9rem',
              background: isDark ? alpha(BRAND.slate800, 0.8) : '#FFFFFF',
              '& fieldset': { borderColor: theme.palette.divider },
              '&:hover fieldset': { borderColor: alpha(theme.palette.primary.main, 0.35) },
              '&.Mui-focused fieldset': {
                borderColor: theme.palette.primary.main,
                boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            },
          }}
        />
        <Tooltip title="Send message (Enter)">
          <span>
            <IconButton
              onClick={onSend}
              disabled={!value.trim() || isLoading}
              aria-label="Send message"
              sx={{
                width: 48,
                height: 48,
                background: value.trim() && !isLoading
                  ? 'linear-gradient(135deg, #06B6D4, #3B82F6)'
                  : 'action.disabledBackground',
                borderRadius: '14px',
                transition: 'all 0.2s',
                flexShrink: 0,
                '&:hover': {
                  transform: 'scale(1.05)',
                  boxShadow: `0 4px 20px ${alpha(BRAND.cyan, 0.4)}`,
                },
                '&:disabled': { opacity: 0.4 },
              }}
            >
              {isLoading ? (
                <CircularProgress size={18} sx={{ color: BRAND.cyan }} />
              ) : (
                <Send sx={{ fontSize: 20, color: value.trim() ? '#FFFFFF' : theme.palette.text.secondary }} />
              )}
            </IconButton>
          </span>
        </Tooltip>
      </Box>
      <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block', textAlign: 'center' }}>
        Press Enter to send · Shift+Enter for new line · Powered by Google Gemini
      </Typography>
    </Box>
  );
};

export default ChatInputBar;
