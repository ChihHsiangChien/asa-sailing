// Rigging Console MVP: line state, teaching loads, interlocks, reefing guide.
// Load values are relative teaching indices (0-100), not measured kilograms.

export const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

export const REEF_HALYARD = [100, 83, 66];

// Jib sheets: wind from starboard (TWA > 0) puts the sail out to port, so
// the PORT sheet is the working (leeward) sheet; wind from port swaps roles.
export function jibWorkingKey(s, derived) {
  const twa = derived?.twa ?? (((s.windFrom - s.heading + 540) % 360) - 180);
  return twa >= 0 ? 'jibSheetPort' : 'jibSheetStbd';
}
export const jibLazyKey = (s, derived) =>
  jibWorkingKey(s, derived) === 'jibSheetPort' ? 'jibSheetStbd' : 'jibSheetPort';
export const jibAngleFromSheet = (pull) => clamp(80 - (clamp(pull, 0, 100) / 100) * 75, 5, 80);
export const jibSheetFromAngle = (deg) => clamp(((80 - deg) / 75) * 100, 0, 100);

export const RIG_LINES = {
  mainHalyard: { en: 'Main Halyard', zh: '主帆升帆索', pullEn: 'Pull · Hoist', easeEn: 'Ease · Lower', pullZh: '拉緊 · 升帆', easeZh: '放鬆 · 降帆', noteEn: 'Sail height', noteZh: '主帆高度' },
  mainsheet: { en: 'Mainsheet', zh: '主帆繚繩', pullEn: 'Pull · Sheet in', easeEn: 'Ease · Let out', pullZh: '拉緊 · 收帆', easeZh: '放鬆 · 放帆', noteEn: 'Boom angle', noteZh: '帆桁角度' },
  vang: { en: 'Boom Vang', zh: '斜拉器', pullEn: 'Pull · Tension', easeEn: 'Ease · Release', pullZh: '拉緊 · 下壓帆桁', easeZh: '放鬆 · 釋放', noteEn: 'Leech tension and twist', noteZh: '後緣張力與扭轉' },
  toppingLift: { en: 'Topping Lift', zh: '帆桁吊索', pullEn: 'Pull · Lift boom', easeEn: 'Ease · Lower boom', pullZh: '拉緊 · 吊起帆桁', easeZh: '放鬆 · 放下帆桁', noteEn: 'Boom support', noteZh: '支撐帆桁' },
  jibFurl: { en: 'Jib Furler', zh: '前帆捲帆索', pullEn: 'Pull · Furl', easeEn: 'Ease · Unfurl', pullZh: '拉緊 · 捲收前帆', easeZh: '放鬆 · 展開前帆', noteEn: 'Jib area', noteZh: '前帆面積' },
  jibSheetPort: { en: 'Port Jib Sheet', zh: '左舷前帆繚繩', pullEn: 'Pull · Sheet in', easeEn: 'Ease · Let out', pullZh: '拉緊 · 收帆', easeZh: '放鬆 · 放帆', noteEn: 'Port sheet', noteZh: '左舷繚繩' },
  jibSheetStbd: { en: 'Starboard Jib Sheet', zh: '右舷前帆繚繩', pullEn: 'Pull · Sheet in', easeEn: 'Ease · Let out', pullZh: '拉緊 · 收帆', easeZh: '放鬆 · 放帆', noteEn: 'Starboard sheet', noteZh: '右舷繚繩' },
  outhaul: { en: 'Outhaul', zh: '帆底拉索', pullEn: 'Pull · Flatten', easeEn: 'Ease · Deepen', pullZh: '拉緊 · 拉平帆底', easeZh: '放鬆 · 加深帆腹', noteEn: 'Lower draft', noteZh: '下部帆腹' },
  cunningham: { en: 'Cunningham', zh: '前緣下拉索', pullEn: 'Pull · Tension luff', easeEn: 'Ease · Release luff', pullZh: '拉緊 · 拉緊前緣', easeZh: '放鬆 · 釋放前緣', noteEn: 'Draft position', noteZh: '帆腹位置' },
  traveler: { en: 'Traveler', zh: '主帆滑軌', pullEn: 'Pull · To windward', easeEn: 'Ease · To leeward', pullZh: '拉緊 · 移向迎風側', easeZh: '放鬆 · 移向背風側', noteEn: 'Boom position', noteZh: '帆桁位置' },
  reefClew1: { en: 'Reef 1 Clew Line', zh: '第一段縮帆後角索', pullEn: 'Pull · Tension', easeEn: 'Ease · Release', pullZh: '拉緊 · 固定後角', easeZh: '放鬆 · 釋放後角', noteEn: 'First reef clew', noteZh: '第一段縮帆後角' },
  reefClew2: { en: 'Reef 2 Clew Line', zh: '第二段縮帆後角索', pullEn: 'Pull · Tension', easeEn: 'Ease · Release', pullZh: '拉緊 · 固定後角', easeZh: '放鬆 · 釋放後角', noteEn: 'Second reef clew', noteZh: '第二段縮帆後角' },
};

export function getLineValue(s, key) {
  switch (key) {
    case 'mainsheet': return clamp(100 - (s.main / 85) * 100, 0, 100);
    case 'jibsheet': return clamp(s[jibWorkingKey(s)] ?? jibSheetFromAngle(s.jib), 0, 100);
    case 'jibSheetPort': return clamp(s.jibSheetPort ?? 65, 0, 100);
    case 'jibSheetStbd': return clamp(s.jibSheetStbd ?? 10, 0, 100);
    case 'traveler': return clamp(50 + s.traveller * 5, 0, 100);
    default: return clamp(s[key] ?? 0, 0, 100);
  }
}

export function setLineValue(s, key, value) {
  const v = clamp(value, 0, 100);
  switch (key) {
    case 'mainsheet': s.main = clamp(85 * (1 - v / 100), 0, 85); break;
    case 'jibsheet':
    case 'jibSheetPort':
    case 'jibSheetStbd': {
      const sheetKey = key === 'jibsheet' ? jibWorkingKey(s) : key;
      s[sheetKey] = v;
      // Only the working (leeward) sheet sets the jib angle. Tensioning the
      // lazy sheet does not trim the sail; it just fights the working sheet.
      if (sheetKey === jibWorkingKey(s)) s.jib = jibAngleFromSheet(v);
      break;
    }
    case 'traveler': s.traveller = clamp((v - 50) / 5, -10, 10); break;
    default: s[key] = v;
  }
  return getLineValue(s, key);
}

export function evaluateRigging(s, derived) {
  const absTwa = Math.abs(derived?.twa ?? 90);
  const awa = derived?.awa?.speed ?? s.windSpeed;
  const wind = s.windSpeed;
  const sheetPull = getLineValue(s, 'mainsheet');
  const workKey = jibWorkingKey(s, derived);
  const lazyKey = jibLazyKey(s, derived);
  const jibPull = getLineValue(s, workKey);
  const lazyPull = getLineValue(s, lazyKey);
  const vang = s.vang ?? 50;
  const halyard = s.mainHalyard ?? 100;
  const furl = s.jibFurl ?? 100;
  const powered = clamp(Math.sin(Math.min(absTwa, 165) * Math.PI / 180), 0, 1);
  const offWind = clamp((absTwa - 45) / 75, 0, 1);
  const windLoad = clamp((awa / 24) ** 2, 0, 1.6);
  const leechTension = clamp(sheetPull * 0.55 + vang * 0.55 - 18, 0, 100);
  const sailUp = halyard / 100;
  const jibUp = furl / 100;

  // Hoisting against a powered, sheeted-in sail: leech tension + off-wind
  // pressure cap how high the head can go until sheet/vang are eased.
  const hoistPenalty = clamp(
    (leechTension - 45) * 0.9 + offWind * powered * clamp(wind / 18, 0, 1.2) * 34,
    0, 72
  );
  const maxHoist = clamp(100 - hoistPenalty, 28, 100);
  // Lowering under load sticks for the same reason.
  const dropPenalty = clamp((leechTension - 55) * 0.8 + offWind * powered * clamp(wind / 20, 0, 1) * 26, 0, 55);
  const minDrop = clamp(dropPenalty, 0, 68);
  // Furling a loaded jib jams; depower first.
  const jibLoadBase = windLoad * (0.35 + 0.65 * powered) * jibUp;
  const minFurl = clamp((jibPull - 62) * 1.1 + clamp(wind - 16, 0, 14) * 2.2 * powered, 0, 62);

  const loads = {
    mainHalyard: clamp(10 + sailUp * 24 + leechTension * 0.3 + windLoad * 20 * powered * sailUp + (halyard > maxHoist && halyard < 99 ? 26 : 0), 0, 100),
    mainsheet: clamp(8 + windLoad * 58 * powered * sailUp + sheetPull * 0.22, 0, 100),
    vang: clamp(6 + vang * 0.34 + windLoad * 46 * clamp(s.main / 70, 0, 1.2) * sailUp, 0, 100),
    toppingLift: clamp(4 + (s.toppingLift ?? 20) * 0.3 + (1 - sailUp) * 38, 0, 100),
    jibFurl: clamp(10 + jibLoadBase * 72 + jibPull * 0.18, 0, 100),
    jibSheetPort: clamp(6 + windLoad * 52 * powered * jibUp * (workKey === 'jibSheetPort' ? 1 : 0.25) + getLineValue(s, 'jibSheetPort') * 0.2, 0, 100),
    jibSheetStbd: clamp(6 + windLoad * 52 * powered * jibUp * (workKey === 'jibSheetStbd' ? 1 : 0.25) + getLineValue(s, 'jibSheetStbd') * 0.2, 0, 100),
    outhaul: clamp(10 + (s.outhaul ?? 50) * 0.42 + windLoad * 30 * sailUp, 0, 100),
    cunningham: clamp(8 + (s.cunningham ?? 40) * 0.44 + windLoad * 24 * sailUp, 0, 100),
    traveler: clamp(10 + windLoad * 48 * powered * sailUp, 0, 100),
    reefClew1: clamp(4 + (s.reefClew1 ?? 0) * 0.55 + ((s.reefTarget ?? s.reef) >= 1 || s.reef >= 1 ? windLoad * 26 * sailUp : 0), 0, 100),
    reefClew2: clamp(4 + (s.reefClew2 ?? 0) * 0.55 + ((s.reefTarget ?? s.reef) >= 2 || s.reef >= 2 ? windLoad * 26 * sailUp : 0), 0, 100),
  };

  const warnings = [];
  if (halyard > maxHoist + 2 && halyard < 99) {
    warnings.push({ level: 'danger', code: 'hoist-blocked', en: 'Halyard is loaded — ease mainsheet & vang, head to wind, then hoist.', zh: '升帆索負荷過高：先放鬆主帆繚繩與斜拉器、船頭頂風，再升帆。' });
  } else if (absTwa > 60 && halyard < 92 && wind >= 8) {
    warnings.push({ level: 'warn', code: 'hoist-offwind', en: 'Off the wind the sail is powered. Head up before hoisting or lowering.', zh: '未頂風時帆面受力，升降帆前先迎風卸載。' });
  }
  if (vang >= 88 && absTwa > 120 && wind >= 16) {
    warnings.push({ level: 'danger', code: 'vang-locked', en: 'Vang locked hard downwind — boom-end immersion / gooseneck overload risk. Ease before bearing away further.', zh: '強風順風斜拉器死鎖：橫桿末端入水與鵝頸負荷風險，先適度放鬆。' });
  } else if (vang <= 18 && absTwa > 110 && sailUp > 0.5) {
    warnings.push({ level: 'warn', code: 'vang-loose', en: 'Vang too loose downwind — boom lifts, twist opens, accidental jibe risk rises.', zh: '順風斜拉器太鬆：橫桿上揚、扭轉過大，意外換舷風險上升。' });
  }
  if ((s.reefTarget ?? s.reef) > s.reef && (s[`reefClew${s.reefTarget ?? s.reef}`] ?? 0) > 35 && !s.reefTack) {
    warnings.push({ level: 'danger', code: 'clew-before-tack', en: 'Reef clew tensioned before the reef tack is secured — sail shape and load will be wrong.', zh: '縮帆前角未固定就拉後角索：帆形與負荷都會出錯。' });
  }
  if (lazyPull > 40 && jibUp > 0.2) {
    warnings.push({ level: 'danger', code: 'lazy-sheet', en: `Both jib sheets tensioned — ease the lazy ${lazyKey === 'jibSheetPort' ? 'Port' : 'Starboard'} sheet. It twists the jib and kills drive.`, zh: '左右前帆繚繩同時拉緊：放鬆閒置側繚繩，它會扭曲前帆、損失動力。' });
  } else if (jibPull < 25 && powered > 0.35 && jibUp > 0.5 && absTwa > 40) {
    warnings.push({ level: 'warn', code: 'working-slack', en: `Working ${workKey === 'jibSheetPort' ? 'Port' : 'Starboard'} jib sheet is slack — pull it in as the bow crosses the wind, ease the old sheet.`, zh: '受力側前帆繚繩太鬆：船頭過風眼時拉緊新索、放掉舊索。' });
  }
  if (furl < 95 && jibUp > 0.2 && absTwa < 70 && wind >= 18) {
    warnings.push({ level: 'warn', code: 'jib-balance', en: 'Partly furled jib moves effort aft — expect more weather helm.', zh: '前帆部分捲收使帆力中心後移，上風舵感會變重。' });
  }
  if (wind >= 20 && sailUp > 0.85 && (s.reef ?? 0) === 0) {
    warnings.push({ level: 'warn', code: 'reef-advice', en: 'Strong wind, full sail — flatten (outhaul / cunningham / vang), drop traveler, then reef.', zh: '強風全帆：先拉平帆面、下放滑軌卸壓，再縮帆。' });
  }

  const advice = wind >= 20
    ? { en: 'Heavy air: outhaul & cunningham on, vang firm, traveler down, reef early.', zh: '強風：拉緊帆底索與前緣下拉、斜拉器確實、下放滑軌、提早縮帆。' }
    : wind <= 8
      ? { en: 'Light air: ease outhaul & cunningham for camber, vang soft for twist.', zh: '弱風：放鬆帆底索與前緣下拉增加帆腹，斜拉器放軟保留扭轉。' }
      : { en: 'Moderate air: balanced trim — adjust one line at a time and watch heel.', zh: '中風：均衡調帆，一次調一條索並觀察側傾。' };

  return { loads, warnings, advice, maxHoist, minDrop, minFurl, leechTension, sheetPull, jibPull, absTwa };
}

// Attempt to move a line to a target value. Returns the value actually set,
// whether an interlock blocked it, and a specific warning when blocked.
export function attemptLine(s, derived, key, target) {
  const rig = evaluateRigging(s, derived);
  const current = getLineValue(s, key);
  let value = clamp(target, 0, 100);
  let blocked = false;
  let warning = null;

  if (key === 'mainHalyard' && value > current && value > rig.maxHoist) {
    value = Math.max(current, rig.maxHoist);
    blocked = true;
    warning = { level: 'danger', code: 'hoist-blocked', en: 'Hoist blocked: ease mainsheet & vang and head to wind first.', zh: '升帆受阻：先放鬆主帆繚繩與斜拉器並頂風。' };
  }
  if (key === 'mainHalyard' && value < current && value < rig.minDrop && current > rig.minDrop) {
    value = rig.minDrop;
    blocked = true;
    warning = { level: 'danger', code: 'drop-blocked', en: 'Sail will not drop under load: ease sheet & vang, head to wind.', zh: '負荷下帆降不下來：放鬆繚繩與斜拉器、頂風卸載。' };
  }
  if (key === 'jibFurl' && value < current && value < rig.minFurl && current > rig.minFurl) {
    value = rig.minFurl;
    blocked = true;
    warning = { level: 'danger', code: 'furl-blocked', en: 'Furler jammed under load: ease the jib sheet / bear away to depower, then furl.', zh: '捲帆負荷過高卡住：先放前帆繚繩或落風卸載再捲。' };
  }
  if ((key === 'reefClew1' || key === 'reefClew2') && value > 35 && (s.reefTarget ?? s.reef) > s.reef && !s.reefTack) {
    value = Math.min(value, 35);
    blocked = value < target;
    warning = { level: 'danger', code: 'clew-before-tack', en: 'Secure the reef tack before tensioning the reef clew line.', zh: '先固定縮帆前角，再拉縮帆後角索。' };
  }

  if ((key === 'jibSheetPort' || key === 'jibSheetStbd') && key === jibLazyKey(s, derived) && value > 40 && !warning) {
    warning = { level: 'warn', code: 'lazy-sheet', en: 'That is the lazy sheet — tensioning it twists the jib. Ease it and trim the working sheet.', zh: '這是閒置側繚繩，拉緊會扭曲前帆；放鬆它，改調受力側。' };
  }
  setLineValue(s, key, value);
  return { value: getLineValue(s, key), blocked, warning };
}

export function reefGuide(s, derived) {
  const target = clamp(s.reefTarget ?? s.reef, 0, 2);
  const sheetPull = getLineValue(s, 'mainsheet');
  const absTwa = Math.abs(derived?.twa ?? 90);
  const halyard = s.mainHalyard ?? 100;
  const point = REEF_HALYARD[target];

  if (target > s.reef) {
    const steps = [
      { id: 'depower', en: 'Head up / close reach to depower', zh: '迎風卸載', done: absTwa <= 65 },
      { id: 'ease', en: 'Ease mainsheet & vang', zh: '放鬆繚繩與斜拉器', done: sheetPull <= 72 && (s.vang ?? 50) <= 50 },
      { id: 'lower', en: `Lower halyard to reef point (${point}%)`, zh: '降升帆索到縮帆點', done: halyard <= point + 3 && halyard >= point - 12 },
      { id: 'tack', en: 'Secure reef tack', zh: '固定縮帆前角', done: !!s.reefTack },
      { id: 'clew', en: `Tension Reef ${target} clew line`, zh: `拉緊第${target}段縮帆後角索`, done: (s[`reefClew${target}`] ?? 0) >= 70 },
      { id: 'retension', en: 'Re-tension halyard', zh: '重新拉緊升帆索', done: halyard >= point - 2 && !!s.reefTack },
      { id: 'trim', en: 'Trim sheet, vang & traveler', zh: '調回繚繩、斜拉器與滑軌', done: sheetPull >= 55 && (s.vang ?? 50) >= 40 && (s.vang ?? 50) <= 82 },
    ];
    const current = steps.findIndex((st) => !st.done);
    return { mode: 'reef', target, steps, current, complete: current === -1 };
  }

  if (target < s.reef) {
    const steps = [
      { id: 'depower', en: 'Head up / close reach to depower', zh: '迎風卸載', done: absTwa <= 65 },
      { id: 'ease', en: 'Ease mainsheet & vang', zh: '放鬆繚繩與斜拉器', done: sheetPull <= 72 && (s.vang ?? 50) <= 50 },
      { id: 'release-clew', en: `Release Reef ${s.reef} clew line`, zh: `放鬆第${s.reef}段縮帆後角索`, done: (s[`reefClew${s.reef}`] ?? 0) <= 25 },
      { id: 'release-tack', en: 'Release reef tack', zh: '解開縮帆前角', done: !s.reefTack },
      { id: 'hoist', en: `Hoist halyard to ${point}%`, zh: '升帆到目標高度', done: halyard >= point - 3 },
      { id: 'trim', en: 'Trim sheet, vang & traveler', zh: '調回繚繩、斜拉器與滑軌', done: sheetPull >= 55 && (s.vang ?? 50) >= 40 && (s.vang ?? 50) <= 82 },
    ];
    const current = steps.findIndex((st) => !st.done);
    return { mode: 'shake', target, steps, current, complete: current === -1 };
  }

  return { mode: 'none', target, steps: [], current: -1, complete: false };
}
