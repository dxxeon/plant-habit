import { useState, useCallback, useEffect } from 'react';
import { Text, View, ScrollView, Dimensions, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import PlantCard from '../../components/PlantCard';
import WaterPickModal from '../../components/WaterPickModal';
import GrowthModal from '../../components/GrowthModal';
import { loadData, saveData } from '../../lib/storage';
import { todayString, todayCount, passDays } from '../../lib/growth';
import { makeDemo, DATA_VERSION } from '../../data/demo';
import { colors, fonts } from '../../data/colors';

var screenWidth = Dimensions.get('window').width;

export default function Garden() {
  const [plants, setPlants] = useState([]);
  const [records, setRecords] = useState({});
  const [page, setPage] = useState(0);
  const [showPick, setShowPick] = useState(false);
  const [growth, setGrowth] = useState(null);
  const mydata = useLocalSearchParams();

  // 인증 화면에서 성장 소식(event)을 받으면 성장 축하 모달을 띄운다.
  useEffect(function () {
    if (mydata.event) {
      setGrowth(JSON.parse(mydata.event));
    }
  }, [mydata.event]);

  async function load() {
    // 처음 실행했거나 data/demo.js의 DATA_VERSION이 바뀌었으면 시연 데이터로 다시 채운다.
    var version = await loadData('dataVersion', 0);
    if (version != DATA_VERSION) {
      var demo = makeDemo();
      await saveData('plants', demo.plants);
      await saveData('records', demo.records);
      await saveData('collection', demo.collection);
      await saveData('lastVisit', demo.lastVisit);
      await saveData('dataVersion', DATA_VERSION);
    }
    var saved = await loadData('plants', []);
    var savedRecords = await loadData('records', {});

    // 마지막 접속일 이후 지난 날만큼 수분을 줄인다.
    var today = todayString();
    var lastVisit = await loadData('lastVisit', today);
    if (lastVisit != today) {
      saved = passDays(saved, savedRecords, lastVisit, today);
      await saveData('plants', saved);
      await saveData('lastVisit', today);
    }

    setPlants(saved);
    setRecords(savedRecords);
  }

  // 이 탭이 화면에 보일 때마다 다시 불러온다. (습관 등록, 인증 후 돌아왔을 때)
  useFocusEffect(useCallback(function () {
    load();
  }, []));

  // 카드를 넘기면 몇 번째 카드인지 기억한다. (아래 점 표시용)
  function onScrollEnd(event) {
    setPage(Math.round(event.nativeEvent.contentOffset.x / screenWidth));
  }

  var growthModal = null;
  if (growth != null) {
    growthModal = <GrowthModal event={growth} onClose={function () { setGrowth(null); }} />;
  }

  if (plants.length == 0) {
    return (
      <View style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.empty}>아직 심은 식물이 없어요</Text>
          <Text style={styles.emptySub}>습관 등록 탭에서 씨앗을 심어보세요</Text>
        </View>
        {growthModal}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScrollEnd}>
        {plants.map(function (plant) {
          return <PlantCard key={plant.id} plant={plant} count={todayCount(records, plant.id)} width={screenWidth} />;
        })}
      </ScrollView>

      <View style={styles.dots}>
        {plants.map(function (plant, index) {
          return <View key={plant.id} style={index == page ? styles.dotOn : styles.dot} />;
        })}
      </View>

      <TouchableOpacity style={styles.waterButton} onPress={function () { setShowPick(true); }}>
        <Ionicons name="water" size={28} color={colors.white} />
      </TouchableOpacity>

      {showPick ? (
        <WaterPickModal
          plants={plants}
          records={records}
          onClose={function () { setShowPick(false); }}
          onPick={function (plant) {
            setShowPick(false);
            router.push({ pathname: '/verify', params: { id: plant.id } });
          }}
        />
      ) : null}

      {growthModal}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: colors.background,
  },
  empty: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  emptySub: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  waterButton: {
    position: 'absolute',
    right: 20,
    bottom: 40,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.point,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
    backgroundColor: colors.line,
  },
  dotOn: {
    width: 18,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
    backgroundColor: colors.point,
  },
});
