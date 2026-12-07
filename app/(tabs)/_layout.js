import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../../data/colors';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.point,
      tabBarInactiveTintColor: colors.subText,
      tabBarStyle: { backgroundColor: colors.card },
      tabBarLabelStyle: { fontFamily: fonts.regular },
    }}>
      <Tabs.Screen name="index" options={{
        title: '홈',
        tabBarIcon: function (props) { return <Ionicons name="home-outline" size={24} color={props.color} />; }
      }} />
      <Tabs.Screen name="new" options={{
        title: '습관 등록',
        tabBarIcon: function (props) { return <Ionicons name="add-circle-outline" size={24} color={props.color} />; }
      }} />
      <Tabs.Screen name="collection" options={{
        title: '도감',
        tabBarIcon: function (props) { return <Ionicons name="book-outline" size={24} color={props.color} />; }
      }} />
    </Tabs>
  );
}
