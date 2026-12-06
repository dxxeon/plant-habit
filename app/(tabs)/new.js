import { useState, useCallback } from 'react';
import { Text, View, TextInput, TouchableOpacity, TouchableWithoutFeedback, Keyboard, StyleSheet, Alert } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { loadData, saveData } from '../../lib/storage';
import { todayString } from '../../lib/growth';
import { flowerTypes } from '../../data/flowers';
import { askGuide } from '../../lib/gemini';
import { colors, fonts } from '../../data/colors';

var MAX_PLANTS = 3;

export default function NewHabit() {
  const [name, setName] = useState('');
  const [days, setDays] = useState('');
  const [perDay, setPerDay] = useState(1);
  const [plantCount, setPlantCount] = useState(0);
  const [loading, setLoading] = useState(false);

  async function load() {
    var plants = await loadData('plants', []);
    setPlantCount(plants.length);
  }

  // 탭이 보일 때마다 지금 키우는 식물 수를 다시 센다.
  useFocusEffect(useCallback(function () {
    load();
  }, []));

  var isFull = plantCount >= MAX_PLANTS;

  function plant() {
    var dayNumber = parseInt(days);
    if (name.trim() == '') {
      Alert.alert('습관 이름을 입력해주세요');
      return;
    }
    if (isNaN(dayNumber) || dayNumber < 7 || dayNumber > 60) {
      Alert.alert('기간은 7일부터 60일까지 입력할 수 있어요');
      return;
    }

    // Gemini로 포토 가이드와 인증 기준을 만든다. 실패하면 기본 가이드를 쓴다.
    setLoading(true);
    askGuide(name.trim())
      .then(function (guide) {
        savePlant(dayNumber, guide.photoGuide, guide.checkItems);
      })
      .catch(function (error) {
        console.log('가이드 생성 실패', error);
        Alert.alert('AI 가이드를 만들지 못해 기본 가이드로 심었어요', error.detail || String(error));
        savePlant(dayNumber, '습관을 하는 모습을 찍어주세요', [name.trim()]);
      });
  }

  async function savePlant(dayNumber, photoGuide, checkItems) {
    // 꽃 3종 중 하나를 무작위로 배정한다. (꽃이 필 때까지 비밀)
    var flowerType = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];

    var newPlant = {
      id: String(Date.now()),
      name: name.trim(),
      days: dayNumber,
      perDay: perDay,
      flowerType: flowerType,
      water: 60,
      points: 0,
      wilted: false,
      recoverCount: 0,
      wiltCount: 0,
      plantedAt: todayString(),
      photoGuide: photoGuide,
      checkItems: checkItems,
    };

    var plants = await loadData('plants', []);
    plants.push(newPlant);
    await saveData('plants', plants);

    // 입력칸을 비우고 정원으로 이동
    setName('');
    setDays('');
    setPerDay(1);
    setLoading(false);
    router.navigate('/');
  }

  return (
    // 숫자 키패드에는 닫기 버튼이 없어서, 화면 빈 곳을 누르면 키보드를 닫는다.
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>새 습관 심기</Text>
        <Text style={styles.hint}>남은 자리 {MAX_PLANTS - plantCount}개</Text>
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

      {isFull ? <Text style={styles.full}>식물은 3개까지 키울 수 있어요</Text> : null}
      <TouchableOpacity
        style={[styles.button, isFull || loading ? { backgroundColor: colors.disabled } : null]}
        disabled={isFull || loading}
        onPress={plant}
      >
        <Text style={styles.buttonText}>{loading ? '씨앗 심는 중...' : '씨앗 심기'}</Text>
      </TouchableOpacity>
    </View>
    </TouchableWithoutFeedback>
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
  full: {
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.warning,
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
