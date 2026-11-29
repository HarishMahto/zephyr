/**
 * ChatWindow — Main Zephyr AI conversational interface.
 *
 * Orchestrates the header status bar (showing active city AQI and Clear Chat
 * button), scrollable ARIA-live message log, suggested empty state prompts,
 * and sticky multiline input bar backed by {@link useChatStore}.
 */
import React, { useCallback, useEffect, useRef } from 'react';
import { Box, Typography, IconButton, Chip, Tooltip, useTheme } from '@mui/material';
import { DeleteOutline, Air } from '@mui/icons-material';
import { AnimatePresence } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { useChatStore } from '@/store/chatStore';
import { useAQIStore } from '@/store/aqiStore';
import { useProfileStore } from '@/store/profileStore';
import { BRAND } from '@/theme/zephyrTheme';
import MessageBubble from '@/components/chat/MessageBubble';
import ChatEmptyState from '@/components/chat/ChatEmptyState';
import ChatInputBar from '@/components/chat/ChatInputBar';

/**
 * Primary chat panel handling message submission, auto-scroll, and quick prompts.
 */
const ChatWindow: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { messages, draftText, isLoading, setDraftText, sendMessage, clearChat } =
    useChatStore();
  const { data: aqiData } = useAQIStore();
  const { profile } = useProfileStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(async () => {
    const text = draftText.trim();
    if (!text || isLoading) return;
    setDraftText('');
    await sendMessage(text, profile?.city ?? aqiData?.city, aqiData?.aqi);
  }, [draftText, isLoading, setDraftText, sendMessage, profile?.city, aqiData]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  const handleSuggestedPrompt = useCallback(
    (prompt: string) => {
      setDraftText(prompt);
      inputRef.current?.focus();
    },
    [setDraftText],
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
      <Box
        sx={{
          px: 3,
          py: 2,
          borderBottom: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: isDark ? 'rgba(15, 23, 42, 0.5)' : 'rgba(248, 250, 252, 0.8)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            component="img"
            src="/logo.jpg"
            alt="Zephyr logo"
            sx={{
              width: 42,
              height: 42,
              borderRadius: '12px',
              objectFit: 'cover',
              boxShadow: `0 0 20px ${alpha(BRAND.cyan, 0.35)}`,
            }}
          />
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Zephyr Assistant
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: BRAND.emerald,
                  boxShadow: `0 0 6px ${BRAND.emerald}`,
                }}
                className="animate-pulse-glow"
              />
              <Typography variant="caption" sx={{ color: BRAND.emerald, fontSize: '0.7rem' }}>
                Online • Powered by Gemini AI
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {aqiData && (
            <Chip
              icon={<Air sx={{ fontSize: '14px !important' }} />}
              label={`AQI ${aqiData.aqi} · ${aqiData.city}`}
              size="small"
              sx={{
                fontSize: '0.72rem',
                height: 26,
                background: alpha(BRAND.cyan, 0.1),
                border: `1px solid ${alpha(BRAND.cyan, 0.25)}`,
                color: BRAND.cyan,
              }}
            />
          )}
          <Tooltip title="Clear conversation">
            <IconButton
              onClick={clearChat}
              size="small"
              sx={{ color: 'text.secondary', '&:hover': { color: BRAND.rose } }}
              aria-label="Clear chat"
            >
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      <Box
        role="log"
        aria-label="Chat conversation"
        aria-live="polite"
        aria-relevant="additions"
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: { xs: 2, md: 3 },
          py: 3,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {messages.length === 0 && <ChatEmptyState onSelectPrompt={handleSuggestedPrompt} />}
        <AnimatePresence>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </Box>

      <ChatInputBar
        inputRef={inputRef}
        value={draftText}
        isLoading={isLoading}
        onChange={setDraftText}
        onKeyDown={handleKeyDown}
        onSend={handleSend}
      />
    </Box>
  );
};

export default ChatWindow;
