import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { SplashScreen, Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor, RootState } from '@/lib/redux/store';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { isRegistered } = useSelector((state: RootState) => state.app);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Wait until navigation segments are ready
    console.log('Segments', segments);
    if (segments.length == 0) {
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
  }, [isRegistered, segments, router]);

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
  const { colorScheme, setColorScheme } = useColorScheme();

  // This effect ensures that the color scheme is set to 'dark'.
  // NativeWind will persist this value, so it remains dark on subsequent app launches.
  useEffect(() => {
    setColorScheme('dark');
  }, [setColorScheme]);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor} onBeforeLift={() => SplashScreen.hideAsync()}>
        <ThemeProvider value={NAV_THEME[colorScheme ?? 'dark']}>
          <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
          <RootLayoutNav />
          <PortalHost />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}
