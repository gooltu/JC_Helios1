
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Mock Google Sign-In button
const GoogleSignInButton = ({ onPress, disabled }: { onPress: () => void; disabled?: boolean }) => (
  <Button
    variant="outline"
    size="lg"
    onPress={onPress}
    disabled={disabled}
    className="flex-row items-center justify-center"
  >
    {/* This is a simplified icon, you might use an actual Google icon component */}
    <Text className="text-2xl mr-4">G</Text>
    <Text>Sign in with Google</Text>
  </Button>
);
export default function GoogleScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      router.push('/profile');
      setLoading(false);
    }, 1000);
  };

  const handleSkip = () => {
    router.push('/profile');
  };

  return (
    <SafeAreaView className="flex-1 bg-background justify-center items-center p-4">
      <View className="w-full max-w-sm">
        <View className="items-center mb-8">
          <Text className="text-3xl font-bold">Sign in faster</Text>
          <Text className="text-muted-foreground text-center mt-2">
            Use your Google account for a quicker setup.
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" className="my-8" />
        ) : (
          <GoogleSignInButton onPress={handleGoogleSignIn} />
        )}

        <Button variant="ghost" className="mt-4" onPress={handleSkip} disabled={loading}>
          <Text>Skip for now</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
