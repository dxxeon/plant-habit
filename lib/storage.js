import AsyncStorage from '@react-native-async-storage/async-storage';

// 저장 키
// plants     : 키우는 식물 배열 (최대 3개)
// records    : 날짜별 인증 횟수 { '2026-12-06': { 식물id: 1 } }
// collection : 도감에 수집한 꽃 배열
// lastVisit  : 마지막으로 앱을 연 날짜 '2026-12-06'
// condition  : 오늘의 랜덤 조건 { date: '2026-12-06', text: '...' }

// 저장된 값을 불러온다. 없으면 defaultValue를 돌려준다.
export async function loadData(key, defaultValue) {
  var value = await AsyncStorage.getItem(key);
  if (value == null) {
    return defaultValue;
  }
  return JSON.parse(value);
}

// 값을 JSON 문자열로 바꿔서 저장한다.
export async function saveData(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
