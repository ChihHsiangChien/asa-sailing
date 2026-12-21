export const DEG2RAD = Math.PI / 180;

export const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
export const wrap360 = (x) => ((x % 360) + 360) % 360;
export const wrap180 = (x) => ((x + 540) % 360) - 180;

/**
 * Compute apparent wind vector in boat frame.
 * Convention: 0° = ahead (-Z), +90° = starboard (+X), -90° = port (-X).
 */
export function computeApparentWind(windSpeed, windFrom, heading, boatSpeed) {
  const a = wrap180(windFrom - heading) * DEG2RAD;
  const fore = windSpeed * Math.cos(a) + boatSpeed;
  const stbd = windSpeed * Math.sin(a);
  return {
    speed: Math.hypot(fore, stbd),
    angle: Math.atan2(stbd, fore) / DEG2RAD,
  };
}

/**
 * Classify point of sail from relative true wind angle (TWA).
 */
export function getPointOfSail(twa) {
  const a = Math.abs(wrap180(twa));
  if (a < 40) {
    return {
      id: 'irons',
      name: '航海禁區',
      en: 'IN IRONS',
      tip: '船首太接近來風。先落風離開航海禁區，再逐漸收帆建立船速。', tipEn: 'Too close to the wind. Bear away out of the no-go zone, then sheet in and build speed.',
    };
  }
  if (a <= 52) {
    return {
      id: 'close',
      name: '迎風航行',
      en: 'CLOSE HAULED',
      tip: '收帆至接近中心線，留意前帆迎風側風向線，避免為了指向更高而失速。', tipEn: 'Sheet in near the centreline and watch the windward telltales; do not pinch and stall.',
    };
  }
  if (a < 80) {
    return {
      id: 'reach',
      name: '近迎風',
      en: 'CLOSE REACH',
      tip: '略為放帆。固定航向時，放到前緣剛要輕微抖動，再微收回至氣流穩定。', tipEn: 'Ease a little until the luff just flutters, then trim back in for attached flow.',
    };
  }
  if (a <= 105) {
    return {
      id: 'beam',
      name: '橫風航行',
      en: 'BEAM REACH',
      tip: '逐步放出主帆與前帆，讓氣流順著帆面通過。側傾過大時先放帆或縮帆減力。', tipEn: 'Ease the main and jib gradually and keep the flow attached. Reef if heel is excessive.',
    };
  }
  if (a < 165) {
    return {
      id: 'broad',
      name: '側順風',
      en: 'BROAD REACH',
      tip: '繼續放帆並控制帆頂扭轉；此航向適合練習升起不對稱球帆。', tipEn: 'Keep easing and control twist; this is a good angle for the asymmetric spinnaker.',
    };
  }
  return {
    id: 'run',
    name: '正順風',
    en: 'RUNNING',
    tip: '帆桁接近舷外，前帆容易被主帆遮風；留意意外順風換舷，必要時改走側順風。', tipEn: 'The boom is near the rail and the jib is blanketed. Watch for an accidental gybe.',
  };
}

const TRIM_TABLE = [
  [0, 0, 5],
  [25, 5, 8],
  [40, 12, 16],
  [60, 26, 31],
  [90, 46, 51],
  [120, 66, 67],
  [150, 81, 78],
  [180, 85, 80],
];

/**
 * Interpolate illustrative recommended trim angles (main, jib) from |AWA|.
 */
export function getRecommendedTrim(awaDeg) {
  const a = Math.abs(awaDeg);
  for (let i = 1; i < TRIM_TABLE.length; i++) {
    if (a <= TRIM_TABLE[i][0]) {
      const lo = TRIM_TABLE[i - 1];
      const hi = TRIM_TABLE[i];
      const f = (a - lo[0]) / (hi[0] - lo[0]);
      return {
        main: lo[1] + f * (hi[1] - lo[1]),
        jib: lo[2] + f * (hi[2] - lo[2]),
      };
    }
  }
  return { main: 85, jib: 80 };
}

/**
 * Diagnose sail airflow status comparing actual trim against recommended trim.
 */
export function diagnoseTrim(actual, ideal, awaDeg, noGo = false) {
  if (noGo) {
    return {
      id: 'luff',
      label: '失去帆力', labelEn: 'No drive',
      text: '先落風離開航海禁區，單靠收帆無法向正上風前進。', textEn: 'Bear away out of the no-go zone first; sheeting in cannot sail dead upwind.',
    };
  }
  if (Math.abs(awaDeg) >= 155) {
    return {
      id: 'run',
      label: '順風受力', labelEn: 'Downwind drive',
      text: '正順風主要由風推動帆面；前緣風向線不適合沿用迎風判讀。', textEn: 'Downwind drive is mostly drag; telltales read differently from upwind.',
    };
  }
  if (actual - ideal > 9) {
    return {
      id: 'luff',
      label: '放帆過多', labelEn: 'Over-eased',
      text: '迎風側風向線先抬起、前緣可能抖動。固定航向時稍收帆，或略為落風。', textEn: 'The windward telltale is lifting. Sheet in slightly or bear away.',
    };
  }
  if (actual - ideal < -9) {
    return {
      id: 'stall',
      label: '收帆過緊', labelEn: 'Over-sheeted',
      text: '背風側風向線失去穩定氣流。固定航向時稍放帆，觀察氣流重新貼附。', textEn: 'The leeward telltale has stalled. Ease until the flow reattaches.',
    };
  }
  return {
    id: 'flow',
    label: '氣流穩定', labelEn: 'Attached flow',
    text: '兩側風向線大致平順向後延伸。以小幅度調整持續觀察即可。', textEn: 'Both telltales are streaming aft. Make only small adjustments.',
  };
}

// ============================================================================
// Asymmetric Spinnaker Geometry & Maneuver Math (ZEPHYR 45 coordinate frame)
// ============================================================================

export const SPIN_HATCH = [0, 2.25, 0.9];
export const SPIN_TACK = [0, 2.05, -7.85];
export const SPIN_HEAD = [0, 15.6, -1.25];
export const SPIN_CLEW_DEFAULT = [-6.2, 3.25, -0.55];

const mix = (a, b, t) => a + (b - a) * t;
const smooth = (x) => {
  const p = clamp(x, 0, 1);
  return p * p * (3 - 2 * p);
};
const mixPoint = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

export function getGatheredCorners(side = 1) {
  return {
    tack: [-0.15 * side, 2.28, 0.85],
    head: [-0.08 * side, 2.31, 0.96],
    clew: [-0.23 * side, 2.28, 1.07],
    tackOut: 0,
    headUp: 0,
    clewOut: 0,
  };
}

function tackTransfer(from, to, t, side) {
  const p = mixPoint(from, to, t);
  p[0] -= side * 1.35 * Math.sin(Math.PI * t);
  return p;
}

export function getRestClew(side = 1, sheetPct = 55) {
  const t = clamp((sheetPct - 55) / 45, -1, 1);
  return [-side * (6.2 + t * 1.3), 3.25 + t * 0.5, -0.55 - t * 2.15];
}

/**
 * 8-second hoist sequence:
 * 0.00 - 0.25: Tack pulls out to bowsprit tip around leeward side
 * 0.25 - 0.75: Head hoists up to masthead
 * 0.75 - 1.00: Clew eases out to trim position
 */
export function computeHoistPose(
  progress,
  side = 1,
  clew = getRestClew(side),
  from = getGatheredCorners(side)
) {
  const p = clamp(progress, 0, 1);
  const tackOut = smooth(p / 0.25);
  const headUp = smooth((p - 0.25) / 0.5);
  const clewOut = smooth((p - 0.75) / 0.25);
  return {
    tack: tackTransfer(from.tack, SPIN_TACK, tackOut, side),
    head: mixPoint(from.head, SPIN_HEAD, headUp),
    clew: mixPoint(from.clew, clew, clewOut),
    tackOut: mix(from.tackOut, 1, tackOut),
    headUp: mix(from.headUp, 1, headUp),
    clewOut: mix(from.clewOut, 1, clewOut),
    phase:
      p === 0
        ? 'stowed'
        : p < 0.25
        ? 'tack'
        : p < 0.75
        ? 'head'
        : p < 1
        ? 'clew'
        : 'set',
  };
}

/**
 * Douse sequence:
 * 0.00 - 0.25: Clew pulls in to hatch
 * 0.25 - 0.50: Tack returns from bowsprit
 * 0.50 - 1.00: Head lowers into mid-cabin hatch
 */
export function computeDousePose(
  progress,
  side = 1,
  clew = getRestClew(side),
  from = computeHoistPose(1, side, clew)
) {
  const p = clamp(progress, 0, 1);
  const clewIn = smooth(p / 0.25);
  const tackIn = smooth((p - 0.25) / 0.25);
  const headDown = smooth((p - 0.5) / 0.5);
  const deck = getGatheredCorners(side);
  return {
    clew: mixPoint(from.clew, deck.clew, clewIn),
    tack: tackTransfer(from.tack, deck.tack, tackIn, side),
    head: mixPoint(from.head, deck.head, headDown),
    clewOut: from.clewOut * (1 - clewIn),
    tackOut: from.tackOut * (1 - tackIn),
    headUp: from.headUp * (1 - headDown),
    phase:
      p === 0
        ? 'set'
        : p < 0.25
        ? 'clew'
        : p < 0.5
        ? 'tack'
        : p < 1
        ? 'head'
        : 'stowed',
  };
}

export function forestayZ(height) {
  return mix(-6.4, -1.25, (height - 1.85) / (15.6 - 1.85));
}

export function spinnakerLuffZ(height) {
  const v = clamp((height - SPIN_TACK[1]) / (SPIN_HEAD[1] - SPIN_TACK[1]), 0, 1);
  return mix(SPIN_TACK[2], SPIN_HEAD[2], v) - 1.65 * Math.sin(Math.PI * v);
}

export function spinnakerAdvice(twa, windSpeed) {
  const a = Math.abs(wrap180(twa));
  if (windSpeed < 3) {
    return {
      id: 'calm',
      label: '風力微弱，難以充滿', labelEn: 'Too little wind to fill',
      text: '建議先將真風風速設在 8–14 kn，再練習升起與調整球帆。', textEn: 'Set the true wind to 8–14 knots before practising the hoist and trim.',
      power: 0,
    };
  }
  if (a < 90) {
    return {
      id: 'upwind',
      label: '目前適合收起球帆', labelEn: 'Keep the kite stowed',
      text: '此款不對稱球帆用於順風側航行；迎風或近迎風時應改用前帆。', textEn: 'This asymmetric kite is for downwind angles. Use the jib upwind and on a close reach.',
      power: 0.1,
    };
  }
  if (windSpeed > 18) {
    return {
      id: 'strong',
      label: '風力超出練習建議範圍', labelEn: 'Above the practice wind range',
      text: '強風下球帆負荷高，建議先練習收球帆；實船需依帆具風限與海況判斷。', textEn: 'Kite loads are high in strong wind. Practise the douse and respect the sail limits at sea.',
      power: 0.55,
    };
  }
  if (a > 165) {
    return {
      id: 'deep',
      label: '過於接近正順風', labelEn: 'Too deep downwind',
      text: '主帆容易遮擋氣流，可略迎風至側順風（約 125°–150°），讓球帆保持飽滿。', textEn: 'The main blankets the kite. Head up to a broad reach, about 125°–150°, to keep it full.',
      power: 0.65,
    };
  }
  if (a < 105) {
    return {
      id: 'reach',
      label: '偏緊的側風角度', labelEn: 'Tight reaching angle',
      text: '留意側傾與前緣捲曲；建議略為落風至側順風以獲得更平順的球帆推力。', textEn: 'Watch heel and luff curl. Bear away to a broad reach for smoother kite power.',
      power: 0.72,
    };
  }
  return {
    id: 'practice',
    label: '適合練習不對稱球帆', labelEn: 'Good kite practice angle',
    text: '將球帆繚繩放到迎風前緣微微內捲，再輕微收回使帆面重新充滿。', textEn: 'Ease the kite sheet until the luff curls slightly, then trim back in to refill it.',
    power: 1,
  };
}

export function spinnakerTrim(sheetPct = 55) {
  if (sheetPct > 70) {
    return {
      id: 'luff',
      label: '繚繩放較多，前緣輕捲', labelEn: 'Sheet eased, luff curling',
      quality: clamp(1 - (sheetPct - 65) / 50, 0.25, 1),
    };
  }
  if (sheetPct < 40) {
    return {
      id: 'stall',
      label: '繚繩偏緊，可稍放出', labelEn: 'Sheet tight, ease a little',
      quality: clamp(1 - (45 - sheetPct) / 70, 0.4, 1),
    };
  }
  return { id: 'flow', label: '帆形飽滿順暢', labelEn: 'Full and flowing', quality: 1 };
}

/**
 * Inside vs Outside jibe trajectory for the spinnaker clew.
 * Inside passes between forestay (z ~ -6.4) and spinnaker luff (z ~ -7.85..).
 * Outside sweeps forward ahead of the spinnaker luff (centerZ = -11.4).
 */
export function computeClewJibePath(
  progress,
  route = 'inside',
  side = 1,
  startClew = getRestClew(side)
) {
  const p = clamp(progress, 0, 1);
  const s = Math.sin(Math.PI * p);
  const width = Math.abs(startClew[0]);
  const centerZ = route === 'outside' ? -11.4 : -7.05;
  return [
    -side * width * Math.cos(Math.PI * p) * (route === 'outside' ? 1 + 0.22 * s : 1),
    startClew[1] + 0.25 * s,
    mix(startClew[2], centerZ, s),
  ];
}

/**
 * Parametric surface point [x, y, z] for the asymmetric spinnaker mesh.
 */
export function sampleSpinnakerSurface(
  u,
  v,
  clew = SPIN_CLEW_DEFAULT,
  side = 1,
  fullness = 1,
  hoist = 1,
  time = 0,
  pose = computeHoistPose(hoist, side, clew)
) {
  const head = pose.head;
  const tack = pose.tack;
  const activeClew = pose.clew;
  const effectiveFull = fullness * pose.clewOut;
  const s = Math.sin(Math.PI * v);
  const foot = 1 - v;

  const lx = mix(tack[0], head[0], v) - side * 1.75 * s * effectiveFull;
  const ly = mix(tack[1], head[1], v);
  const lz = mix(tack[2], head[2], v) - 1.65 * s * pose.clewOut;

  const rx = mix(activeClew[0], head[0], v) - side * 3.3 * s * effectiveFull;
  const ry = mix(activeClew[1], head[1], v);
  const rz = mix(activeClew[2], head[2], v) + 0.95 * s * pose.clewOut;

  let x = mix(lx, rx, u) - side * 1.55 * Math.sin(Math.PI * u) * foot * effectiveFull;
  let y = mix(ly, ry, u) - 0.34 * Math.sin(Math.PI * u) * foot * pose.clewOut;
  let z = mix(lz, rz, u) - 0.52 * Math.sin(Math.PI * u) * foot * effectiveFull;

  // Luff flutter when unloaded
  x += Math.sin(time * 9 + v * 29 + u * 7) * 0.13 * Math.sin(Math.PI * u) * s * (1 - effectiveFull);
  // Cloth folds while clew is still gathered
  x += Math.sin(u * Math.PI * 12) * 0.1 * s * (1 - pose.clewOut);

  return [x, y, z];
}

/**
 * Compute hydrodynamic rudder-drag braking factor from rudder deflection (deg) and turn rate (deg/s).
 * Small rudder angles (<= 4 deg) have zero penalty so normal cruising remains smooth;
 * large deflections / hard-over turns induce nonlinear foil drag and stall braking.
 */
export function computeRudderDrag(rudderAngleDeg = 0, turnRateDegPerSec = 0) {
  const absAngle = Math.abs(rudderAngleDeg || 0);
  const absTurn = Math.abs(turnRateDegPerSec || 0);
  const effectiveDeg = clamp(Math.max(absAngle, absTurn * 0.75), 0, 50);
  const excess = Math.max(0, effectiveDeg - 4);
  const norm = excess / 36;
  const dragPenalty = clamp(0.42 * norm * norm + 0.06 * norm, 0, 0.52);
  const rudderDragFactor = clamp(1 - dragPenalty, 0.48, 1);
  const rudderBrakePct = Math.round((1 - rudderDragFactor) * 100);
  return {
    rudderDragFactor,
    rudderBrakePct,
    effectiveRudderDeg: effectiveDeg,
  };
}

/**
 * Evaluate full teaching telemetry, sail trim quality, heel, target speed, and force components.
 */
export function evaluateSailingState(s) {
  const twa = wrap180(s.windFrom - s.heading);
  const awa = computeApparentWind(s.windSpeed, s.windFrom, s.heading, s.speed);
  const point = getPointOfSail(twa);
  const ideal = getRecommendedTrim(awa.angle);
  const main = clamp(s.main + s.traveller, 0, 85);
  const kiteActive = !!s.spinnaker || (s.spinHoist ?? 0) > 0;
  const spin = kiteActive ? (s.spinFill ?? computeHoistPose(s.spinHoist ?? 1).clewOut) : 0;
  const spinAdv = spinnakerAdvice(twa, s.windSpeed);
  const spinTr = spinnakerTrim(s.spinSheet ?? 55);

  // Lazy jib sheet tensioned against the working sheet twists the jib.
  const lazyPull = twa >= 0 ? (s.jibSheetStbd ?? 10) : (s.jibSheetPort ?? 10);
  const lazyExcess = Math.max(0, lazyPull - 35);
  const diff =
    0.55 * Math.abs(main - ideal.main) +
    0.45 * (kiteActive ? (1 - spinTr.quality) * 75 : Math.abs(s.jib - ideal.jib)) +
    lazyExcess * 0.55;

  // Rigging Console: line positions shape the sails and set working area.
  const halyardF = clamp((s.mainHalyard ?? 100) / 100, 0, 1);
  const furlF = clamp((s.jibFurl ?? 100) / 100, 0, 1);
  const vang = s.vang ?? 50;
  const outhaul = s.outhaul ?? 50;
  const cunningham = s.cunningham ?? 40;
  const camberEff = clamp(s.camber + (50 - outhaul) * 0.06 + (40 - cunningham) * 0.025, 4, 20);
  const twistEff = clamp(s.twist + (50 - vang) * (0.1 + (main / 85) * 0.14), 0, 32);
  const draftPos = clamp(0.46 - (cunningham - 40) * 0.0016 + (outhaul - 50) * 0.0006, 0.34, 0.56);
  const reefShape = s.reef > 0 ? 0.82 + 0.18 * clamp((s[`reefClew${s.reef}`] ?? 70) / 100, 0, 1) : 1;
  const mainArea = halyardF * (1 - 0.1 * s.reef) * reefShape;
  const jibArea = kiteActive ? 0 : furlF * (0.92 + 0.08 * furlF);
  const quality = clamp(
    (1 - diff / 75) * (0.5 + 0.5 * halyardF) * (kiteActive ? 1 : 0.9 + 0.1 * furlF),
    0.04, 1
  );

  const absTwa = Math.abs(twa);
  const noGo = absTwa < 40;
  const reachFactor = noGo
    ? 0
    : (0.57 + 0.43 * Math.sin(absTwa * DEG2RAD)) * clamp((absTwa - 35) / 15, 0, 1);
  const area = clamp(0.62 * mainArea + 0.38 * (kiteActive ? 1 : jibArea), 0, 1.05);
  const heelLoad =
    ((awa.speed ** 2) / 18) *
    Math.abs(Math.sin(awa.angle * DEG2RAD)) *
    area *
    quality *
    (camberEff / 12) *
    (1 - (twistEff - 8) / 80) *
    (1 + spin * 0.15 * spinAdv.power);
  const heel = noGo ? 0 : clamp(heelLoad, 0, 31);
  const excessHeel = Math.max(0, heel - 20);
  const sailDrive = kiteActive ? 0.55 + spin * 1.25 * spinAdv.power * 0.45 : 1;
  const rudderDrag = computeRudderDrag(s.rudderAngle ?? 0, s.turnRate ?? 0);
  const targetSpeed = noGo
    ? 0
    : Math.min(
        8.6,
        Math.min(8.6, s.windSpeed * 0.54) *
          reachFactor *
          quality *
          Math.sqrt(area) *
          (1 - excessHeel * 0.015) *
          sailDrive *
          rudderDrag.rudderDragFactor
      );

  // Normalized aerodynamic forces for 3D Sail Force vector visualization
  const windNorm = clamp(awa.speed / 18, 0, 1.3);
  const sideSign = Math.abs(twa) > 0.5 ? -Math.sign(twa) : 0; // Leeward side (-X on starboard tack)
  const thrust = noGo ? 0 : clamp((targetSpeed / 8.6) * 1.15, 0, 1.25);
  const sideForce = noGo ? 0 : sideSign * clamp((heel / 24) * windNorm, -1.25, 1.25);
  const totalForce = Math.hypot(thrust, sideForce);

  return {
    twa,
    awa,
    point,
    ideal,
    main,
    quality,
    noGo,
    heel,
    targetSpeed,
    rudderDragFactor: rudderDrag.rudderDragFactor,
    rudderBrakePct: rudderDrag.rudderBrakePct,
    spinAdvice: spinAdv,
    spinTrim: spinTr,
    mainStatus: diagnoseTrim(main, ideal.main, awa.angle, noGo),
    jibStatus: lazyExcess > 5 && !kiteActive
      ? { id: 'lazy', label: '雙索互拉', labelEn: 'Both sheets tensioned', text: '閒置側前帆繚繩也拉緊，前帆被扭曲。放鬆閒置側繚繩，只用受力側調帆。', textEn: 'The lazy sheet is also tensioned and twists the jib. Ease it and trim with the working sheet only.' }
      : diagnoseTrim(s.jib, ideal.jib, awa.angle, noGo),
    lazyExcess,
    camberEff,
    twistEff,
    draftPos,
    mainArea,
    jibArea,
    sailArea: area,
    vmg: s.speed * Math.cos(twa * DEG2RAD),
    forces: { thrust, sideForce, totalForce },
  };
}

export { SAILING_NOTES as LESSONS } from './sailing-notes.js';
