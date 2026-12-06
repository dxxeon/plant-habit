import { todayString, daysAgo } from '../lib/growth';

// 숫자를 바꾸면 시연 데이터로 초기화
export var DATA_VERSION = 2;

// 시연 데이터
export function makeDemo() {
  var plant1 = {
    id: 'demo-1',
    name: '물 2L 마시기',
    days: 14,
    perDay: 2,
    flowerType: 'tulip',
    water: 70,
    points: 6,
    wilted: false,
    recoverCount: 0,
    wiltCount: 0,
    plantedAt: daysAgo(7),
    photoGuide: '물병이나 컵을 들고 찍어주세요',
    checkItems: ['물병', '컵', '텀블러'],
  };

  var plant2 = {
    id: 'demo-2',
    name: '아침 스트레칭',
    days: 14,
    perDay: 2,
    flowerType: 'rose',
    water: 50,
    points: 10,
    wilted: false,
    recoverCount: 0,
    wiltCount: 0,
    plantedAt: daysAgo(11),
    photoGuide: '스트레칭하는 모습이나 요가 매트를 찍어주세요',
    checkItems: ['요가 매트', '스트레칭 자세', '운동복'],
  };

  var collected = {
    id: 'demo-c1',
    name: '독서 20분',
    days: 7,
    perDay: 1,
    flowerType: 'sunflower',
    plantedAt: daysAgo(20),
    collectedAt: daysAgo(13),
    wiltCount: 0,
  };

  var records = {};
  records[todayString()] = { 'demo-2': 1 };

  return {
    plants: [plant1, plant2],
    records: records,
    collection: [collected],
    lastVisit: todayString(),
  };
}
