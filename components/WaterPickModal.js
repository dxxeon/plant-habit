import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ModalBox from './ModalBox';
import PlantImage from './PlantImage';
import { todayCount, isThirsty } from '../lib/growth';
import { colors, fonts } from '../data/colors';

// 물 줄 식물 고르기 모달
// props: plants, records, onPick(plant), onClose
export default function WaterPickModal(props) {
  return (
    <ModalBox bottom={true} onClose={props.onClose}>
      <Text style={styles.title}>어떤 식물에 물을 줄까요?</Text>
      <Text style={styles.sub}>고르면 바로 사진 인증으로 넘어가요</Text>

      {props.plants.map(function (plant) {
        var count = todayCount(props.records, plant.id);
        var done = count >= plant.perDay;

        var text = '오늘 ' + count + '/' + plant.perDay;
        if (done) {
          text = '오늘 인증 완료';
        } else if (plant.wilted) {
          text = text + ' · 시들었어요';
        } else if (isThirsty(plant)) {
          text = text + ' · 목말라요';
        }

        return (
          <TouchableOpacity
            key={plant.id}
            style={[styles.item, done ? { opacity: 0.45 } : null]}
            disabled={done}
            onPress={function () { props.onPick(plant); }}
          >
            <View style={styles.thumb}>
              <PlantImage plant={plant} size={48} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{plant.name}</Text>
              <Text style={styles.state}>{text}</Text>
            </View>
            {done ? null : <Ionicons name="chevron-forward" size={20} color={colors.subText} />}
          </TouchableOpacity>
        );
      })}
    </ModalBox>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  sub: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  thumb: {
    width: 52,
    height: 52,
    marginRight: 12,
    borderRadius: 10,
    backgroundColor: colors.cardSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  state: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
});
