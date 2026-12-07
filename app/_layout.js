import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';

export default function RootLayout() {
  const [loaded] = useFonts({
    'Paperlogy-SemiBold': require('../assets/fonts/Paperlogy-SemiBold.ttf'),
    'Paperlogy-Light': require('../assets/fonts/Paperlogy-Light.ttf'),
    'Ownglyph-ParkDahyun': require('../assets/fonts/Ownglyph-ParkDahyun.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="verify" />
      <Stack.Screen name="detail" />
    </Stack>
  );
}
