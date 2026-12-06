import { useState, useEffect } from 'react';
import { Text, View } from 'react-native';
import { loadData, saveData } from '../../lib/storage';
import { makeDemo } from '../../data/demo';
import { colors } from '../../data/colors';

export default function Garden() {
  const [plants, setPlants] = useState([]);

  async function load() {
    var saved = await loadData('plants', null);
    // 저장된 데이터가 없으면 (처음 실행) 시연 데이터를 채운다.
    if (saved == null) {
      var demo = makeDemo();
      await saveData('plants', demo.plants);
      await saveData('records', demo.records);
      await saveData('collection', demo.collection);
      await saveData('lastVisit', demo.lastVisit);
      saved = demo.plants;
    }
    setPlants(saved);
  }

  useEffect(function () {
    load();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 60, backgroundColor: colors.background }}>
      {plants.map(function (plant) {
        return <Text key={plant.id}>{plant.name} : {plant.points}포인트</Text>;
      })}
    </View>
  );
}
