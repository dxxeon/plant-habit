import { useState, useCallback } from 'react';
import { Text, View, ScrollView, StyleSheet } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import CollectionCard from '../../components/CollectionCard';
import { loadData } from '../../lib/storage';
import { colors, fonts } from '../../data/colors';

export default function Collection() {
  const [collection, setCollection] = useState([]);

  async function load() {
    var saved = await loadData('collection', []);
    setCollection(saved);
  }

  useFocusEffect(useCallback(function () {
    load();
  }, []));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>식물 도감</Text>
        {collection.length > 0 ? <Text style={styles.count}>{collection.length}개 수집</Text> : null}
      </View>

      {collection.length == 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.empty}>아직 수집한 식물이 없어요</Text>
        </View>
      ) : null}

      <ScrollView contentContainerStyle={styles.grid}>
        {collection.map(function (item) {
          return (
            <CollectionCard
              key={item.id}
              item={item}
              onPress={function () {
                router.push({ pathname: '/detail', params: { token: JSON.stringify(item) } });
              }}
            />
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    paddingBottom: 0,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  count: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
