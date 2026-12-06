// 날짜 계산과 식물 성장 규칙 (docs/spec.md F-01, F-05)

// 오늘 날짜를 '2026-12-06' 모양의 문자열로 만든다.
export function todayString() {
  var d = new Date();
  var month = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + month + '-' + day;
}

// 오늘에서 n일 전 날짜 문자열
export function daysAgo(n) {
  var d = new Date();
  d.setDate(d.getDate() - n);
  var month = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + month + '-' + day;
}

// '2026-12-06' -> '2026.12.06'
export function dotDate(dateString) {
  return dateString.split('-').join('.');
}

// 두 날짜 문자열 사이가 며칠인지
export function daysBetween(from, to) {
  var diff = new Date(to).getTime() - new Date(from).getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

// 꽃이 피는 포인트: 기간 - 3 (14일 미만이면 기간 - 2)
export function bloomPoint(days) {
  if (days < 14) {
    return days - 2;
  }
  return days - 3;
}

// 단계별로 필요한 포인트 [씨앗, 새싹, 줄기, 꽃봉오리, 꽃]
export function stagePoints(days) {
  var bloom = bloomPoint(days);
  return [0, Math.round(bloom * 0.25), Math.round(bloom * 0.5), Math.round(bloom * 0.75), bloom];
}

// 지금 단계 번호 (0 씨앗, 1 새싹, 2 줄기, 3 꽃봉오리, 4 꽃)
export function getStage(plant) {
  var points = stagePoints(plant.days);
  var stage = 0;
  for (var i = 0; i < points.length; i++) {
    if (plant.points >= points[i]) {
      stage = i;
    }
  }
  return stage;
}

// 다음 단계까지 남은 포인트 (꽃 단계면 0)
export function nextStageLeft(plant) {
  var stage = getStage(plant);
  if (stage == 4) {
    return 0;
  }
  return stagePoints(plant.days)[stage + 1] - plant.points;
}

// 도감 수집까지 남은 포인트
export function collectLeft(plant) {
  return plant.days - plant.points;
}

// 오늘 이 식물을 몇 번 인증했는지
export function todayCount(records, plantId) {
  var today = records[todayString()];
  if (today == undefined || today[plantId] == undefined) {
    return 0;
  }
  return today[plantId];
}

// 목마름: 수분 30 미만
export function isThirsty(plant) {
  return !plant.wilted && plant.water < 30;
}

// 앱을 열었을 때: 지난 날짜만큼 수분을 줄인다. (하루에 -40)
export function passDays(plants, records, lastVisit, today) {
  var passed = daysBetween(lastVisit, today);
  if (passed <= 0) {
    return plants;
  }
  for (var i = 0; i < plants.length; i++) {
    var plant = plants[i];
    // 하루 목표를 못 채운 날이 끼면 회복 횟수는 처음부터
    var lastDay = records[lastVisit] || {};
    var lastCount = lastDay[plant.id] || 0;
    if (passed > 1 || lastCount < plant.perDay) {
      plant.recoverCount = 0;
    }
    if (!plant.wilted) {
      plant.water = plant.water - 40 * passed;
      if (plant.water <= 0) {
        plant.water = 0;
        plant.wilted = true;
        plant.wiltCount = plant.wiltCount + 1;
        plant.recoverCount = 0;
      }
    }
  }
  return plants;
}

// 인증에 성공했을 때 식물을 바꾼다. count는 이번 인증까지 합친 오늘 인증 횟수.
// 단계가 바뀌면 { type: 'stage' | 'bloom' | 'collect' | 'recover' }를 돌려준다.
export function waterPlant(plant, count) {
  if (plant.wilted) {
    plant.recoverCount = plant.recoverCount + 1;
    if (plant.recoverCount >= 3) {
      plant.wilted = false;
      plant.water = 50;
      plant.recoverCount = 0;
      return { type: 'recover' };
    }
    return null;
  }

  var before = getStage(plant);
  plant.water = Math.min(100, plant.water + Math.round(60 / plant.perDay));

  if (count == plant.perDay) {
    plant.points = plant.points + 1;
    if (plant.points >= plant.days) {
      return { type: 'collect' };
    }
    var after = getStage(plant);
    if (after > before) {
      if (after == 4) {
        return { type: 'bloom' };
      }
      return { type: 'stage', stage: after };
    }
  }
  return null;
}
