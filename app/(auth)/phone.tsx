import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/input';
import { useDispatch } from 'react-redux';
import { setPhoneNumber } from '@/lib/redux/appSlice';
import { useColorScheme } from 'nativewind';
import { THEME } from '@/lib/theme';

export default function PhoneScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { colorScheme } = useColorScheme();
  const theme = THEME[colorScheme];
  const [phoneNumber, setLocalPhoneNumber] = useState('+91');
  const [loading, setLoading] = useState(false);
  const [isValid, setIsValid] = useState(false);

  const handlePhoneNumberChange = (number: string) => {
    setLocalPhoneNumber(number);
    // Simple validation for +91 numbers.
    if (number.startsWith('+91')) {
      setIsValid(number.length === 13);
    } else {
      setIsValid(false);
    }
  };

  const handleContinue = () => {
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      dispatch(setPhoneNumber(phoneNumber));
      router.push('/otp');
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
            <Text className="text-4xl font-bold">JewelChat</Text>
            <Text className="text-muted-foreground text-center mt-2">
              Enter your phone to get started
            </Text>
          </View>

          <Input
            placeholder="Enter your phone number"
            value={phoneNumber}
            onChangeText={handlePhoneNumberChange}
            keyboardType="phone-pad"
            autoFocus
            className="text-lg h-12" // Match previous styling
          />

          <Button
            className="mt-8"
            size="lg"
            disabled={!isValid || loading}
            onPress={handleContinue}>
            {loading ? (
              <ActivityIndicator size="small" color={theme.primaryForeground} />
            ) : (
              <Text>Continue</Text>
            )}
          </Button>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
