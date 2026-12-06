import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import DayBadge from './DayBadge';
import { flowers } from '../data/flowers';
import { colors, fonts } from '../data/colors';

// 도감 카드: 꽃 그림이 카드를 채우고, 아래에 꽃 이름·습관 이름·기간을 얹는다.
// props: item(수집한 꽃), onPress
export default function CollectionCard(props) {
  var flower = flowers[props.item.flowerType];

  return (
    <TouchableOpacity style={styles.card} onPress={props.onPress}>
      <Image source={flower.image} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.flowerName}>{flower.name}</Text>
          <DayBadge days={props.item.days} />
        </View>
        <Text style={styles.habitName} numberOfLines={1}>{props.item.name}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    height: 220,
    marginBottom: 14,
    borderRadius: 20,
    backgroundColor: colors.cardSoft,
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    width: 110,
    height: 193,
    marginTop: 6,
  },
  info: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 8,
    padding: 10,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flowerName: {
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  habitName: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
});
