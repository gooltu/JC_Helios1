import { View, Dimensions, Image } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

const { width } = Dimensions.get('window');

const carouselData = [
  {
    image: require('../../assets/images/react-native-reusables-dark.png'),
    title: 'Welcome to JewelChat',
    text: 'The best place to chat with your friends.',
  },
  {
    image: require('../../assets/images/react-native-reusables-dark.png'),
    title: 'Connect with Friends',
    text: 'Easily find and connect with your friends.',
  },
  {
    image: require('../../assets/images/react-native-reusables-dark.png'),
    title: 'Secure and Private',
    text: 'Your conversations are end-to-end encrypted.',
  },
];

export default function GettingStartedScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: (typeof carouselData)[0] }) => (
    <View className="flex-1 justify-center items-center p-4">
      <Image
        source={item.image}
        style={{ width: width * 0.8, height: width * 0.8, resizeMode: 'contain' }}
      />
      <Text className="text-2xl font-bold mt-8 text-center">{item.title}</Text>
      <Text className="text-lg text-muted-foreground mt-2 text-center">{item.text}</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-center items-center">
        <Carousel
          loop={false}
          width={width}
          height={width}
          data={carouselData}
          scrollAnimationDuration={500}
          renderItem={renderItem}
        />
      </View>
      <View className="p-4">
        <Button size="lg" onPress={() => router.push('/(auth)/phone')}>
          <Text>Get Started</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
