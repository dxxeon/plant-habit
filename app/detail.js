import { Text, View, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DayBadge from '../components/DayBadge';
import { flowers } from '../data/flowers';
import { dotDate } from '../lib/growth';
import { colors, fonts } from '../data/colors';

// 도감 상세: 도감 탭에서 params로 넘겨받은 꽃 정보를 보여준다.
export default function Detail() {
  const mydata = useLocalSearchParams();
  var item = JSON.parse(mydata.token);
  var flower = flowers[item.flowerType];

  // 아래 표에 보여줄 줄
  var rows = [
    { label: '하루 인증 횟수', value: item.perDay + '회' },
    { label: '심은 날', value: dotDate(item.plantedAt) },
    { label: '도감 등록일', value: dotDate(item.collectedAt) },
    { label: '시든 횟수', value: item.wiltCount + '회' },
  ];

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={function () { router.back(); }}>
        <Ionicons name="chevron-back" size={28} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.imageBox}>
        <Image source={flower.image} style={styles.image} />
      </View>
      <View style={{ marginTop: -20 }}>
        <DayBadge days={item.days} large={true} />
      </View>

      <Text style={styles.flowerName}>{flower.name}</Text>
      <Text style={styles.habitName}>{item.name}</Text>

      <View style={styles.table}>
        {rows.map(function (row, index) {
          return (
            <View key={row.label} style={[styles.row, index == rows.length - 1 ? { borderBottomWidth: 0 } : null]}>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text style={styles.rowValue}>{row.value}</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: colors.background,
  },
  imageBox: {
    height: 300,
    marginTop: 12,
    borderRadius: 24,
    backgroundColor: colors.cardSoft,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 26,
  },
  image: {
    width: 145,
    height: 254,
  },
  flowerName: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  habitName: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  table: {
    marginTop: 20,
    marginBottom: 80,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowLabel: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  rowValue: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.text,
  },
});
