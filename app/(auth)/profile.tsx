import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/input';
import { useDispatch } from 'react-redux';
import { finishRegistration } from '@/lib/redux/appSlice';
import { useColorScheme } from 'nativewind';
import { THEME } from '@/lib/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { colorScheme } = useColorScheme();
  const theme = THEME[colorScheme];
  const [fullName, setFullName] = useState('');
  const [referrerPhone, setReferrerPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = () => {
    if (!fullName.trim()) {
      Alert.alert('Validation Error', 'Full name is required.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      dispatch(finishRegistration());
      console.log('Registered Profile');
      router.replace('/(tabs)');
      setLoading(false);
    }, 1000);
  };

  const handleSkip = () => {
    if (!fullName.trim()) {
      Alert.alert('Validation Error', 'Full name is required to skip.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      dispatch(finishRegistration());
      console.log('Registered Profile');
      router.replace('/(tabs)');
      setLoading(false);
    }, 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 justify-center items-center p-4">
        <View className="w-full max-w-sm">
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold">Tell us about you</Text>
          </View>

          <Input
            placeholder="Full name"
            value={fullName}
            onChangeText={setFullName}
            className="text-lg h-12"
            placeholderTextColor="hsl(var(--muted-foreground))"
          />

          <Input
            placeholder="Referrer phone (optional)"
            value={referrerPhone}
            onChangeText={setReferrerPhone}
            keyboardType="phone-pad"
            className="text-lg h-12 mt-4"
            placeholderTextColor="hsl(var(--muted-foreground))"
          />

          <View className="mt-8 flex-row gap-4">
            <View className="flex-1">
              <Button variant="outline" size="lg" onPress={handleSkip}>
                <Text>Skip</Text>
              </Button>
            </View>
            <View className="flex-1">
              <Button size="lg" onPress={handleContinue} disabled={loading}>
                {loading ? <ActivityIndicator color={theme.primaryForeground} /> : <Text>Continue</Text>}
              </Button>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
