import AsyncStorage from '@react-native-async-storage/async-storage';

export async function loadData(key, defaultValue) {
  var value = await AsyncStorage.getItem(key);
  if (value == null) {
    return defaultValue;
  }
  return JSON.parse(value);
}

export async function saveData(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
