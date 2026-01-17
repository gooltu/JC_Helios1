import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AppState {
  phoneNumber: string;
  isRegistered: boolean;
  setPhoneNumber: (phoneNumber: string) => void;
  finishRegistration: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      phoneNumber: '',
      isRegistered: false,
      setPhoneNumber: (phoneNumber) => set({ phoneNumber }),
      finishRegistration: () => set({ isRegistered: false }),
    }),
    {
      name: 'jewel-chat-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
