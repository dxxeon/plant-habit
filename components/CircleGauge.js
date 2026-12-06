import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../data/colors';

// 아래에서부터 차오르는 원형 게이지
// props: percent(0~100), value(가운데 글자), label(아래 글자), color(차오르는 색)
export default function CircleGauge(props) {
  var percent = Math.max(0, Math.min(100, props.percent));

  return (
    <View style={styles.box}>
      <View style={styles.circle}>
        <View style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: percent + '%',
          backgroundColor: props.color,
        }} />
        <Text style={styles.value}>{props.value}</Text>
      </View>
      <Text style={styles.label}>{props.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    width: 96,
  },
  circle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: 'hidden',
    backgroundColor: colors.cardSoft,
    borderWidth: 2,
    borderColor: colors.line,
    justifyContent: 'center',
    alignItems: 'center',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  label: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
});
