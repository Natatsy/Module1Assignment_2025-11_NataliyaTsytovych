// services/settings.ts
import * as SecureStore from 'expo-secure-store';
import { AppSettings } from '../types';

const SETTINGS_KEY = 'app_settings';

export const loadSettings = async (): Promise<AppSettings | null> => {
  const json = await SecureStore.getItemAsync(SETTINGS_KEY);
  return json ? JSON.parse(json) : null;
};

export const saveSettings = async (settings: AppSettings): Promise<void> => {
  await SecureStore.setItemAsync(SETTINGS_KEY, JSON.stringify(settings));
};
