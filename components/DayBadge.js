import { View, Text } from 'react-native';
import { colors, fonts } from '../data/colors';

// 기간 배지 "30 DAYS"
// props: days, large(true면 도감 상세용 큰 배지)
export default function DayBadge(props) {
  if (props.large) {
    return (
      <View style={{
        alignSelf: 'center',
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: colors.background,
        backgroundColor: colors.point,
      }}>
        <Text style={{ fontSize: 14, fontWeight: 'bold', fontFamily: fonts.bold, color: colors.white }}>
          {props.days} DAYS
        </Text>
      </View>
    );
  }

  return (
    <Text style={{ fontSize: 10, fontFamily: fonts.regular, color: colors.subText }}>
      {props.days} DAYS
    </Text>
  );
}
