import { act } from '@testing-library/react';
import { useChatStore } from './chatStore';
import { useAQIStore } from './aqiStore';
import { useProfileStore } from './profileStore';
import { useThemeStore } from './themeStore';
import * as api from '@/services/api';
import type { UserProfile } from '@/types';

jest.mock('@/services/api');
const mockedApi = api as jest.Mocked<typeof api>;

describe('Zustand Stores', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    useChatStore.getState().clearChat();
  });

  describe('useChatStore', () => {
    it('adds and clears messages', () => {
      act(() => {
        useChatStore.getState().clearChat();
        useChatStore.getState().addMessage({
          id: '1',
          sender: 'user',
          text: 'Hello',
          timestamp: new Date(),
        });
      });
      expect(useChatStore.getState().messages).toHaveLength(1);
      act(() => {
        useChatStore.getState().clearChat();
      });
      expect(useChatStore.getState().messages).toHaveLength(0);
    });

    it('sends message and updates assistant reply', async () => {
      mockedApi.sendChatMessage.mockResolvedValueOnce({
        reply: 'Wear an N95 mask.',
        sessionId: 's1',
      });

      await act(async () => {
        await useChatStore.getState().sendMessage('Mask advice?', 'Delhi', 180);
      });

      const msgs = useChatStore.getState().messages;
      expect(msgs).toHaveLength(2);
      expect(msgs[1].text).toBe('Wear an N95 mask.');
      expect(msgs[1].isStreaming).toBe(false);
      expect(useChatStore.getState().isLoading).toBe(false);
    });

    it('handles sendMessage error and clears error', async () => {
      mockedApi.sendChatMessage.mockRejectedValueOnce(new Error('Network down'));

      await act(async () => {
        await useChatStore.getState().sendMessage('Hello');
      });

      expect(useChatStore.getState().error).toBe('Network down');
      expect(useChatStore.getState().messages[1].text).toContain('Network down');

      act(() => {
        useChatStore.getState().clearError();
      });
      expect(useChatStore.getState().error).toBeNull();
    });
  });

  describe('useAQIStore', () => {
    it('loads AQI data and uses cache on subsequent call', async () => {
      mockedApi.fetchAQI.mockResolvedValueOnce({
        city: 'Delhi',
        aqi: 175,
        dominantPollutant: 'pm25',
        timestamp: new Date().toISOString(),
        pollutants: { pm25: 65 },
      });

      await act(async () => {
        await useAQIStore.getState().loadAQI('Delhi');
      });
      expect(useAQIStore.getState().data?.aqi).toBe(175);

      // Cached call
      await act(async () => {
        await useAQIStore.getState().loadAQI('delhi');
      });
      expect(mockedApi.fetchAQI).toHaveBeenCalledTimes(1);
    });

    it('handles fetchAQI error', async () => {
      useAQIStore.setState({ data: null, lastFetched: null, error: null, isLoading: false });
      mockedApi.fetchAQI.mockRejectedValueOnce(new Error('AQI error'));

      await act(async () => {
        await useAQIStore.getState().loadAQI('Unknown');
      });

      expect(useAQIStore.getState().error).toBe('AQI error');
      act(() => {
        useAQIStore.getState().clearError();
      });
      expect(useAQIStore.getState().error).toBeNull();
    });
  });

  describe('useProfileStore', () => {
    const profile: UserProfile = {
      city: 'Mumbai',
      familySize: 3,
      hasChildren: true,
      hasElderly: false,
      commuteType: 'public',
      heatingType: 'none',
      isWFH: false,
      lifestyle: 'active',
      concerns: ['Indoor air quality'],
    };

    it('sets, updates, and clears profile', () => {
      act(() => {
        useProfileStore.getState().setProfile(profile);
      });
      expect(useProfileStore.getState().isComplete).toBe(true);
      expect(useProfileStore.getState().profile?.city).toBe('Mumbai');

      act(() => {
        useProfileStore.getState().updateProfile({ city: 'Pune' });
      });
      expect(useProfileStore.getState().profile?.city).toBe('Pune');

      act(() => {
        useProfileStore.getState().clearProfile();
      });
      expect(useProfileStore.getState().profile).toBeNull();
      expect(useProfileStore.getState().isComplete).toBe(false);

      // updateProfile when profile is null uses DEFAULT_PROFILE
      act(() => {
        useProfileStore.getState().updateProfile({ city: 'Jaipur' });
      });
      expect(useProfileStore.getState().profile?.city).toBe('Jaipur');
    });
  });

  describe('useThemeStore', () => {
    it('toggles and sets theme mode', () => {
      act(() => {
        useThemeStore.getState().setMode('dark');
        useThemeStore.getState().toggleMode();
      });
      expect(useThemeStore.getState().mode).toBe('light');
      act(() => {
        useThemeStore.getState().toggleMode();
      });
      expect(useThemeStore.getState().mode).toBe('dark');
    });
  });
});
