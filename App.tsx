// App.tsx
import React, { createContext, useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { loadSettings } from './services/settings';
import { AppSettings } from './types';
import SettingsScreen from './app/settings';

export const ThemeContext = createContext<'light' | 'dark'>('light');

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const settings = await loadSettings();
      if (settings?.theme) setTheme(settings.theme);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ThemeContext.Provider value={theme}>
      <View className={theme === 'dark' ? 'bg-gray-900 flex-1' : 'bg-gray-50 flex-1'}>
        <SettingsScreen />
      </View>
    </ThemeContext.Provider>
  );
}
