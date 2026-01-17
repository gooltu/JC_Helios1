
import { Tabs } from 'expo-router';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

function TabBarIcon({ name, color }: { name: string; color: string }) {
    // You can use a proper icon library here
    return <Text style={{ color }}>{name.charAt(0)}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: 'center',
        headerTitle: () => (
          <View>
            <Text className="text-xl font-bold">JewelChat</Text>
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="Home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Tab Two',
          tabBarIcon: ({ color }) => <TabBarIcon name="Two" color={color} />,
        }}
      />
      <Tabs.Screen
        name="three"
        options={{
          title: 'Tab Three',
          tabBarIcon: ({ color }) => <TabBarIcon name="Three" color={color} />,
        }}
      />
    </Tabs>
  );
}
