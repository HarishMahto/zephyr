import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FamilyMember } from '@/types';
import { fetchAQI } from '@/services/api';

export const INDIA_CITY_PRESETS = [
  { city: 'Delhi', area: 'Connaught Place, Delhi', lat: 28.6139, lon: 77.209, defaultAqi: 186, pm25: 72 },
  { city: 'Mumbai', area: 'Bandra West, Mumbai', lat: 19.076, lon: 72.8777, defaultAqi: 112, pm25: 41 },
  { city: 'Bengaluru', area: 'Indiranagar, Bengaluru', lat: 12.9716, lon: 77.5946, defaultAqi: 58, pm25: 19 },
  { city: 'Jaipur', area: 'Malviya Nagar, Jaipur', lat: 26.9124, lon: 75.7873, defaultAqi: 142, pm25: 53 },
  { city: 'Kolkata', area: 'Salt Lake, Kolkata', lat: 22.5726, lon: 88.3639, defaultAqi: 164, pm25: 61 },
  { city: 'Chennai', area: 'Adyar, Chennai', lat: 13.0827, lon: 80.2707, defaultAqi: 64, pm25: 21 },
  { city: 'Hyderabad', area: 'Jubilee Hills, Hyderabad', lat: 17.385, lon: 78.4867, defaultAqi: 84, pm25: 29 },
  { city: 'Pune', area: 'Kothrud, Pune', lat: 18.5204, lon: 73.8567, defaultAqi: 92, pm25: 33 },
  { city: 'Lucknow', area: 'Gomti Nagar, Lucknow', lat: 26.8467, lon: 80.9462, defaultAqi: 198, pm25: 79 },
  { city: 'Ahmedabad', area: 'Satellite, Ahmedabad', lat: 23.0225, lon: 72.5714, defaultAqi: 128, pm25: 47 },
] as const;

const DEFAULT_MEMBERS: FamilyMember[] = [
  {
    id: 'member-1',
    name: 'Aarav & Kids',
    relation: 'Immediate Family',
    area: 'Connaught Place, Delhi',
    city: 'Delhi',
    lat: 28.6139,
    lon: 77.209,
    aqi: 186,
    pm25: 72.4,
    weather: { temperature: 16.5, humidity: 68, windSpeed: 6.2, condition: 'Fog / Haze' },
    uv: { index: 3.4, maxIndex: 5.2, level: 'Moderate' },
  },
  {
    id: 'member-2',
    name: 'Parents',
    relation: 'Elderly (60+)',
    area: 'Malviya Nagar, Jaipur',
    city: 'Jaipur',
    lat: 26.9124,
    lon: 75.7873,
    aqi: 142,
    pm25: 53.1,
    weather: { temperature: 19.2, humidity: 52, windSpeed: 8.4, condition: 'Clear Sky' },
    uv: { index: 5.8, maxIndex: 6.9, level: 'Moderate' },
  },
  {
    id: 'member-3',
    name: 'Priya',
    relation: 'Sister',
    area: 'Bandra West, Mumbai',
    city: 'Mumbai',
    lat: 19.076,
    lon: 72.8777,
    aqi: 112,
    pm25: 41.0,
    weather: { temperature: 27.4, humidity: 71, windSpeed: 12.5, condition: 'Partly Cloudy' },
    uv: { index: 6.8, maxIndex: 8.1, level: 'High' },
  },
  {
    id: 'member-4',
    name: 'Rohan',
    relation: 'Brother',
    area: 'Indiranagar, Bengaluru',
    city: 'Bengaluru',
    lat: 12.9716,
    lon: 77.5946,
    aqi: 58,
    pm25: 18.6,
    weather: { temperature: 24.1, humidity: 58, windSpeed: 10.1, condition: 'Clear Sky' },
    uv: { index: 7.4, maxIndex: 8.8, level: 'High' },
  },
];

interface FamilyState {
  members: FamilyMember[];
  selectedMemberId: string | null;
  isRefreshing: boolean;
  selectMember: (id: string | null) => void;
  addMember: (member: Omit<FamilyMember, 'id'>) => void;
  removeMember: (id: string) => void;
  refreshAllMembers: () => Promise<void>;
}

export const useFamilyStore = create<FamilyState>()(
  persist(
    (set, get) => ({
      members: DEFAULT_MEMBERS,
      selectedMemberId: null,
      isRefreshing: false,

      selectMember: (id) => set({ selectedMemberId: id }),

      addMember: (member) =>
        set((state) => ({
          members: [
            ...state.members,
            { ...member, id: `member-${Date.now()}` },
          ],
        })),

      removeMember: (id) =>
        set((state) => ({
          members: state.members.filter((m) => m.id !== id),
          selectedMemberId:
            state.selectedMemberId === id ? null : state.selectedMemberId,
        })),

      refreshAllMembers: async () => {
        set({ isRefreshing: true });
        const current = get().members;
        const updated = await Promise.all(
          current.map(async (member) => {
            try {
              const live = await fetchAQI(member.city, member.lat, member.lon);
              return {
                ...member,
                aqi: live.aqi,
                pm25: live.pollutants.pm25 ?? member.pm25,
                weather: live.weather ?? member.weather,
                uv: live.uv ?? member.uv,
              };
            } catch {
              return member;
            }
          }),
        );
        set({ members: updated, isRefreshing: false });
      },
    }),
    {
      name: 'zephyr-family-members',
      partialize: (s) => ({ members: s.members }),
    },
  ),
);
