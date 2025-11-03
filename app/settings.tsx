// app/settings.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Switch, Alert } from 'react-native';
import { loadSettings, saveSettings } from '../services/settings';
import { AppSettings } from '../types';

const DEFAULT_SETTINGS: AppSettings = {
  userName: '',
  theme: 'light',
};

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const loaded = await loadSettings();
      if (loaded) setSettings(loaded);
      setLoading(false);
    })();
  }, []);

  const onSave = async () => {
    try {
      await saveSettings(settings);
      Alert.alert('Saved', 'Settings saved successfully!');
    } catch (err) {
      Alert.alert('Error', 'Could not save settings.');
    }
  };

  return (
    <View className={`flex-1 p-4 ${settings.theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Text
        className={`text-2xl font-bold mb-4 ${
          settings.theme === 'dark' ? 'text-white' : 'text-black'
        }`}
      >
        Settings
      </Text>

      <View className="mb-4">
        <Text className={`mb-1 ${settings.theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
          Your name
        </Text>
        <TextInput
          value={settings.userName}
          onChangeText={(v) => setSettings({ ...settings, userName: v })}
          placeholder="Enter your name"
          className={`border px-3 py-2 rounded ${
            settings.theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-black'
          }`}
          placeholderTextColor={settings.theme === 'dark' ? '#aaa' : '#666'}
        />
      </View>

      <View className="mb-4 flex-row items-center justify-between">
        <Text className={settings.theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}>
          Dark Theme
        </Text>
        <Switch
          value={settings.theme === 'dark'}
          onValueChange={(val) => setSettings({ ...settings, theme: val ? 'dark' : 'light' })}
        />
      </View>

      <Button title="Save Settings" onPress={onSave} disabled={loading} />
    </View>
  );
}
