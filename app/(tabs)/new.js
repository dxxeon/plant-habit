import { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, fonts } from '../../data/colors';

export default function NewHabit() {
  const [name, setName] = useState('');
  const [days, setDays] = useState('');
  const [perDay, setPerDay] = useState(1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>새 습관 심기</Text>
      </View>

      <Text style={styles.label}>습관 이름</Text>
      <TextInput
        style={styles.input}
        placeholder="예: 물 2L 마시기"
        placeholderTextColor={colors.subText}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>습관 기간</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="예: 30"
          placeholderTextColor={colors.subText}
          keyboardType="number-pad"
          value={days}
          onChangeText={setDays}
        />
        <Text style={styles.unit}>일</Text>
      </View>
      <Text style={styles.hint}>이 습관을 유지하고 싶은 기간을 입력해주세요 (7~60일)</Text>

      <Text style={styles.label}>하루 인증 횟수</Text>
      <View style={styles.segment}>
        {[1, 2, 3].map(function (n) {
          var selected = perDay == n;
          return (
            <TouchableOpacity
              key={n}
              style={[styles.segmentItem, selected ? { backgroundColor: colors.point } : null]}
              onPress={function () { setPerDay(n); }}
            >
              <Text style={{ fontFamily: fonts.regular, color: selected ? colors.white : colors.text }}>{n}회</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={{ flex: 1 }} />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>씨앗 심기</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  label: {
    marginTop: 20,
    marginBottom: 8,
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  unit: {
    marginLeft: 10,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  hint: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  segment: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  segmentItem: {
    flex: 1,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.point,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.white,
  },
});
