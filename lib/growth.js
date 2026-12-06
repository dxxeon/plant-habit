// 날짜
export function todayString() {
  var d = new Date();
  var month = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + month + '-' + day;
}

export function daysAgo(n) {
  var d = new Date();
  d.setDate(d.getDate() - n);
  var month = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + month + '-' + day;
}

export function dotDate(dateString) {
  return dateString.split('-').join('.');
}

export function daysBetween(from, to) {
  var diff = new Date(to).getTime() - new Date(from).getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

// 성장 단계
export function bloomPoint(days) {
  if (days < 14) {
    return days - 2;
  }
  return days - 3;
}

export function stagePoints(days) {
  var bloom = bloomPoint(days);
  return [0, Math.round(bloom * 0.25), Math.round(bloom * 0.5), Math.round(bloom * 0.75), bloom];
}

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

export function nextStageLeft(plant) {
  var stage = getStage(plant);
  if (stage == 4) {
    return 0;
  }
  return stagePoints(plant.days)[stage + 1] - plant.points;
}

export function collectLeft(plant) {
  return plant.days - plant.points;
}

// 인증 횟수, 수분 상태
export function todayCount(records, plantId) {
  var today = records[todayString()];
  if (today == undefined || today[plantId] == undefined) {
    return 0;
  }
  return today[plantId];
}

export function isThirsty(plant) {
  return !plant.wilted && plant.water < 30;
}

// 방치 시 수분 감소
export function passDays(plants, records, lastVisit, today) {
  var passed = daysBetween(lastVisit, today);
  if (passed <= 0) {
    return plants;
  }
  for (var i = 0; i < plants.length; i++) {
    var plant = plants[i];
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

// 인증 성공 시 물 주기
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
