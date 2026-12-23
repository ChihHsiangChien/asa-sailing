// =============================================================================
// Coastal Passage / Long-Distance Voyage Challenge Engine
// Pure Three.js floating-origin world builder + passage physics & scoring
// World convention: -Z = North (0°), +X = East (90°), +Z = South (180°), -X = West (270°)
// =============================================================================

import { DEG2RAD, clamp, wrap360, wrap180 } from './sailing-physics.js';

export const UNITS_PER_NM = 280;
export const VISUAL_SPEED_SCALE = 0.78;
export const BASE_TIME_SCALE = 1;

export const VOYAGE_ROUTES = {
  beginner_practice: {
    id: 'beginner_practice',
    code: 'ROUTE 00 · 新手',
    title: '新手試航與首次操舵',
    subtitle: 'Beginner Beam-Reach & Tack Practice',
    difficulty: '初心者 · 無暗礁寬闊航道',
    distanceNm: 0.75,
    windFrom: 270,
    windSpeed: 10,
    startHeading: 0,
    parSec: 75,
    skills: ['穩定操舵直航', '寬闊浮標門通過', '首次迎風轉向 Tack'],
    summary: '專為零基礎新手設計的 10 節側風寬闊水域！全程無任何暗礁與淺灘，只需依循大型浮標門練習左右操舵，並可嘗試第一次安全 Tack 換舷進港。',
    waypoints: [
      { id: 'WP1', label: '寬闊練習門一', x: 15, z: -85, radius: 34 },
      { id: 'WP2', label: '轉向練習浮標', x: 75, z: -155, radius: 34 },
      { id: 'FIN', label: '新手安全港門', x: 15, z: -225, radius: 38, isFinish: true }
    ],
    islands: []
  },
  upwind_beat: {
    id: 'upwind_beat',
    code: 'ROUTE 01 · 基礎',
    title: '逆風折帆燈塔線',
    subtitle: 'Upwind Beat & Tack Timing',
    difficulty: '入門 · 逆風搶風航行',
    distanceNm: 1.0,
    windFrom: 0,
    windSpeed: 14,
    startHeading: 42,
    parSec: 90,
    skills: ['逆風搶風 Close-Hauled', '迎風轉向 Tacking', '有效速度 VMG 航向取捨'],
    summary: '頂著北風逆風搶上兩個浮標門並抵達北港燈塔。直衝航海禁區會失速，需把握約 ±42° 搶風角分段折帆，同時避開航道兩側暗礁。',
    waypoints: [
      { id: 'WP1', label: '東側導航浮標', x: 95, z: -95, radius: 22 },
      { id: 'WP2', label: '北礁門燈浮標', x: -5, z: -210, radius: 22 },
      { id: 'FIN', label: '北港燈塔終點', x: 0, z: -295, radius: 26, isFinish: true }
    ],
    islands: [
      { name: '西礁淺灘', x: -72, z: -105, r: 28 },
      { name: '東岬岩礁', x: 135, z: -185, r: 30 }
    ]
  },
  archipelago: {
    id: 'archipelago',
    code: 'ROUTE 02 · 進階',
    title: '群島避礁繞標賽',
    subtitle: 'Island Slalom & Apparent Wind',
    difficulty: '進階 · 群島水道操舵',
    distanceNm: 1.45,
    windFrom: 285,
    windSpeed: 16,
    startHeading: 20,
    parSec: 115,
    skills: ['海峽水道操舵', '橫風/側順風換檔', '水深與暗礁警戒'],
    summary: '穿梭於青嶼與月眉暗礁構成的 S 形群島海峽。依海圖航跡精準切過狹窄水道，隨時因應航向變化調整主帆與前帆角度以維持最高航速。',
    waypoints: [
      { id: 'WP1', label: '青嶼西標', x: -75, z: -115, radius: 22 },
      { id: 'WP2', label: '月眉海峽東標', x: 105, z: -230, radius: 22 },
      { id: 'FIN', label: '雙子島避風港', x: 15, z: -365, radius: 26, isFinish: true }
    ],
    islands: [
      { name: '青嶼主島', x: 25, z: -125, r: 38, lighthouse: true },
      { name: '月眉暗礁', x: -45, z: -240, r: 34 },
      { name: '燈塔嶼', x: 125, z: -325, r: 36 }
    ]
  },
  coastal_squall: {
    id: 'coastal_squall',
    code: 'ROUTE 03 · 挑戰',
    title: '颮線與風向突變',
    subtitle: 'Squall Gusts & Cold Front Shift',
    difficulty: '挑戰 · 強陣風與鋒面過境',
    distanceNm: 1.5,
    windFrom: 315,
    windSpeed: 15,
    startHeading: 35,
    parSec: 120,
    skills: ['鋒面風向突變', '颮線陣風釋帆控傾', '長距離航跡修正'],
    summary: '繞過第一座氣象浮標後冷鋒過境，風向將由 NW (315°) 急轉至 NNE (025°)；進入颮線雲帶時陣風驟升至 26 kt，需適時大釋主帆避免過度側傾失舵！',
    waypoints: [
      { id: 'WP1', label: '外海氣象浮標', x: 115, z: -110, radius: 22 },
      { id: 'WP2', label: '鋒面轉向浮標', x: 85, z: -270, radius: 22 },
      { id: 'FIN', label: '南灣港防波堤', x: -55, z: -390, radius: 26, isFinish: true }
    ],
    islands: [
      { name: '黑石礁', x: -20, z: -185, r: 32 },
      { name: '防波堤北礁', x: -115, z: -345, r: 34, lighthouse: true }
    ],
    windShift: {
      afterWp: 1,
      toWindFrom: 25,
      label: '冷鋒過境 · 風向急轉 025° (NNE)'
    },
    squall: {
      x: 90,
      z: -215,
      r: 78,
      gustSpeed: 26,
      gustShift: 18,
      label: '颮線強陣風區 · 注意側傾並適時釋帆'
    }
  },
  downwind_spinnaker: {
    id: 'downwind_spinnaker',
    code: 'ROUTE 04 · 進階',
    title: '順風球帆海峽衝刺',
    subtitle: 'Downwind Jibe & Spinnaker Run',
    difficulty: '進階 · 順風換舷與球帆',
    distanceNm: 1.35,
    windFrom: 185,
    windSpeed: 14,
    startHeading: 335,
    parSec: 100,
    skills: ['側順風之字推進', '實戰 Jibe 換舷', '不對稱球帆加速'],
    summary: '順風穿越海峽水道！正順風 180° 前帆易被主帆遮風，建議走約 135°–145° 側順風「之字形」並搭配實戰 Jibe 與球帆衝刺進港。',
    waypoints: [
      { id: 'WP1', label: '南口導航標', x: -95, z: -115, radius: 24 },
      { id: 'WP2', label: '海峽東轉折標', x: 100, z: -235, radius: 24 },
      { id: 'FIN', label: '北灣遊艇港', x: -10, z: -345, radius: 28, isFinish: true }
    ],
    islands: [
      { name: '中洲沙洲', x: 5, z: -145, r: 30 },
      { name: '東礁淺灘', x: 145, z: -155, r: 28 },
      { name: '西岬岩島', x: -95, z: -270, r: 32, lighthouse: true }
    ]
  },
  double_front_slalom: {
    id: 'double_front_slalom',
    code: 'ROUTE 05 · 挑戰',
    title: '雙重鋒面群島穿礁',
    subtitle: 'Multi-Shift Coastal Navigation',
    difficulty: '挑戰 · 鋒面轉向與狹窄水道',
    distanceNm: 1.75,
    windFrom: 240,
    windSpeed: 17,
    startHeading: 15,
    parSec: 135,
    skills: ['狹窄群島避礁', '鋒面風向劇變應變', '強風調帆控傾'],
    summary: '穿梭於四座礁岩島嶼構成的曲折水道。繞過 WP1 後冷鋒轉北並伴隨海峽颮線，考驗海圖判讀、即時調帆與果斷換舷。',
    waypoints: [
      { id: 'WP1', label: '西南角浮標', x: -85, z: -110, radius: 22 },
      { id: 'WP2', label: '中央水道門', x: 75, z: -215, radius: 22 },
      { id: 'WP3', label: '北礁迴轉標', x: -45, z: -335, radius: 22 },
      { id: 'FIN', label: '東港燈塔終點', x: 75, z: -435, radius: 28, isFinish: true }
    ],
    islands: [
      { name: '南礁', x: 20, z: -115, r: 32 },
      { name: '西門島', x: -110, z: -230, r: 36, lighthouse: true },
      { name: '中礁暗灘', x: 15, z: -285, r: 28 },
      { name: '北角岩嶼', x: 115, z: -340, r: 35 }
    ],
    windShift: {
      afterWp: 1,
      toWindFrom: 350,
      label: '鋒面過境 · 風向急轉 NNW (350°)'
    },
    squall: {
      x: 25,
      z: -255,
      r: 72,
      gustSpeed: 25,
      gustShift: 15,
      label: '海峽颮線陣風帶 · 注意側傾與暗礁'
    }
  },
  gale_endurance: {
    id: 'gale_endurance',
    code: 'ROUTE 06 · MASTER',
    title: '環島耐力與暴風試煉',
    subtitle: 'Heavy Weather Offshore Endurance',
    difficulty: '大師 · 21 kt 強風遠航',
    distanceNm: 2.1,
    windFrom: 45,
    windSpeed: 21,
    startHeading: 350,
    parSec: 155,
    skills: ['21–28 kt 強風操船', '一段／二段縮帆決策', '長距離四標耐力'],
    summary: '頂著東北季風 21 kt 強風與 28 kt 狂風颮線的長距離耐力賽！適時啟用一段或二段縮帆並加大帆頂扭轉，穩住舵效繞過四個外海浮標。',
    waypoints: [
      { id: 'WP1', label: '東外海燈浮標', x: 115, z: -105, radius: 24 },
      { id: 'WP2', label: '東北風場浮標', x: 145, z: -260, radius: 24 },
      { id: 'WP3', label: '西北礁門浮標', x: -40, z: -375, radius: 24 },
      { id: 'FIN', label: '深水避風終點港', x: -120, z: -490, radius: 30, isFinish: true }
    ],
    islands: [
      { name: '東礁群', x: 20, z: -150, r: 34 },
      { name: '北外礁', x: 65, z: -305, r: 38, lighthouse: true },
      { name: '西淺灘', x: -135, z: -290, r: 34 },
      { name: '港門岩', x: -35, z: -460, r: 30 }
    ],
    windShift: {
      afterWp: 2,
      toWindFrom: 15,
      label: '強冷鋒南壓 · 風向轉 NNE (015°)'
    },
    squall: {
      x: 85,
      z: -275,
      r: 85,
      gustSpeed: 28,
      gustShift: -18,
      label: '暴風颮線區 (28 kt) · 建議立即縮帆！'
    }
  },
  keelung_okinawa: {
    id: 'keelung_okinawa',
    code: 'ROUTE 07 · 真實航線',
    title: '基隆 → 沖繩那霸',
    subtitle: 'Keelung to Naha, Okinawa',
    difficulty: '遠洋 · 黑潮與東北季風',
    distanceNm: 330,
    windFrom: 45,
    windSpeed: 18,
    startHeading: 92,
    parSec: 260,
    skills: ['借黑潮北上順流', '東北季風頂風取捨', '夜航與進港導航'],
    summary: '真實航線縮放模型：基隆外海出發，經彭佳嶼、黑潮軸心、與那國水道、慶良間群島到那霸，實際約 330 海里。東北季風迎面，航向東北是頂風段；關鍵決策是切入黑潮（北上約 2 節）借流加速並修正偏航，同時避開釣魚台迴避區，後段進入夜航。教學縮放模型，非導航用途。',
    realWorld: {
      fromZh: '基隆外海', toZh: '沖繩那霸', fromEn: 'Off Keelung', toEn: 'Naha, Okinawa',
      realNm: 330, scaleNmPerUnit: 0.594,
      noteZh: '特殊之處：黑潮北上約 2 節是免費推力，但也會把船推偏航線；東北季風讓東北航向變頂風，借流與搶風要一起算。',
      noteEn: 'What makes it special: the Kuroshio adds about 2 kn of northward push but also sets you off track, while the NE monsoon turns the NE course into a beat.',
      decisionZh: '決策：早切入黑潮軸心借流，航向預留偏流修正角；夜航段降速保舵效。',
      decisionEn: 'Decision: cut into the Kuroshio axis early, crab into the set, and slow down at night to keep steerage.'
    },
    waypoints: [
      { id: 'WP1', label: '彭佳嶼外海', labelEn: 'Off Pengjia Islet', x: 55, z: -70, radius: 30 },
      { id: 'WP2', label: '黑潮軸心', labelEn: 'Kuroshio axis', x: 150, z: -150, radius: 34 },
      { id: 'WP3', label: '與那國水道', labelEn: 'Yonaguni Channel', x: 260, z: -215, radius: 34 },
      { id: 'WP4', label: '慶良間群島', labelEn: 'Kerama Islands', x: 380, z: -265, radius: 32 },
      { id: 'FIN', label: '那霸港', labelEn: 'Naha Port', x: 470, z: -300, radius: 34, isFinish: true }
    ],
    islands: [
      { name: '彭佳嶼', nameEn: 'Pengjia Islet', x: 18, z: -105, r: 15, lighthouse: true },
      { name: '釣魚台迴避區', nameEn: 'Diaoyutai avoidance area', x: 195, z: -95, r: 27 },
      { name: '慶良間礁區', nameEn: 'Kerama reefs', x: 405, z: -225, r: 20 }
    ],
    coast: [
      { labelZh: '台灣北部', labelEn: 'Northern Taiwan', points: [[-110, 70], [-35, 28], [12, 48], [38, 100], [-8, 165], [-95, 150]] },
      { labelZh: '沖繩本島', labelEn: 'Okinawa Island', points: [[425, -365], [525, -392], [592, -338], [545, -282], [458, -272]] }
    ],
    currents: [
      { x: 120, z: -115, r: 135, dirDeg: 40, speedKn: 2.0, labelZh: '黑潮北上 2.0 kn', labelEn: 'Kuroshio northward 2.0 kn' },
      { x: 285, z: -225, r: 155, dirDeg: 55, speedKn: 1.8, labelZh: '黑潮北上 1.8 kn', labelEn: 'Kuroshio northward 1.8 kn' },
      { x: 425, z: -285, r: 115, dirDeg: 70, speedKn: 1.2, labelZh: '黑潮邊緣 1.2 kn', labelEn: 'Kuroshio edge 1.2 kn' }
    ],
    windPhases: [
      { afterWp: 2, windFrom: 60, windSpeed: 15, labelZh: '東北季風稍緩，風向轉東北東', labelEn: 'Monsoon eases, wind veers ENE' },
      { afterWp: 3, windFrom: 75, windSpeed: 12, labelZh: '入夜：風速下降，靠燈塔與海圖進港', labelEn: 'Nightfall: wind drops, navigate by lights and chart' }
    ],
    nightAfterWp: 3
  },
  anping_penghu: {
    id: 'anping_penghu',
    code: 'ROUTE 08 · 真實航線',
    title: '安平 → 澎湖馬公',
    subtitle: 'Anping to Magong, Penghu',
    difficulty: '海峽 · 季風與水道流',
    distanceNm: 48,
    windFrom: 45,
    windSpeed: 20,
    startHeading: 320,
    parSec: 170,
    skills: ['澎湖水道搶流', '東北季風側風控傾', '淺礁漁網避讓'],
    summary: '真實航線縮放模型：台南安平出發，橫越台灣海峽，經澎湖水道、跨海大橋地標到馬公，實際約 48 海里。冬季東北季風強勁，海峽表層流偏南先逆流，進澎湖水道後北向背景流約 2 節順流加速；退潮時水道流轉弱轉南，搶流時機決定快慢。教學縮放模型，非導航用途。',
    realWorld: {
      fromZh: '台南安平', toZh: '澎湖馬公', fromEn: 'Anping, Tainan', toEn: 'Magong, Penghu',
      realNm: 48, scaleNmPerUnit: 0.162,
      noteZh: '特殊之處：同一趟先逆海峽南向流、再順澎湖水道北向流，流向翻轉；東北季風 20 節側風壓傾，縮帆與搶流要同時決策。',
      noteEn: 'What makes it special: you first fight the southward strait flow, then ride the northward Penghu Channel current, in a 20 kn NE monsoon beam wind.',
      decisionZh: '決策：提早西切進水道搶北向流，退潮前通過水道；側傾過大先縮帆再搶流。',
      decisionEn: 'Decision: cut west into the channel early to catch the northward flow before the ebb, and reef before chasing current if heel builds.'
    },
    waypoints: [
      { id: 'WP1', label: '澎湖水道南口', labelEn: 'Penghu Channel south entrance', x: -55, z: -85, radius: 28 },
      { id: 'WP2', label: '澎湖水道北段', labelEn: 'Penghu Channel north reach', x: -105, z: -165, radius: 28 },
      { id: 'WP3', label: '跨海大橋地標', labelEn: 'Penghu Great Bridge landmark', x: -150, z: -215, radius: 28 },
      { id: 'FIN', label: '馬公港', labelEn: 'Magong Port', x: -178, z: -248, radius: 30, isFinish: true }
    ],
    islands: [
      { name: '漁網區', nameEn: 'Fishing net area', x: -72, z: -118, r: 17 },
      { name: '淺礁區', nameEn: 'Shallow reef', x: -132, z: -188, r: 15 },
      { name: '澎湖島礁', nameEn: 'Penghu islets', x: -205, z: -205, r: 18, lighthouse: true }
    ],
    coast: [
      { labelZh: '台灣本島', labelEn: 'Taiwan', points: [[55, 85], [98, -35], [72, -185], [125, -305], [200, -285], [175, 70]] },
      { labelZh: '澎湖群島', labelEn: 'Penghu Islands', points: [[-268, -178], [-212, -198], [-192, -262], [-235, -305], [-292, -262]] }
    ],
    currents: [
      { x: -15, z: -35, r: 85, dirDeg: 185, speedKn: 0.7, labelZh: '海峽南向流 0.7 kn', labelEn: 'Strait southward flow 0.7 kn', untilWp: 1 },
      { x: -82, z: -132, r: 95, dirDeg: 352, speedKn: 1.9, labelZh: '澎湖水道北向流 1.9 kn', labelEn: 'Penghu Channel northward 1.9 kn', untilWp: 2 },
      { x: -118, z: -185, r: 85, dirDeg: 178, speedKn: 0.6, labelZh: '退潮轉南流 0.6 kn', labelEn: 'Ebb flow turns south 0.6 kn', afterWp: 2 }
    ],
    windPhases: [
      { afterWp: 1, windFrom: 52, windSpeed: 22, labelZh: '水道口季風加速，陣風增強', labelEn: 'Monsoon accelerates through the channel' },
      { afterWp: 2, windFrom: 40, windSpeed: 16, labelZh: '接近澎湖，風勢稍緩', labelEn: 'Wind eases near Penghu' }
    ]
  }
};

export const VOYAGE_ROUTE_LIST = [
  VOYAGE_ROUTES.beginner_practice,
  VOYAGE_ROUTES.upwind_beat,
  VOYAGE_ROUTES.archipelago,
  VOYAGE_ROUTES.coastal_squall,
  VOYAGE_ROUTES.downwind_spinnaker,
  VOYAGE_ROUTES.double_front_slalom,
  VOYAGE_ROUTES.gale_endurance,
  VOYAGE_ROUTES.keelung_okinawa,
  VOYAGE_ROUTES.anping_penghu
];

export function getVoyageRoute(routeId) {
  return VOYAGE_ROUTES[routeId] || null;
}

export function createVoyageSession(routeId, options = {}) {
  const route = VOYAGE_ROUTES[routeId] || VOYAGE_ROUTES.upwind_beat;
  const startX = options.startPos?.x ?? route.startPos?.x ?? 0;
  const startZ = options.startPos?.z ?? route.startPos?.z ?? 0;
  const session = {
    routeId: route.id,
    route,
    active: true,
    finished: false,
    x: startX,
    z: startZ,
    wpIndex: 0,
    elapsedSec: 0,
    distanceUnits: 0,
    timeScale: 1,
    groundings: 0,
    groundingCooldown: 0,
    inSquall: false,
    windShiftTriggered: false,
    windPhaseIdx: -1,
    currentKey: null,
    night: false,
    peakSpeed: 0,
    peakHeel: 0,
    tacksCount: 0,
    _lastWindSide: 0,
    trail: [{ x: startX, z: startZ }],
    lastTrailX: startX,
    lastTrailZ: startZ
  };
  return session;
}

export function remainingNm(session) {
  const route = session.route;
  if (!route.realWorld) return null;
  let units = 0;
  let px = session.x; let pz = session.z;
  for (let i = session.wpIndex; i < route.waypoints.length; i++) {
    units += Math.hypot(route.waypoints[i].x - px, route.waypoints[i].z - pz);
    px = route.waypoints[i].x; pz = route.waypoints[i].z;
  }
  return units * route.realWorld.scaleNmPerUnit;
}

export function computeVoyageStars(session) {
  if (!session || !session.finished) return 0;
  const par = session.route.parSec;
  if (session.groundings === 0 && session.elapsedSec <= par * 1.15) return 3;
  if (session.groundings <= 1 && session.elapsedSec <= par * 1.65) return 2;
  return 1;
}

export function stepVoyagePhysics(session, state, dt) {
  const route = session.route;
  if (!session.active || session.finished) {
    const wp = route.waypoints[Math.min(session.wpIndex, route.waypoints.length - 1)];
    const dx = wp.x - session.x;
    const dz = wp.z - session.z;
    return {
      dUnits: 0,
      roundedWp: null,
      grounded: null,
      finished: session.finished,
      inSquall: session.inSquall,
      windShiftNow: false,
      targetWindFrom: route.windFrom,
      targetWindSpeed: route.windSpeed,
      distToWpNm: Math.hypot(dx, dz) / UNITS_PER_NM,
      bearingDeg: wrap360(Math.atan2(dx, -dz) * 180 / Math.PI)
    };
  }

  const effectiveDt = clamp(dt, 0, 0.1) * session.timeScale;
  session.elapsedSec += effectiveDt;
  if (session.groundingCooldown > 0) {
    session.groundingCooldown = Math.max(0, session.groundingCooldown - dt);
  }

  // Advance boat in world frame (-Z = North 0°, +X = East 90°)
  const hRad = state.heading * DEG2RAD;
  const fwdX = Math.sin(hRad);
  const fwdZ = -Math.cos(hRad);
  const dUnits = Math.max(0, state.speed) * VISUAL_SPEED_SCALE * effectiveDt;

  session.x += fwdX * dUnits;
  session.z += fwdZ * dUnits;
  session.distanceUnits += dUnits;

  // Ocean current set & drift (real-world routes): vector added to track.
  let current = null;
  if (route.currents) {
    for (const c of route.currents) {
      if (c.afterWp != null && session.wpIndex < c.afterWp) continue;
      if (c.untilWp != null && session.wpIndex >= c.untilWp) continue;
      const d = Math.hypot(session.x - c.x, session.z - c.z);
      if (d < c.r) {
        const fall = 1 - 0.45 * (d / c.r);
        const kn = c.speedKn * fall;
        if (!current || kn > current.speedKn) current = { ...c, speedKn: kn };
      }
    }
  }
  let sogKn = Math.max(0, state.speed);
  if (current) {
    const cRad = current.dirDeg * DEG2RAD;
    const drift = current.speedKn * VISUAL_SPEED_SCALE * effectiveDt;
    session.x += Math.sin(cRad) * drift;
    session.z += -Math.cos(cRad) * drift;
    const vx = Math.sin(hRad) * state.speed + Math.sin(cRad) * current.speedKn;
    const vz = -Math.cos(hRad) * state.speed - Math.cos(cRad) * current.speedKn;
    sogKn = Math.hypot(vx, vz);
  }
  const currentEntered = current && session.currentKey !== current.labelEn ? current : null;
  session.currentKey = current ? current.labelEn : null;
  session.current = current;
  session.sogKn = sogKn;

  // Record telemetry stats & detect tack/gybe flips
  if (state.speed > session.peakSpeed) session.peakSpeed = state.speed;
  const absHeel = Math.abs(state.heel || 0);
  if (absHeel > session.peakHeel) session.peakHeel = absHeel;

  const relWind = wrap180(state.windFrom - state.heading);
  const side = relWind > 8 ? 1 : relWind < -8 ? -1 : 0;
  if (side !== 0) {
    if (session._lastWindSide !== 0 && side !== session._lastWindSide) {
      session.tacksCount += 1;
    }
    session._lastWindSide = side;
  }

  // Shoal / island grounding detection with pushback + 3s cooldown
  let grounded = null;
  const boatRadius = 7;
  for (let i = 0; i < route.islands.length; i++) {
    const isl = route.islands[i];
    const dx = session.x - isl.x;
    const dz = session.z - isl.z;
    const dist = Math.hypot(dx, dz);
    const minDist = isl.r + boatRadius;
    if (dist < minDist) {
      const safeDist = Math.max(0.001, dist);
      const nx = dx / safeDist;
      const nz = dz / safeDist;
      session.x = isl.x + nx * (minDist + 2.5);
      session.z = isl.z + nz * (minDist + 2.5);
      if (session.groundingCooldown <= 0) {
        session.groundings += 1;
        session.groundingCooldown = 3.0;
        grounded = isl;
      }
    }
  }

  // Append breadcrumb trail point every 9 world units (capped at 180 points)
  if (Math.hypot(session.x - session.lastTrailX, session.z - session.lastTrailZ) >= 9) {
    session.trail.push({ x: session.x, z: session.z });
    session.lastTrailX = session.x;
    session.lastTrailZ = session.z;
    if (session.trail.length > 180) {
      session.trail.splice(1, 1);
    }
  }

  // Check waypoint rounding (and 5-lap RC pool quadrant progression)
  let roundedWp = null;
  let windShiftNow = false;

  {
    let targetWp = route.waypoints[session.wpIndex];
    if (targetWp) {
      const dWp = Math.hypot(targetWp.x - session.x, targetWp.z - session.z);
      if (dWp <= targetWp.radius) {
        roundedWp = targetWp;
        session.wpIndex += 1;
        if (route.windShift && !session.windShiftTriggered && session.wpIndex >= route.windShift.afterWp) {
          session.windShiftTriggered = true;
          windShiftNow = true;
        }
        if (session.wpIndex >= route.waypoints.length) {
          session.finished = true;
          session.active = false;
        }
      }
    }
  }

  // Dynamic weather: wind shift + squall cell
  let targetWindFrom = session.windShiftTriggered && route.windShift
    ? route.windShift.toWindFrom
    : route.windFrom;
  let targetWindSpeed = route.windSpeed;

  let insideSquall = false;
  if (route.squall) {
    const dSq = Math.hypot(session.x - route.squall.x, session.z - route.squall.z);
    if (dSq <= route.squall.r) {
      insideSquall = true;
      const falloff = 1 - (dSq / route.squall.r) * 0.35;
      targetWindSpeed = route.windSpeed + (route.squall.gustSpeed - route.windSpeed) * falloff;
      targetWindFrom = wrap360(targetWindFrom + (route.squall.gustShift || 0));
    }
  }
  const squallEntered = insideSquall && !session.inSquall;
  session.inSquall = insideSquall;

  // Real-route wind phases (monsoon easing / nightfall) by waypoint progress.
  let windPhaseNow = null;
  if (route.windPhases) {
    route.windPhases.forEach((ph, i) => {
      if (session.wpIndex >= ph.afterWp) {
        targetWindFrom = ph.windFrom;
        targetWindSpeed = ph.windSpeed;
        if (session.windPhaseIdx < i) { session.windPhaseIdx = i; windPhaseNow = ph; }
      }
    });
  }
  const nightNow = route.nightAfterWp != null && session.wpIndex >= route.nightAfterWp && !session.night;
  if (route.nightAfterWp != null) session.night = session.wpIndex >= route.nightAfterWp;

  const activeWp = route.waypoints[Math.min(session.wpIndex, route.waypoints.length - 1)];
  const bdx = activeWp.x - session.x;
  const bdz = activeWp.z - session.z;

  const result = {
    dUnits,
    roundedWp,
    grounded,
    finished: session.finished,
    inSquall: insideSquall,
    squallEntered,
    windShiftNow,
    targetWindFrom,
    targetWindSpeed,
    distToWpNm: Math.hypot(bdx, bdz) / UNITS_PER_NM,
    bearingDeg: wrap360(Math.atan2(bdx, -bdz) * 180 / Math.PI),
    current,
    currentEntered,
    sogKn,
    windPhaseNow,
    nightNow,
    night: session.night,
    remainingNm: remainingNm(session),
    etaHours: sogKn > 0.5 ? remainingNm(session) / sogKn : null
  };

  if (session.finished) {
    result.summaryStats = {
      elapsedSec: session.elapsedSec,
      distanceNm: route.realWorld ? route.realWorld.realNm : session.distanceUnits / UNITS_PER_NM,
      groundings: session.groundings,
      peakSpeed: session.peakSpeed,
      peakHeel: session.peakHeel,
      tacksCount: session.tacksCount,
      stars: computeVoyageStars(session)
    };
  }

  return result;
}

// =============================================================================
// 3D World Builder (Buoys, Islands, Shoals, Lighthouse, Squall Cloud)
// =============================================================================
export function buildVoyageWorld(THREE, routeOrId) {
  const route = typeof routeOrId === 'string'
    ? (VOYAGE_ROUTES[routeOrId] || VOYAGE_ROUTES.upwind_beat)
    : routeOrId;
  const group = new THREE.Group();
  group.name = 'voyageWorld';
  const markMeshes = [];

  // Navigational buoys & finish marks
  const bodyGeo = new THREE.CylinderGeometry(1.15, 1.55, 2.2, 16);
  const coneGeo = new THREE.ConeGeometry(0.95, 2.1, 16);
  const beaconGeo = new THREE.SphereGeometry(0.55, 12, 10);
  const ringGeo = new THREE.TorusGeometry(4.2, 0.22, 8, 36);
  const finPoleGeo = new THREE.CylinderGeometry(1.4, 2.0, 9.5, 16);
  const finRingGeo = new THREE.TorusGeometry(6.5, 0.3, 8, 42);

  route.waypoints.forEach((wp, idx) => {
    const mark = new THREE.Group();
    mark.position.set(wp.x, 0, wp.z);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: wp.isFinish ? 0x2ee6a6 : 0xffb443,
      roughness: 0.42,
      metalness: 0.18
    });
    const beaconMat = new THREE.MeshStandardMaterial({
      color: wp.isFinish ? 0x38d6f5 : 0xffdf7a,
      emissive: wp.isFinish ? 0x1990b8 : 0xb36a00,
      emissiveIntensity: 0.8,
      roughness: 0.25
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: wp.isFinish ? 0x2ee6a6 : 0xffb443,
      transparent: true,
      opacity: idx === 0 ? 0.85 : 0.22
    });

    if (wp.isFinish) {
      const base = new THREE.Mesh(finPoleGeo, bodyMat);
      base.position.y = 4.6;
      const crown = new THREE.Mesh(beaconGeo, beaconMat);
      crown.scale.setScalar(1.9);
      crown.position.y = 10.1;
      const ring = new THREE.Mesh(finRingGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.35;
      mark.add(base, crown, ring);
      markMeshes.push({ wp, group: mark, bodyMat, beaconMat, ringMesh: ring, ringMat, baseY: 0 });
    } else {
      const hull = new THREE.Mesh(bodyGeo, bodyMat);
      hull.position.y = 0.8;
      const mast = new THREE.Mesh(coneGeo, bodyMat);
      mast.position.y = 2.85;
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.y = 4.15;
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.28;
      mark.add(hull, mast, beacon, ring);
      markMeshes.push({ wp, group: mark, bodyMat, beaconMat, ringMesh: ring, ringMat, baseY: 0 });
    }

    group.add(mark);
  });

  // Islands & shallow shoal shelves
  route.islands.forEach((isl, idx) => {
    const islGroup = new THREE.Group();
    islGroup.position.set(isl.x, 0, isl.z);

    // Shallow turquoise/sandbar rim showing hazard boundary (r + 5)
    const shoalGeo = new THREE.CylinderGeometry(isl.r + 4, isl.r + 6, 0.55, 28);
    const shoalMat = new THREE.MeshStandardMaterial({
      color: 0x3b8686,
      roughness: 0.7,
      metalness: 0.05,
      transparent: true,
      opacity: 0.62
    });
    const shoal = new THREE.Mesh(shoalGeo, shoalMat);
    shoal.position.y = -0.15;
    islGroup.add(shoal);

    // Sandy beach ring
    const beachGeo = new THREE.CylinderGeometry(isl.r * 0.86, isl.r * 0.98, 1.4, 20);
    const beachMat = new THREE.MeshStandardMaterial({
      color: 0xc2ab7a,
      roughness: 0.9,
      metalness: 0.02
    });
    const beach = new THREE.Mesh(beachGeo, beachMat);
    beach.position.y = 0.45;
    islGroup.add(beach);

    // Rocky / vegetated peak
    const peakHeight = 10 + (idx % 2) * 5;
    const peakGeo = new THREE.ConeGeometry(isl.r * 0.72, peakHeight, 9);
    const peakMat = new THREE.MeshStandardMaterial({
      color: idx % 2 === 0 ? 0x3f5e46 : 0x525861,
      roughness: 0.92,
      flatShading: true
    });
    const peak = new THREE.Mesh(peakGeo, peakMat);
    peak.position.y = 0.8 + peakHeight * 0.5;
    peak.rotation.y = idx * 0.9;
    islGroup.add(peak);

    if (isl.lighthouse) {
      const towerGeo = new THREE.CylinderGeometry(0.9, 1.35, 7.5, 12);
      const towerMat = new THREE.MeshStandardMaterial({ color: 0xeef4fa, roughness: 0.5 });
      const tower = new THREE.Mesh(towerGeo, towerMat);
      tower.position.set(isl.r * 0.18, peakHeight * 0.75 + 2.5, 0);

      const lampGeo = new THREE.SphereGeometry(0.85, 10, 10);
      const lampMat = new THREE.MeshStandardMaterial({
        color: 0xffe484,
        emissive: 0xffa726,
        emissiveIntensity: 1.2
      });
      const lamp = new THREE.Mesh(lampGeo, lampMat);
      lamp.position.set(isl.r * 0.18, peakHeight * 0.75 + 6.5, 0);
      islGroup.add(tower, lamp);
    }

    group.add(islGroup);
  });

  // Real-route coastlines (hand-drawn simplified land polygons)
  if (route.coast) {
    const landMat = new THREE.MeshStandardMaterial({ color: 0x4a6b4f, roughness: 0.95, flatShading: true });
    const shoreMat = new THREE.MeshBasicMaterial({ color: 0xc2ab7a, transparent: true, opacity: 0.85 });
    route.coast.forEach((c) => {
      const shape = new THREE.Shape();
      c.points.forEach(([x, z], i) => { if (i === 0) shape.moveTo(x, -z); else shape.lineTo(x, -z); });
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 3.2, bevelEnabled: false });
      const land = new THREE.Mesh(geo, landMat);
      land.rotation.x = -Math.PI / 2;
      land.position.y = 3.2;
      group.add(land);
      const pts = c.points.map(([x, z]) => new THREE.Vector3(x, 0.35, z));
      pts.push(pts[0].clone());
      const shore = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0xe8d9ae, transparent: true, opacity: 0.9 })
      );
      group.add(shore);
      void shoreMat;
    });
  }

  // Ocean current arrows lying on the water, pointing with the set.
  if (route.currents) {
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0x38d6f5, transparent: true, opacity: 0.75 });
    route.currents.forEach((c) => {
      const dir = c.dirDeg * DEG2RAD;
      const ux = Math.sin(dir); const uz = -Math.cos(dir);
      for (let k = -1; k <= 1; k++) {
        const cx = c.x + (-uz) * k * c.r * 0.42;
        const cz = c.z + ux * k * c.r * 0.42;
        const len = 16 + c.speedKn * 7;
        const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.25, len), arrowMat);
        shaft.position.set(cx, 0.3, cz);
        shaft.rotation.y = -dir;
        const head = new THREE.Mesh(new THREE.ConeGeometry(2.6, 6, 10), arrowMat);
        head.position.set(cx + ux * (len / 2 + 3), 0.3, cz + uz * (len / 2 + 3));
        head.rotation.set(Math.PI / 2, 0, 0);
        head.rotateY(-dir);
        group.add(shaft, head);
      }
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(c.r - 1.2, c.r, 56),
        new THREE.MeshBasicMaterial({ color: 0x38d6f5, side: THREE.DoubleSide, transparent: true, opacity: 0.16 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(c.x, 0.15, c.z);
      group.add(ring);
    });
  }

  // Optional visible squall storm cell & boundary ring on the sea
  if (route.squall) {
    const sq = route.squall;
    const sqRingGeo = new THREE.RingGeometry(sq.r - 1.5, sq.r, 48);
    const sqRingMat = new THREE.MeshBasicMaterial({
      color: 0x38d6f5,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.34
    });
    const sqRing = new THREE.Mesh(sqRingGeo, sqRingMat);
    sqRing.rotation.x = -Math.PI / 2;
    sqRing.position.set(sq.x, 0.18, sq.z);

    const cloudGeo = new THREE.CylinderGeometry(sq.r * 0.78, sq.r * 0.92, 6, 18);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0x1e2c3d,
      roughness: 0.95,
      transparent: true,
      opacity: 0.65
    });
    const cloud = new THREE.Mesh(cloudGeo, cloudMat);
    cloud.position.set(sq.x, 34, sq.z);

    group.add(sqRing, cloud);
  }

  return { group, markMeshes };
}

export function disposeVoyageWorld(group) {
  if (!group) return;
  group.traverse((obj) => {
    if (obj.geometry && typeof obj.geometry.dispose === 'function') {
      obj.geometry.dispose();
    }
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m && typeof m.dispose === 'function' && m.dispose());
      } else if (typeof obj.material.dispose === 'function') {
        obj.material.dispose();
      }
    }
  });
}

// =============================================================================
// Non-Teleporting Tactical Maneuvers for Live Voyage Mode
// Turns smoothly from exact current heading through dead-upwind (tack) or
// dead-downwind (gybe), or heads up cleanly onto close-hauled (headup).
// =============================================================================
export function computeTacticalManeuver(kind, windFrom, heading, tackSide = 1) {
  const twa = wrap180(windFrom - heading);
  const absTwa = Math.abs(twa);
  const fromSide = absTwa > 1.5 ? Math.sign(twa) : (tackSide || 1);

  if (kind === 'tack') {
    if (absTwa > 98) {
      return { ok: false, reason: '目前偏順風航向，請改用「實戰 Jibe」或先壓舵迎風。' };
    }
    const targetAbs = clamp(absTwa, 44, 54);
    const delta = fromSide * (absTwa + targetAbs);
    const duration = clamp(Math.abs(delta) / 28, 2.4, 5.0);
    return { ok: true, kind: 'tack', from: heading, delta, fromSide, duration };
  }

  if (kind === 'gybe') {
    if (absTwa < 82) {
      return { ok: false, reason: '目前偏迎風航向，請改用「實戰 Tack」或先落風轉向。' };
    }
    const targetAbs = clamp(absTwa, 130, 148);
    const delta = -fromSide * ((180 - absTwa) + (180 - targetAbs));
    const duration = clamp(Math.abs(delta) / 24 + 1.0, 3.0, 5.8);
    return { ok: true, kind: 'gybe', from: heading, delta, fromSide, duration };
  }

  if (kind === 'headup') {
    const targetHeading = wrap360(windFrom - fromSide * 46);
    const delta = wrap180(targetHeading - heading);
    const duration = clamp(Math.abs(delta) / 34, 0.9, 3.5);
    return { ok: true, kind: 'headup', from: heading, delta, fromSide, duration };
  }

  return { ok: false, reason: '未知換舷指令。' };
}

// =============================================================================
// Toggleable Infinite Wrap-Around Sea Reference Marks for General Mode
// Helps players visually judge relative motion, speed, leeway & turns
// =============================================================================

export const PRACTICE_MARK_SPAN = 140;

export const PRACTICE_MARK_SPECS = [
  { kind: 'port', x: -16, z: -26 },
  { kind: 'stbd', x: 18, z: -30 },
  { kind: 'mark', x: 9, z: -54 },
  { kind: 'spar', x: -34, z: -12 },
  { kind: 'spar', x: 36, z: -8 },
  { kind: 'port', x: -24, z: 32 },
  { kind: 'stbd', x: 26, z: 28 },
  { kind: 'mark', x: 12, z: 58 },
  { kind: 'rock', x: -46, z: -38 },
  { kind: 'rock', x: 50, z: 34 },
];

export function wrapRelativeOffset(baseCoord, worldCoord, span = PRACTICE_MARK_SPAN) {
  const half = span * 0.5;
  return ((((baseCoord - worldCoord + half) % span) + span) % span) - half;
}

export function buildPracticeSeaMarks(THREE) {
  const group = new THREE.Group();
  group.name = 'practiceSeaMarks';
  const items = [];

  // Shared lightweight geometries & materials
  const baseRingGeo = new THREE.CylinderGeometry(1.15, 1.35, 0.45, 16);
  const canGeo = new THREE.CylinderGeometry(0.65, 0.72, 1.9, 14);
  const coneGeo = new THREE.ConeGeometry(0.7, 1.9, 14);
  const sparGeo = new THREE.CylinderGeometry(0.24, 0.34, 3.8, 12);
  const stripeGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.9, 12);
  const beaconGeo = new THREE.SphereGeometry(0.32, 10, 8);
  const raceHaloGeo = new THREE.TorusGeometry(2.3, 0.14, 6, 28);
  const rockShoalGeo = new THREE.CylinderGeometry(5.2, 6.2, 0.45, 16);
  const rockPeakGeo = new THREE.ConeGeometry(3.6, 5.4, 7);

  const darkBaseMat = new THREE.MeshStandardMaterial({ color: 0x1e2c3a, roughness: 0.65 });
  const portMat = new THREE.MeshStandardMaterial({ color: 0xff5e6c, roughness: 0.4, metalness: 0.12 });
  const stbdMat = new THREE.MeshStandardMaterial({ color: 0x2ee6a6, roughness: 0.4, metalness: 0.12 });
  const raceMat = new THREE.MeshStandardMaterial({ color: 0xffb443, roughness: 0.38, metalness: 0.15 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf0f7fc, roughness: 0.4 });
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xffea96,
    emissive: 0xffa726,
    emissiveIntensity: 0.9,
    roughness: 0.25,
  });
  const haloMat = new THREE.MeshBasicMaterial({ color: 0xffb443, transparent: true, opacity: 0.42 });
  const shoalMat = new THREE.MeshStandardMaterial({
    color: 0x3b8686,
    roughness: 0.75,
    transparent: true,
    opacity: 0.58,
  });
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x545d63, roughness: 0.92, flatShading: true });

  PRACTICE_MARK_SPECS.forEach((spec, i) => {
    const obj = new THREE.Group();
    obj.position.set(spec.x, 0, spec.z);

    if (spec.kind === 'rock') {
      const shoal = new THREE.Mesh(rockShoalGeo, shoalMat);
      shoal.position.y = -0.05;
      const peak = new THREE.Mesh(rockPeakGeo, rockMat);
      peak.position.y = 2.5;
      peak.rotation.y = i * 1.1;
      const tip = new THREE.Mesh(beaconGeo, lampMat);
      tip.position.y = 5.35;
      obj.add(shoal, peak, tip);
    } else if (spec.kind === 'spar') {
      const base = new THREE.Mesh(baseRingGeo, darkBaseMat);
      base.position.y = 0.18;
      const pole = new THREE.Mesh(sparGeo, portMat);
      pole.position.y = 1.9;
      const stripe = new THREE.Mesh(stripeGeo, whiteMat);
      stripe.position.y = 2.2;
      const cap = new THREE.Mesh(beaconGeo, lampMat);
      cap.position.y = 3.95;
      obj.add(base, pole, stripe, cap);
    } else {
      const mat = spec.kind === 'port' ? portMat : spec.kind === 'stbd' ? stbdMat : raceMat;
      const base = new THREE.Mesh(baseRingGeo, darkBaseMat);
      base.position.y = 0.18;
      const body = new THREE.Mesh(spec.kind === 'stbd' ? coneGeo : canGeo, mat);
      body.position.y = 1.25;
      const tip = new THREE.Mesh(beaconGeo, lampMat);
      tip.position.y = 2.45;
      obj.add(base, body, tip);
      if (spec.kind === 'mark') {
        const halo = new THREE.Mesh(raceHaloGeo, haloMat);
        halo.rotation.x = Math.PI / 2;
        halo.position.y = 0.16;
        obj.add(halo);
      }
    }

    group.add(obj);
    items.push({ mesh: obj, baseX: spec.x, baseZ: spec.z, isRock: spec.kind === 'rock', phase: i * 1.17 });
  });

  return { group, items };
}
