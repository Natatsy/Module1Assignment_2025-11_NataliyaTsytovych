import * as SecureStore from 'expo-secure-store';
import { AppSettings } from '../types';

const SETTINGS_KEY = 'app_settings';

export const saveSettings = async (settings: AppSettings) => {
  await SecureStore.setItemAsync(SETTINGS_KEY, JSON.stringify(settings));
};

export const loadSettings = async (): Promise<AppSettings | null> => {
  const data = await SecureStore.getItemAsync(SETTINGS_KEY);
  return data ? JSON.parse(data) : null;
};
