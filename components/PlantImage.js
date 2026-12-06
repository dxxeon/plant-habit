import { Image } from 'react-native';
import { flowers, stageImages, wiltedImage } from '../data/flowers';
import { getStage } from '../lib/growth';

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

  return (
    <Image
      source={source}
      style={{ width: props.size * 270 / 473, height: props.size }}
    />
  );
}
