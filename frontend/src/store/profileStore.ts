import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProfile } from '@/types';

interface ProfileState {
  profile: UserProfile | null;
  isComplete: boolean;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  clearProfile: () => void;
}

const DEFAULT_PROFILE: UserProfile = {
  city: '',
  familySize: 2,
  hasChildren: false,
  hasElderly: false,
  commuteType: 'public',
  heatingType: 'gas',
  isWFH: false,
  lifestyle: 'moderate',
  concerns: [],
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: null,
      isComplete: false,

      setProfile: (profile) =>
        set({ profile, isComplete: Boolean(profile.city && profile.familySize) }),

      updateProfile: (partial) =>
        set((s) => {
          const updated = { ...(s.profile ?? DEFAULT_PROFILE), ...partial };
          return { profile: updated, isComplete: Boolean(updated.city) };
        }),

      clearProfile: () => set({ profile: null, isComplete: false }),
    }),
    { name: 'zephyr-profile' },
  ),
);
