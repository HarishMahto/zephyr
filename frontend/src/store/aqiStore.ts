import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AQIData } from '@/types';
import { fetchAQI } from '@/services/api';

interface AQIState {
  data: AQIData | null;
  isLoading: boolean;
  error: string | null;
  lastFetched: number | null;
  loadAQI: (city: string) => Promise<void>;
  clearError: () => void;
}

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export const useAQIStore = create<AQIState>()(
  persist(
    (set, get) => ({
      data: null,
      isLoading: false,
      error: null,
      lastFetched: null,

      loadAQI: async (city) => {
        const { lastFetched, data } = get();
        const now = Date.now();

        // Use cache if fresh and same city
        if (
          data &&
          lastFetched &&
          now - lastFetched < CACHE_DURATION &&
          data.city.toLowerCase() === city.toLowerCase()
        ) {
          return;
        }

        set({ isLoading: true, error: null });
        try {
          const result = await fetchAQI(city);
          set({ data: result, isLoading: false, lastFetched: now });
        } catch (err) {
          set({
            error: err instanceof Error ? err.message : 'Failed to fetch AQI data',
            isLoading: false,
          });
        }
      },

      clearError: () => set({ error: null }),
    }),
    { name: 'zephyr-aqi', partialize: (s) => ({ data: s.data, lastFetched: s.lastFetched }) },
  ),
);
