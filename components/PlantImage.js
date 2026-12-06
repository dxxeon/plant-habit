import { Image } from 'react-native';
import { flowers, stageImages, wiltedImage } from '../data/flowers';
import { getStage } from '../lib/growth';

// 식물 상태에 맞는 그림을 고른다.
// 시들면 시든 화분, 꽃봉오리까지는 공통 그림, 꽃 단계부터 배정된 꽃 그림
// props: plant, size(그림 높이)
export default function PlantImage(props) {
  var stage = getStage(props.plant);
  var source = stageImages[0];

  if (props.plant.wilted) {
    source = wiltedImage;
  } else if (stage == 4) {
    source = flowers[props.plant.flowerType].image;
  } else {
    source = stageImages[stage];
  }

  // 그림 원본 비율 270 x 473
  return (
    <Image
      source={source}
      style={{ width: props.size * 270 / 473, height: props.size }}
    />
  );
}
