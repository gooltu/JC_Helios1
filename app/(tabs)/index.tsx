
import { Text } from '@/components/ui/text';
import { useFocusEffect } from 'expo-router';
import { useRef, useState } from 'react';
import { View } from 'react-native';
// @ts-ignore
import ConfettiCannon from 'react-native-confetti-cannon';

export default function TabOneScreen() {
  const [showConfetti, setShowConfetti] = useState(true);
  const confettiRef = useRef(null);

  useFocusEffect(
    () => {
      // Show confetti only once
      if (showConfetti) {
        setShowConfetti(false);
      }
    }
  );

  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-2xl font-bold">Welcome to JewelChat!</Text>
      {showConfetti && (
        <ConfettiCannon
          count={200}
          origin={{ x: -10, y: 0 }}
          autoStart={true}
          ref={confettiRef}
          onAnimationEnd={() => {
            /* @ts-ignore */
            confettiRef.current = null
        }}
        />
      )}
    </View>
  );
}
