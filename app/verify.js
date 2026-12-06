import { Text, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Verify() {
  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 60 }}>
      <TouchableOpacity onPress={function () { router.back(); }}>
        <Ionicons name="chevron-back" size={28} color="black" />
      </TouchableOpacity>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>사진 인증</Text>
    </View>
  );
}
