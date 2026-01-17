import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { SplashScreen, Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { isRegistered } = useAppStore();
  const segments = useSegments();
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsubscribe = useAppStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });
    if (useAppStore.persist.hasHydrated()) {
      setHydrated(true);
    }
    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    // Wait until hydration and navigation segments are ready
    if (!hydrated || segments.length === 0) {
      return;
    }
    
    const inAuthGroup = segments[0] === '(auth)';

    if (isRegistered && inAuthGroup) {
      router.replace('/(tabs)');
      console.log('Registered');
    } else if (!isRegistered && !inAuthGroup) {
      console.log('Not Registered');
      router.replace('/(auth)/getting-started');
    }
  }, [hydrated, isRegistered, segments, router]);

  useEffect(() => {
    if (hydrated) {
      SplashScreen.hideAsync();
    }
  }, [hydrated]);

  if (!hydrated) {
    return null; // Or a custom splash screen component
  }

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)/getting-started" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)/phone" options={{ headerShown: false, presentation: 'modal' }} />
      <Stack.Screen name="(auth)/otp" options={{ headerShown: false, presentation: 'modal' }} />
      <Stack.Screen name="(auth)/google" options={{ headerShown: false, presentation: 'modal' }} />
      <Stack.Screen name="(auth)/profile" options={{ headerShown: false, presentation: 'modal' }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}


export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <RootLayoutNav />
      <PortalHost />
    </ThemeProvider>
  );
}
