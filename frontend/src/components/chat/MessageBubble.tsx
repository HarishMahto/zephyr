/**
 * MessageBubble — Animated chat bubble for the Zephyr AI chat interface.
 *
 * Renders both user and assistant messages with distinct visual styling.
 * Assistant bubbles include a SmartToy avatar, grounding source chips,
 * and a copy-to-clipboard button.  User bubbles are aligned to the right
 * with a person avatar.
 *
 * Also exports the {@link TypingIndicator} component used while the assistant
 * is generating a response.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Typography, IconButton, Chip, Avatar, Tooltip, useTheme } from '@mui/material';
import { Person, ContentCopy, SmartToy, Public } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { formatDistanceToNow } from 'date-fns';
import { BRAND } from '@/theme/zephyrTheme';
import type { Message } from '@/types';

const TypingIndicator: React.FC = () => (
  <Box sx={{ display: 'flex', gap: 0.6, alignItems: 'center', py: 0.5 }}>
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
        }}
        animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
      />
    ))}
  </Box>
);

/** Renders a single user or assistant chat message bubble with copy & source chips. */
const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.sender === 'user';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    },
    [],
  );

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(message.text).then(() => {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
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
                  aria-label={copied ? 'Copied message' : 'Copy message'}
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

export default MessageBubble;
