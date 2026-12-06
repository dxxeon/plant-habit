import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ModalBox from './ModalBox';
import { colors, fonts } from '../data/colors';

// 인증 결과 모달
// props: success(true/false), title, sub, reason(AI 판정 근거), buttonText, onPress
export default function ResultModal(props) {
  return (
    <ModalBox bottom={true}>
      <View style={styles.titleRow}>
        <Ionicons
          name={props.success ? 'checkmark-circle' : 'refresh-circle'}
          size={28}
          color={props.success ? colors.green : colors.warning}
        />
        <Text style={styles.title}>{props.title}</Text>
      </View>
      <Text style={styles.sub}>{props.sub}</Text>

      {props.reason ? (
        <View style={styles.reasonBox}>
          <Text style={styles.reasonLabel}>AI 판정 근거</Text>
          <Text style={styles.reason}>{props.reason}</Text>
        </View>
      ) : null}

      <TouchableOpacity style={styles.button} onPress={props.onPress}>
        <Text style={styles.buttonText}>{props.buttonText}</Text>
      </TouchableOpacity>
    </ModalBox>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    marginLeft: 8,
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  sub: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  reasonBox: {
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.cardSoft,
  },
  reasonLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  reason: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  button: {
    height: 52,
    marginTop: 16,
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
