import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import ModalBox from './ModalBox';
import PlantImage from './PlantImage';
import { flowers } from '../data/flowers';
import { bloomPoint, collectLeft } from '../lib/growth';
import { colors, fonts } from '../data/colors';

// 성장 축하 모달: 단계 상승, 개화(꽃 공개), 도감 수집, 회복
// props: event({ type, stage, plant }), onClose
export default function GrowthModal(props) {
  var plant = props.event.plant;
  var flowerName = flowers[plant.flowerType].name;

  var title = '';
  var message = '';
  if (props.event.type == 'stage') {
    var stageTitles = ['', '새싹이 돋았어요!', '줄기가 자랐어요!', '꽃봉오리가 맺혔어요!'];
    title = stageTitles[props.event.stage];
    message = '꽃이 피려면 ' + (bloomPoint(plant.days) - plant.points) + '일 더 지켜주세요.';
  } else if (props.event.type == 'bloom') {
    title = '꽃이 피었어요!';
    message = flowerName + ' 꽃이 피었어요.\n' + collectLeft(plant) + '일만 더 지키면 도감에 등록돼요.';
  } else if (props.event.type == 'collect') {
    title = '도감에 등록됐어요!';
    message = flowerName + ' 꽃을 도감에 수집했어요.\n' + plant.days + '일 동안 정말 수고했어요!';
  } else if (props.event.type == 'recover') {
    title = '다시 살아났어요!';
    message = '3번 연속 인증해서 수분이 50%로 회복됐어요.';
  }

  return (
    <ModalBox>
      <View style={styles.imageCircle}>
        <PlantImage plant={plant} size={150} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      <TouchableOpacity style={styles.button} onPress={props.onClose}>
        <Text style={styles.buttonText}>확인</Text>
      </TouchableOpacity>
    </ModalBox>
  );
}

const styles = StyleSheet.create({
  imageCircle: {
    alignSelf: 'center',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
    paddingBottom: 10,
  },
  title: {
    marginTop: 18,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  message: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  button: {
    height: 50,
    marginTop: 20,
    borderRadius: 14,
    backgroundColor: colors.point,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.white,
  },
});
