import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  initialRouteName: '(auth)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hideAsync();
    }, 500);
  }, []);

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="happy-line" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="help-circle" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="ai-sunday-chat" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="reunion-planner" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="gang-radar" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="nickname" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="friend-score" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="chat" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="group-chat" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </>
  );
}
