import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box, Typography, TextField, IconButton,
  Chip, Avatar, Tooltip, CircularProgress, useTheme,
} from '@mui/material';
import {
  Send, DeleteOutline, Air, Person, ContentCopy,
  SmartToy, WbSunny, Home, DirectionsBus, Masks, Spa, Public,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/store/chatStore';
import { useAQIStore } from '@/store/aqiStore';
import { useProfileStore } from '@/store/profileStore';
import { alpha } from '@mui/material/styles';
import { BRAND } from '@/theme/zephyrTheme';
import { formatDistanceToNow } from 'date-fns';
import type { Message } from '@/types';

// ── Typing animation dots ─────────────────────────────────────────────────────
const TypingIndicator: React.FC = () => (
  <Box sx={{ display: 'flex', gap: 0.6, alignItems: 'center', py: 0.5 }}>
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        style={{
          width: 8, height: 8, borderRadius: '50%',
          background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
        }}
        animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
      />
    ))}
  </Box>
);

// ── Message bubble ────────────────────────────────────────────────────────────
const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.sender === 'user';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(message.text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [message.text]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      layout
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: isUser ? 'row-reverse' : 'row',
          alignItems: 'flex-end',
          gap: 1.5,
          mb: 2,
        }}
        role="article"
        aria-label={`${isUser ? 'You' : 'Zephyr'} said`}
      >
        {/* Avatar */}
        <Avatar
          sx={{
            width: 36,
            height: 36,
            flexShrink: 0,
            background: isUser
              ? 'linear-gradient(135deg, #3B82F6, #8B5CF6)'
              : 'linear-gradient(135deg, #06B6D4, #10B981)',
            boxShadow: isUser
              ? `0 0 15px ${alpha(BRAND.blue, 0.4)}`
              : `0 0 15px ${alpha(BRAND.cyan, 0.4)}`,
          }}
        >
          {isUser ? <Person sx={{ fontSize: 18 }} /> : <SmartToy sx={{ fontSize: 18 }} />}
        </Avatar>

        {/* Bubble */}
        <Box sx={{ maxWidth: '72%', position: 'relative' }} className="group">
          <Box
            sx={{
              px: 2.5,
              py: 1.75,
              borderRadius: isUser ? '20px 20px 6px 20px' : '20px 20px 20px 6px',
              background: isUser
                ? 'linear-gradient(135deg, #3B82F6, #8B5CF6)'
                : isDark ? 'rgba(30, 41, 59, 0.9)' : 'rgba(241, 245, 249, 0.95)',
              border: isUser ? 'none' : `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
              backdropFilter: isUser ? 'none' : 'blur(10px)',
              boxShadow: isUser
                ? `0 4px 20px ${alpha(BRAND.blue, 0.3)}`
                : `0 4px 16px ${alpha('#000', isDark ? 0.3 : 0.06)}`,
            }}
          >
            {message.isStreaming ? (
              <TypingIndicator />
            ) : (
              <>
                <Typography
                  variant="body2"
                  sx={{
                    color: isUser ? '#FFFFFF' : theme.palette.text.primary,
                    lineHeight: 1.75,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {message.text}
                </Typography>
                {!isUser && message.sources && message.sources.length > 0 && (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.5, pt: 1, borderTop: `1px solid ${theme.palette.divider}` }}>
                    {message.sources.map((src) => (
                      <Chip
                        key={src.url}
                        component="a"
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        clickable
                        size="small"
                        icon={<Public sx={{ fontSize: '12px !important' }} />}
                        label={src.title}
                        sx={{
                          height: 22,
                          fontSize: '0.68rem',
                          maxWidth: 200,
                          background: alpha(theme.palette.primary.main, 0.1),
                          color: theme.palette.primary.main,
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                        }}
                      />
                    ))}
                  </Box>
                )}
              </>
            )}
          </Box>

          {/* Timestamp + Copy */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              mt: 0.5,
              justifyContent: isUser ? 'flex-end' : 'flex-start',
              opacity: 0.6,
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
              {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
            </Typography>
            {!isUser && !message.isStreaming && (
              <Tooltip title={copied ? 'Copied!' : 'Copy'} placement="top">
                <IconButton
                  size="small"
                  onClick={handleCopy}
                  sx={{ p: 0.3, color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                  aria-label="Copy message"
                >
                  <ContentCopy sx={{ fontSize: 12 }} />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

// ── Suggested prompts ─────────────────────────────────────────────────────────
const SUGGESTED_PROMPTS = [
  { label: 'Best morning routine for high AQI days?', icon: <WbSunny sx={{ fontSize: '14px !important' }} /> },
  { label: 'Top indoor air quality hacks for my home', icon: <Home sx={{ fontSize: '14px !important' }} /> },
  { label: 'Low-emission commute alternatives in my city', icon: <DirectionsBus sx={{ fontSize: '14px !important' }} /> },
  { label: 'Which mask is best for PM2.5 protection?', icon: <Masks sx={{ fontSize: '14px !important' }} /> },
  { label: 'Sustainable swaps to reduce my air impact', icon: <Spa sx={{ fontSize: '14px !important' }} /> },
];

// ── Main ChatWindow ────────────────────────────────────────────────────────────
const ChatWindow: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { messages, isLoading, sendMessage, clearChat } = useChatStore();
  const { data: aqiData } = useAQIStore();
  const { profile } = useProfileStore();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;
    setInputValue('');
    await sendMessage(text, profile?.city ?? aqiData?.city, aqiData?.aqi);
  }, [inputValue, isLoading, sendMessage, profile?.city, aqiData]);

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
      setInputValue(prompt);
      inputRef.current?.focus();
    },
    [],
  );

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: 0,
      }}
    >
      {/* Header */}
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

      {/* Messages */}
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
        {/* Empty state */}
        {messages.length === 0 && (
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

            {/* Suggested prompts */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
              {SUGGESTED_PROMPTS.map((prompt) => (
                <Chip
                  key={prompt.label}
                  icon={prompt.icon}
                  label={prompt.label}
                  onClick={() => handleSuggestedPrompt(prompt.label)}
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
        )}

        {/* Messages list */}
        <AnimatePresence>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </Box>

      {/* Input area */}
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: 2.5,
          borderTop: `1px solid ${theme.palette.divider}`,
          background: isDark ? 'rgba(15, 23, 42, 0.5)' : 'rgba(248, 250, 252, 0.8)',
        }}
      >
        {/* Screen reader status */}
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
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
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
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                aria-label="Send message"
                sx={{
                  width: 48,
                  height: 48,
                  background: inputValue.trim() && !isLoading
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
                  <Send sx={{ fontSize: 20, color: inputValue.trim() ? '#FFFFFF' : theme.palette.text.secondary }} />
                )}
              </IconButton>
            </span>
          </Tooltip>
        </Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block', textAlign: 'center' }}>
          Press Enter to send · Shift+Enter for new line · Powered by Google Gemini
        </Typography>
      </Box>
    </Box>
  );
};

export default ChatWindow;
