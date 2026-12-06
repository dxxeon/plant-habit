import { View, Text, StyleSheet } from 'react-native';
import CircleGauge from './CircleGauge';
import StatusChip from './StatusChip';
import PlantImage from './PlantImage';
import { colors, fonts } from '../data/colors';
import { stageNames } from '../data/flowers';
import { getStage, stagePoints, nextStageLeft, collectLeft, isThirsty } from '../lib/growth';

// 정원 카드 1장: 습관 이름, 식물 그림, 상태 칩, 원형 게이지 3개
// props: plant, count(오늘 인증 횟수), width(카드 폭)
export default function PlantCard(props) {
  var plant = props.plant;
  var stage = getStage(plant);
  var points = stagePoints(plant.days);

  // 상태 칩 글자
  var chipText = '오늘 인증 ' + props.count + '/' + plant.perDay;
  var chipWarning = false;
  if (plant.wilted) {
    chipText = '시들었어요 · 회복 ' + plant.recoverCount + '/3';
    chipWarning = true;
  } else if (props.count >= plant.perDay) {
    chipText = '오늘 인증 완료';
  } else if (isThirsty(plant)) {
    chipText = '목말라요 · 오늘 ' + props.count + '/' + plant.perDay;
    chipWarning = true;
  }

  // 가운데 게이지: 다음 단계까지 (꽃 단계면 마지막 단계)
  var nextValue = '꽃';
  var nextLabel = '마지막 단계';
  var nextPercent = 100;
  if (stage < 4) {
    nextValue = String(nextStageLeft(plant));
    nextLabel = stageNames[stage + 1] + '까지';
    nextPercent = (plant.points - points[stage]) / (points[stage + 1] - points[stage]) * 100;
  }

  return (
    <View style={{ width: props.width, paddingHorizontal: 20 }}>
      <Text style={styles.name}>{plant.name}</Text>

      <View style={styles.imageBox}>
        <View style={styles.chip}>
          <StatusChip text={chipText} warning={chipWarning} />
        </View>
        <PlantImage plant={plant} size={300} />
      </View>

      <View style={styles.gauges}>
        <CircleGauge percent={plant.water} value={plant.water + '%'} label="수분" color={colors.water} />
        <CircleGauge percent={nextPercent} value={nextValue} label={nextLabel} color={colors.green} />
        <CircleGauge percent={plant.points / plant.days * 100} value={String(collectLeft(plant))} label="수집까지" color={colors.green} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
    marginBottom: 12,
  },
  imageBox: {
    height: 400,
    borderRadius: 20,
    backgroundColor: colors.cardSoft,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
  chip: {
    position: 'absolute',
    top: 14,
    left: 14,
  },
  gauges: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
});
