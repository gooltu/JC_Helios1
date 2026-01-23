import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OtpInput } from 'react-native-otp-entry';
import { useColorScheme } from 'nativewind';
import { THEME } from '@/lib/theme';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/redux/store';

const CORRECT_OTP = '123456';

export default function OTPScreen() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const theme = THEME[colorScheme];
  const { phoneNumber } = useSelector((state: RootState) => state.app);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleContinue = () => {
    setLoading(true);
    setTimeout(() => {
      if (otp === CORRECT_OTP) {
        router.push('/google');
      } else {
       
        // In a real app, you might want to use the shake animation from the library
      }
      setLoading(false);
    }, 1000);
  };

  const resendOtp = () => {
    setCountdown(60);
    // Add logic to resend OTP
  };

  return (
    <SafeAreaView className="flex-1 bg-background justify-center items-center p-4">
      <View className="w-full max-w-sm">
        <View className="items-center mb-8">
          <Text className="text-3xl font-bold">Verify your number</Text>
          <Text className="text-muted-foreground text-center mt-2">
            Enter the 6-digit code sent to {phoneNumber}
          </Text>
        </View>

        <OtpInput
          numberOfDigits={6}
          onTextChange={setOtp}
          focusStickBlinkingDuration={500}
          onFilled={setOtp}
          theme={{
            pinCodeContainerStyle: {
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: theme.input,
              borderWidth: 1,
              borderColor: theme.border,
            },
            pinCodeTextStyle: {
              color: theme.foreground,
              fontSize: 20,
            },
            focusedPinCodeContainerStyle: {
              borderColor: theme.primary,
            },
          }}
        />

        <View className="flex-row justify-center mt-6">
          <Text className="text-muted-foreground">Didn't receive code? </Text>
          <Button variant="link" onPress={resendOtp} disabled={countdown > 0}>
            <Text className={countdown > 0 ? 'text-muted-foreground' : ''}>
              {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
            </Text>
          </Button>
        </View>

        <Button
          className="mt-8"
          size="lg"
          disabled={otp.length !== 6 || loading}
          onPress={handleContinue}
        >
          {loading ? (
            <ActivityIndicator size="small" color={theme.primaryForeground} />
          ) : (
            <Text>Continue</Text>
          )}
        </Button>
      </View>
    </SafeAreaView>
  );
}
