// 꽃 3종과 성장 단계별 일러스트

// 습관을 등록하면 이 중 하나가 무작위로 배정된다.
export var flowerTypes = ['sunflower', 'rose', 'tulip'];

export var flowers = {
  sunflower: { name: '해바라기', image: require('../assets/plants/flower-sunflower.png') },
  rose: { name: '장미', image: require('../assets/plants/flower-rose.png') },
  tulip: { name: '튤립', image: require('../assets/plants/flower-tulip.png') },
};

// 씨앗 ~ 꽃봉오리는 모든 꽃이 같은 그림을 쓴다.
export var stageNames = ['씨앗', '새싹', '줄기', '꽃봉오리', '꽃'];

export var stageImages = [
  require('../assets/plants/seed.png'),
  require('../assets/plants/sprout.png'),
  require('../assets/plants/stem.png'),
  require('../assets/plants/bud.png'),
];

export var wiltedImage = require('../assets/plants/wilted.png');
