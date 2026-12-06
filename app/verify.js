import { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import ModalBox from '../components/ModalBox';
import ResultModal from '../components/ResultModal';
import { loadData, saveData } from '../lib/storage';
import { askVerify } from '../lib/gemini';
import { todayString, todayCount, waterPlant } from '../lib/growth';
import { conditions } from '../data/conditions';
import { colors, fonts } from '../data/colors';

var cam;  // 카메라 (CameraView의 ref로 받는다)

export default function Verify() {
  const mydata = useLocalSearchParams();
  const [plant, setPlant] = useState(null);
  const [records, setRecords] = useState({});
  const [condition, setCondition] = useState('');
  const [facing, setFacing] = useState('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [judging, setJudging] = useState(false);   // AI 판정 기다리는 중
  const [result, setResult] = useState(null);      // { type: 'success' | 'fail', reason }

  async function load() {
    var plants = await loadData('plants', []);
    for (var i = 0; i < plants.length; i++) {
      if (plants[i].id == mydata.id) {
        setPlant(plants[i]);
      }
    }
    setRecords(await loadData('records', {}));

    // 오늘의 조건: 하루에 1개만 뽑아서 저장해 둔다.
    var today = todayString();
    var saved = await loadData('condition', null);
    if (saved == null || saved.date != today) {
      var text = conditions[Math.floor(Math.random() * conditions.length)];
      saved = { date: today, text: text };
      await saveData('condition', saved);
    }
    setCondition(saved.text);
  }

  useEffect(function () {
    load();
  }, []);

  // 사진 찍기 (Gemini에 보내려고 base64로, 용량을 줄이려고 quality 0.3)
  async function takePict() {
    var picture = await cam.takePictureAsync({ base64: true, quality: 0.3 });
    setPhoto(picture);
    judge(picture.base64);
  }

  // Gemini에 사진을 보내 판정한다. verified가 true이고 confidence 0.7 이상이면 성공
  function judge(base64) {
    var finished = false;
    setJudging(true);

    // 10초가 지나도 답이 없으면 재시도 버튼을 보여준다.
    setTimeout(function () {
      if (!finished) {
        finished = true;
        setJudging(false);
        setResult({ type: 'network' });
      }
    }, 10000);

    askVerify(base64, plant, condition)
      .then(function (answer) {
        if (finished) {
          return;
        }
        finished = true;
        setJudging(false);
        if (answer.verified && answer.confidence >= 0.7) {
          success(answer.reason);
        } else {
          setResult({ type: 'fail', reason: answer.reason });
        }
      })
      .catch(function (error) {
        if (finished) {
          return;
        }
        finished = true;
        setJudging(false);
        console.log('판정 실패', error);
        if (error.message == 'limit') {
          // 요청 한도 초과: 직접 체크 허용
          setResult({ type: 'limit' });
        } else if (error.message == 'gemini') {
          // Gemini가 에러를 보냄: 이유를 같이 보여준다.
          setResult({ type: 'fail', reason: '판정을 받지 못했어요. (' + error.detail + ')' });
        } else if (error.name == 'SyntaxError') {
          // 답을 못 읽음: 판정 실패로 처리
          setResult({ type: 'fail', reason: '판정 결과를 읽지 못했어요. 다시 찍어주세요.' });
        } else {
          // 네트워크 오류
          setResult({ type: 'network' });
        }
      });
  }

  // AI 판정이 어려울 때 직접 체크 (습관당 하루 1회까지)
  async function manualCheck() {
    var today = todayString();
    var savedRecords = await loadData('records', {});
    if (savedRecords[today] == undefined) {
      savedRecords[today] = {};
    }
    savedRecords[today]['manual-' + plant.id] = true;
    await saveData('records', savedRecords);
    success('AI 판정이 어려워 직접 체크로 인증했어요');
  }

  // 인증 성공: 오늘 인증 횟수 +1, 수분과 성장 포인트를 올려서 저장한다.
  async function success(reason) {
    var today = todayString();
    var savedRecords = await loadData('records', {});
    if (savedRecords[today] == undefined) {
      savedRecords[today] = {};
    }
    var count = (savedRecords[today][plant.id] || 0) + 1;
    savedRecords[today][plant.id] = count;
    await saveData('records', savedRecords);

    var plants = await loadData('plants', []);
    var event = null;
    var changed = null;
    for (var i = 0; i < plants.length; i++) {
      if (plants[i].id == plant.id) {
        event = waterPlant(plants[i], count);
        changed = plants[i];
      }
    }

    // 기간을 끝까지 지켰으면 정원에서 빼고 도감에 넣는다. (자리가 하나 빈다)
    if (event != null && event.type == 'collect') {
      var collection = await loadData('collection', []);
      collection.push({
        id: changed.id,
        name: changed.name,
        days: changed.days,
        perDay: changed.perDay,
        flowerType: changed.flowerType,
        plantedAt: changed.plantedAt,
        collectedAt: today,
        wiltCount: changed.wiltCount,
      });
      await saveData('collection', collection);
      var remain = [];
      for (var j = 0; j < plants.length; j++) {
        if (plants[j].id != changed.id) {
          remain.push(plants[j]);
        }
      }
      plants = remain;
    }

    await saveData('plants', plants);
    setPlant(changed);

    setRecords(savedRecords);
    setResult({ type: 'success', reason: reason, count: count, event: event });
  }

  // 정원으로 돌아간다. 단계가 바뀌었으면 성장 축하 모달을 띄우도록 params로 넘긴다.
  function goGarden() {
    if (result.event == null) {
      router.navigate('/');
      return;
    }
    var event = {
      type: result.event.type,
      stage: result.event.stage,
      plant: plant,
      time: Date.now(),   // 매번 다른 값이 되도록
    };
    router.navigate({ pathname: '/', params: { event: JSON.stringify(event) } });
  }

  // 다시 찍기: 결과를 지우고 카메라로 돌아간다.
  function retake() {
    setResult(null);
    setPhoto(null);
  }

  if (plant == null || !permission) {
    return <View style={styles.container} />;
  }

  var left = plant.perDay - todayCount(records, plant.id);
  var todayRecord = records[todayString()] || {};
  var manualUsed = todayRecord['manual-' + plant.id] == true;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={function () { router.back(); }}>
          <Ionicons name="chevron-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>{plant.name} 인증</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.guide}>
        <Text style={styles.guideLabel}>photo guide</Text>
        <Text style={styles.guideText}>{plant.photoGuide}</Text>
        <View style={styles.chips}>
          {plant.checkItems.map(function (item) {
            return (
              <View key={item} style={styles.chip}>
                <Text style={styles.chipText}>{item}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.condition}>
        <View style={styles.conditionBadge}>
          <Text style={styles.conditionBadgeText}>오늘의 조건</Text>
        </View>
        <Text style={styles.conditionText}>{condition}</Text>
      </View>

      {permission.granted ? (
        <View style={styles.camera}>
          {photo == null ? (
            <CameraView style={{ flex: 1, width: '100%' }} facing={facing} ref={function (r) { cam = r; }} />
          ) : (
            <Image source={{ uri: photo.uri }} style={{ flex: 1, width: '100%' }} />
          )}
        </View>
      ) : (
        <View style={styles.camera}>
          <Text style={styles.cameraText}>카메라 권한이 필요해요</Text>
          <Text style={styles.cameraSub}>갤러리 업로드는 지원하지 않아요</Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
            <Text style={{ color: colors.white, fontFamily: fonts.regular }}>권한 허용하기</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.bottom}>
        <Text style={styles.left}>남은 인증{'\n'}{left}회</Text>
        <TouchableOpacity style={styles.shutter} onPress={takePict} disabled={!permission.granted || photo != null}>
          <View style={styles.shutterInner} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.flip}
          onPress={function () { setFacing(facing == 'back' ? 'front' : 'back'); }}
        >
          <Ionicons name="camera-reverse-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {judging ? (
        <ModalBox>
          <Text style={styles.judging}>AI가 사진을 보고 있어요...</Text>
        </ModalBox>
      ) : null}

      {result != null && result.type == 'success' ? (
        <ResultModal
          success={true}
          title="인증 성공!"
          sub={plant.name + ' · 오늘 ' + result.count + '/' + plant.perDay + (result.count >= plant.perDay ? ' 완료' : '')}
          reason={result.reason}
          buttonText="정원으로"
          onPress={goGarden}
        />
      ) : null}

      {result != null && result.type == 'limit' ? (
        manualUsed ? (
          <ResultModal
            success={false}
            title="AI 판정이 잠시 어려워요"
            sub="직접 체크는 오늘 이미 사용했어요. 잠시 후 다시 시도해주세요."
            buttonText="정원으로"
            onPress={function () { router.navigate('/'); }}
          />
        ) : (
          <ResultModal
            success={false}
            title="AI 판정이 잠시 어려워요"
            sub="오늘은 직접 체크로 인증할 수 있어요 (습관당 하루 1회)"
            buttonText="직접 체크하기"
            onPress={manualCheck}
          />
        )
      ) : null}

      {result != null && result.type == 'network' ? (
        <ResultModal
          success={false}
          title="연결이 원활하지 않아요"
          sub="인터넷 연결을 확인하고 다시 시도해주세요"
          buttonText="다시 시도"
          onPress={function () {
            setResult(null);
            judge(photo.base64);
          }}
        />
      ) : null}

      {result != null && result.type == 'fail' ? (
        <ResultModal
          success={false}
          title="다시 찍어볼까요?"
          sub={plant.name}
          reason={result.reason}
          buttonText="다시 찍기"
          onPress={retake}
        />
      ) : null}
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
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: fonts.bold,
    color: colors.text,
  },
  guide: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  guideLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  guideText: {
    marginTop: 4,
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 6,
    marginTop: 4,
    borderRadius: 12,
    backgroundColor: colors.pointSoft,
  },
  chipText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  condition: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.cardSoft,
  },
  conditionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 10,
    borderRadius: 6,
    backgroundColor: colors.point,
  },
  conditionBadgeText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.white,
  },
  conditionText: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  camera: {
    flex: 1,
    marginTop: 14,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.cardSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  cameraSub: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  judging: {
    paddingVertical: 20,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  permissionButton: {
    marginTop: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.point,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
  },
  left: {
    width: 60,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.subText,
  },
  shutter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: colors.point,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.point,
  },
  flip: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
