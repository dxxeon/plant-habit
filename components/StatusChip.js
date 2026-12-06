import { View, Text } from 'react-native';
import { colors, fonts } from '../data/colors';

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
