import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: '홈' }} />
      <Tabs.Screen name="new" options={{ title: '습관 등록' }} />
      <Tabs.Screen name="collection" options={{ title: '도감' }} />
    </Tabs>
  );
}
