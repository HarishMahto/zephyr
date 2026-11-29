import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Message, ChatRequest } from '@/types';
import { sendChatMessage } from '@/services/api';

interface ChatState {
  messages: Message[];
  draftText: string;
  sessionId: string;
  isLoading: boolean;
  error: string | null;
  setDraftText: (text: string) => void;
  addMessage: (msg: Message) => void;
  sendMessage: (text: string, city?: string, aqi?: number) => Promise<void>;
  clearChat: () => void;
  clearError: () => void;
}

const generateId = () => Math.random().toString(36).slice(2, 11);
const generateSessionId = () => `session_${Date.now()}_${generateId()}`;

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      draftText: '',
      sessionId: generateSessionId(),
      isLoading: false,
      error: null,

      setDraftText: (draftText) => set({ draftText }),

      addMessage: (msg) =>
        set((state) => ({ messages: [...state.messages, msg] })),

      sendMessage: async (text, city, aqi) => {
        const { sessionId, messages } = get();

        const userMsg: Message = {
          id: generateId(),
          sender: 'user',
          text,
          timestamp: new Date(),
        };

        set({ messages: [...messages, userMsg], isLoading: true, error: null });

        const thinkingMsg: Message = {
          id: generateId(),
          sender: 'assistant',
          text: '',
          timestamp: new Date(),
          isStreaming: true,
        };

        set((s) => ({ messages: [...s.messages, thinkingMsg] }));

        try {
          const payload: ChatRequest = { message: text, sessionId, city, currentAQI: aqi };
          const response = await sendChatMessage(payload);

          set((s) => ({
            messages: s.messages.map((m) =>
              m.isStreaming
                ? { ...m, text: response.reply, sources: response.sources, isStreaming: false }
                : m,
            ),
            isLoading: false,
          }));
        } catch (err) {
          const errorText =
            err instanceof Error ? err.message : 'Failed to get a response. Please try again.';
          set((s) => ({
            messages: s.messages.map((m) =>
              m.isStreaming
                ? { ...m, text: errorText, isStreaming: false }
                : m,
            ),
            isLoading: false,
            error: errorText,
          }));
        }
      },

      clearChat: () =>
        set({ messages: [], sessionId: generateSessionId(), error: null }),

      clearError: () => set({ error: null }),
    }),
    {
      name: 'zephyr-chat',
      partialize: (state) => ({ messages: state.messages.slice(-20), sessionId: state.sessionId }),
    },
  ),
);
