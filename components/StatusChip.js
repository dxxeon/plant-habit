import { View, Text } from 'react-native';
import { colors, fonts } from '../data/colors';

// 상태 칩: "오늘 인증 1/2", "목말라요" 등
// props: text, warning(true면 주황색)
export default function StatusChip(props) {
  return (
    <View style={{
      alignSelf: 'flex-start',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      backgroundColor: props.warning ? colors.warning : colors.card,
    }}>
      <Text style={{
        fontSize: 12,
        fontFamily: fonts.regular,
        color: props.warning ? colors.white : colors.text,
      }}>
        {props.text}
      </Text>
    </View>
  );
}
