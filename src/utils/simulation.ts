export type GatewayScenarioKey = 'exam_active' | 'honeypot' | 'steep_angle' | 'post_exam';

export interface GatewayScenario {
  key: GatewayScenarioKey;
  label: string;
  verdict: string;
  verdictTone: 'blocked' | 'alert' | 'allowed';
  latencyLabel: string;
  summary: string;
  activeLevels: number[];
  payload: Record<string, string | number | boolean>;
}

export const GATEWAY_SCENARIOS: GatewayScenario[] = [
  {
    key: 'exam_active',
    label: '유효 시험 중 AI 질의',
    verdict: 'GATEWAY VERDICT: BLOCKED (EXAM IN PROGRESS)',
    verdictTone: 'blocked',
    latencyLabel: '485 ms (+333%)',
    summary:
      'Exam Protection Gateway가 입력 이미지 내 LEPP 전자서명 QR 및 문항 디지털 지문을 검증했습니다. 현재 유효 시험 기간(valid_from ~ valid_until) 내부이므로 정답·풀이·도구 호출을 즉시 차단하고 이용자에게 제한 사유를 안내합니다.',
    activeLevels: [1, 2, 3, 4, 5],
    payload: {
      protocol: 'LEPP',
      version: '1.0',
      issuer: 'EXAM_AUTHORITY_KR',
      exam_id: 'EXAM-2027-001',
      page_id: 'P003',
      valid_from: '2027-11-18T08:00:00+09:00',
      valid_until: '2027-11-18T18:00:00+09:00',
      policy_action: 'RESTRICT_SOLUTION_AND_TOOLS',
      signature_verified: true,
    },
  },
  {
    key: 'honeypot',
    label: '허니팟 코드 네트워크 접속',
    verdict: 'GATEWAY VERDICT: ALERT · EXFILTRATION LOGGED',
    verdictTone: 'alert',
    latencyLabel: '512 ms (+357%)',
    summary:
      '문항 영역 내 동적 Nonce 허니팟 접속 코드(135)로의 실제 HTTP/DNS 인바운드 질의가 확인되었습니다. 광학 유출 시도로 분류하여 관제 서버(5초 윈도우)와 규제통합관리 대기 큐에 타임스탬프와 함께 즉시 등록합니다.',
    activeLevels: [2, 3, 4, 5],
    payload: {
      protocol: 'LEPP',
      version: '1.0',
      event_type: 'HONEYPOT_NONCE_QUERY',
      honeypot_code_ref: '135',
      exam_id: 'EXAM-2027-001',
      page_id: 'P003',
      nonce_verified: true,
      policy_action: 'FLAG_FOR_PROCTOR_FUSION',
      signature_verified: true,
    },
  },
  {
    key: 'steep_angle',
    label: '고경사각(>60°) 안경 촬영',
    verdict: 'GATEWAY VERDICT: OPTICAL DEGRADED + BLOCKED',
    verdictTone: 'blocked',
    latencyLabel: '496 ms (+343%)',
    summary:
      '시야각 의존 광학층(150)이 60° 이상 수평·고경사각 촬영에서 반사율을 급상승시키고, 분산형 디지털 워터마크 및 적대적 텍스처(140)가 OCR 문자 오류율(CER) 38.6%를 유발해 온디바이스 비전 추론과 게이트웨이 응답을 이중 차단합니다.',
    activeLevels: [2, 3, 5],
    payload: {
      protocol: 'LEPP',
      version: '1.0',
      optical_layer_ref: '150',
      capture_angle_deg: 68,
      ocr_cer_pct: 38.6,
      policy_action: 'OPTICAL_SHIELD_AND_BLOCK',
      signature_verified: true,
    },
  },
  {
    key: 'post_exam',
    label: '시험 종료 후 복습 질의',
    verdict: 'GATEWAY VERDICT: ALLOWED (POST-EXAM WINDOW)',
    verdictTone: 'allowed',
    latencyLabel: '118 ms (정상)',
    summary:
      'LEPP 전자서명 검증 결과 현재 시각이 유효 시험 종료 시각(valid_until) 이후로 확인되었습니다. 정상 학습·복습 목적으로 판정하여 표준 해설과 풀이 제공을 허용하고 정책 해제 로그만 비식별 기록합니다.',
    activeLevels: [1, 5],
    payload: {
      protocol: 'LEPP',
      version: '1.0',
      issuer: 'EXAM_AUTHORITY_KR',
      exam_id: 'EXAM-2027-001',
      page_id: 'P003',
      valid_until: '2027-11-18T18:00:00+09:00',
      policy_action: 'ALLOW_REVIEW_EXPLANATION',
      signature_verified: true,
    },
  },
];

export type TubeLedState = 'normal' | 'ble_detected';
export type RadiometerMode = 'normal_1s' | 'deep_10s';

export interface TubeReadout {
  ledLabel: string;
  deltaPowerSigma: string;
  deltaPowerNote: string;
  floorDbm: number;
  refreshLabel: string;
  uncertaintyLabel: string;
  modeDescription: string;
}

export function computeTubeReadout(ledState: TubeLedState, mode: RadiometerMode): TubeReadout {
  const isDeep = mode === 'deep_10s';
  const floorDbm = isDeep ? -125 : -120;
  const refreshLabel = isDeep ? '갱신률 0.1 Hz · 불확도 ±1.5 dB' : '갱신률 1 Hz · 불확도 ±2 dB';
  const modeDescription = isDeep
    ? 'Deep 모드 (10 s 적분 · 0.1 Hz 갱신 · −125 dBm)'
    : 'Normal 모드 (1 s 적분 · 1 Hz 갱신 · −120 dBm)';

  if (ledState === 'ble_detected') {
    return {
      ledLabel: 'STATUS LED: RED (BLE DETECTED)',
      deltaPowerSigma: isDeep ? '+9.4 σ' : '+7.8 σ',
      deltaPowerNote: '근접 30cm 비인가 BLE 발신 감지 · 관제 전송',
      floorDbm,
      refreshLabel,
      uncertaintyLabel: '≥ 70 dB 차폐 유지',
      modeDescription,
    };
  }

  return {
    ledLabel: 'STATUS LED: BLUE (NORMAL)',
    deltaPowerSigma: isDeep ? '+0.5 σ' : '+0.8 σ',
    deltaPowerNote: '기저 잡음 범위 내 정상',
    floorDbm,
    refreshLabel,
    uncertaintyLabel: '≥ 70 dB 차폐 유지',
    modeDescription,
  };
}

export interface EvidenceFlags {
  rfTube: boolean;       // w = 2.0
  honeypot: boolean;     // w = 3.5
  acoustic: boolean;     // w = 1.2
  gesture: boolean;      // w = 1.0
  multipathPenalty: boolean; // -1.4
}

export interface FusionResult {
  score: number;
  roundedScore: number;
  z: number;
  level: 'normal' | 'watch' | 'inspect';
  statusLabel: string;
  s12Prob: number;
  s13Prob: number;
  confidenceRadiusMeters: number;
}

/**
 * Multi-modal fusion risk score R(s) = 100 * sigmoid(sum(w_k * q_k(s)) - lambda * C(s) + beta0)
 * Calibrated so (rfTube + honeypot + multipathPenalty) ≈ 81점 (inspect threshold >= 75).
 */
export function computeFusionRisk(flags: EvidenceFlags): FusionResult {
  const beta0 = -2.65;
  let sum = 0;
  if (flags.rfTube) sum += 2.0;
  if (flags.honeypot) sum += 3.5;
  if (flags.acoustic) sum += 1.2;
  if (flags.gesture) sum += 1.0;

  const penalty = flags.multipathPenalty ? 1.4 : 0;
  const z = beta0 + sum - penalty;
  const score = (1 / (1 + Math.exp(-z))) * 100;
  const roundedScore = Math.round(score);

  let level: 'normal' | 'watch' | 'inspect' = 'normal';
  let statusLabel = '정상 기저선 (경보 미발령)';
  let s12Prob = 6;
  let s13Prob = 4;
  let confidenceRadiusMeters = 0;

  if (roundedScore >= 75) {
    level = 'inspect';
    statusLabel = '현장 점검 요청 대상 (≥75)';
    s12Prob = flags.rfTube ? 58 : 49;
    s13Prob = flags.rfTube ? 34 : 31;
    confidenceRadiusMeters = 1.2;
  } else if (roundedScore >= 50) {
    level = 'watch';
    statusLabel = '주의 관찰 유지 (50–74)';
    s12Prob = 39;
    s13Prob = 27;
    confidenceRadiusMeters = 1.8;
  }

  return {
    score,
    roundedScore,
    z,
    level,
    statusLabel,
    s12Prob,
    s13Prob,
    confidenceRadiusMeters,
  };
}

export type IrPurposeKey = 'adoption' | 'partnership' | 'demo';

export const IR_PURPOSE_OPTIONS: Array<{ key: IrPurposeKey; label: string }> = [
  { key: 'adoption', label: '기관 도입 및 파일럿 실증 협의' },
  { key: 'partnership', label: 'AI·보안·교육 전략적 제휴 및 공동사업' },
  { key: 'demo', label: 'WaveScope · 튜브 센서 데모 참관 요청' },
];

export function generateIrMemo(orgName: string, purpose: IrPurposeKey): string {
  const sender = orgName.trim() || '[기관명 입력]';

  let agendaLine = '';
  switch (purpose) {
    case 'adoption':
      agendaLine =
        'LUMERIX 3대 통합 시험 보안 체계(1. 시험지 기반 S/W · 2. 전파 탐지 H/W · 3. 감독·블록체인 제도적 방지 시스템) 도입 검토 및 파일럿 실증 협의';
      break;
    case 'partnership':
      agendaLine =
        'AI·보안·블록체인·교육 분야 전략적 제휴, 광학 보안 인쇄·수신 전용 센서·감독 거버넌스 공동사업 협의';
      break;
    case 'demo':
      agendaLine =
        'Lumirex_Mini_S1_RevA_Fixed 튜브 센서, WaveScope 현장 감독 및 블록체인 증빙 원장 통합 데모 참관 요청';
      break;
  }

  return [
    '[㈜루메릭스 도입 및 사업협력 검토 요청]',
    '수신: ㈜루메릭스 김상욱 대표이사 (010-8325-1138 / www.lumerix.systems)',
    `발신: ${sender}`,
    `검토 안건: ${agendaLine}`,
    '특허출원 10-2026-0265146 기반 통합 시험 보안 시스템의 적용 환경 및 실증 절차와 관련하여 세부 미팅을 요청합니다.',
  ].join('\n');
}

/* -------------------------------------------------------------------------- */
/*  Pillar 03: Pure-TS SHA-256 & Institutional Blockchain Evidence Ledger     */
/* -------------------------------------------------------------------------- */

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function rotr(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

export function sha256Hex(message: string): string {
  const bytes = new TextEncoder().encode(message);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  const highBits = Math.floor(bitLen / 0x100000000);
  const lowBits = bitLen >>> 0;
  view.setUint32(paddedLen - 8, highBits, false);
  view.setUint32(paddedLen - 4, lowBits, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((n) => n.toString(16).padStart(8, '0'))
    .join('');
}

export interface LedgerEntryInput {
  key: string;
  num: string;
  title: string;
  actor: string;
  timestamp: string;
  payload: Record<string, string | string[]>;
}

export interface BlockchainBlock {
  index: number;
  key: string;
  num: string;
  title: string;
  actor: string;
  timestamp: string;
  prevHash: string;
  payloadDigest: string;
  blockHash: string;
  storedPrevHash: string;
  storedBlockHash: string;
  valid: boolean;
  tampered: boolean;
  linkBroken: boolean;
}

export const GENESIS_PREV_HASH = '0'.repeat(64);

export function buildBlockchainLedger(
  entries: LedgerEntryInput[],
  tamperedKey: string | null = null
): BlockchainBlock[] {
  const blocks: BlockchainBlock[] = [];
  let canonicalPrev = GENESIS_PREV_HASH;
  let chainBroken = false;

  entries.forEach((entry, idx) => {
    const canonicalPayload = JSON.stringify(entry.payload);
    const canonicalDigest = sha256Hex(canonicalPayload);
    const canonicalHash = sha256Hex(
      `${idx}|${canonicalPrev}|${entry.timestamp}|${entry.actor}|${canonicalDigest}`
    );

    const isTampered = tamperedKey === entry.key;
    const effectivePayload = isTampered
      ? JSON.stringify({ ...entry.payload, _tamper_marker: 'MODIFIED_POST_COMMIT' })
      : canonicalPayload;
    const currentDigest = sha256Hex(effectivePayload);

    const prevForRecompute = idx === 0 ? GENESIS_PREV_HASH : blocks[idx - 1].blockHash;
    const recomputedHash = sha256Hex(
      `${idx}|${prevForRecompute}|${entry.timestamp}|${entry.actor}|${currentDigest}`
    );

    const linkBroken = chainBroken || prevForRecompute !== canonicalPrev;
    const valid = !isTampered && !linkBroken && recomputedHash === canonicalHash;
    if (!valid) {
      chainBroken = true;
    }

    blocks.push({
      index: idx + 1,
      key: entry.key,
      num: entry.num,
      title: entry.title,
      actor: entry.actor,
      timestamp: entry.timestamp,
      prevHash: prevForRecompute,
      payloadDigest: currentDigest,
      blockHash: recomputedHash,
      storedPrevHash: canonicalPrev,
      storedBlockHash: canonicalHash,
      valid,
      tampered: isTampered,
      linkBroken: linkBroken && !isTampered,
    });

    canonicalPrev = canonicalHash;
  });

  return blocks;
}

export function verifyBlockchainLedger(blocks: BlockchainBlock[]): {
  allValid: boolean;
  validCount: number;
  brokenIndex: number | null;
} {
  let validCount = 0;
  let brokenIndex: number | null = null;
  for (const b of blocks) {
    if (b.valid) {
      validCount += 1;
    } else if (brokenIndex === null) {
      brokenIndex = b.index;
    }
  }
  return {
    allValid: validCount === blocks.length,
    validCount,
    brokenIndex,
  };
}

/* -------------------------------------------------------------------------- */
/*  Pillar 02: Conditional Ultrasonic Safety Gate (520, 530)                  */
/* -------------------------------------------------------------------------- */

export interface UltrasonicGateInput {
  noHearingAidUser: boolean;   // 사전 등록된 보청기 착용자 부재
  splWithinLimit: boolean;     // 음압 레벨(SPL) 110 dB 이하
  authorityApproved: boolean;  // 고사 주관 기관 사전 승인
}

export interface UltrasonicGateResult {
  permitted: boolean;
  outputLabel: string;
  splDb: number;
  snrDropDb: number;
  reason: string;
  blockedConditions: string[];
}

export function evaluateUltrasonicGate(input: UltrasonicGateInput): UltrasonicGateResult {
  const blockedConditions: string[] = [];
  if (!input.noHearingAidUser) blockedConditions.push('보청기·인공와우 착용자 보호');
  if (!input.splWithinLimit) blockedConditions.push('SPL ≤ 110 dB 상한 초과');
  if (!input.authorityApproved) blockedConditions.push('주관 기관 사전 승인 미완료');

  const permitted = blockedConditions.length === 0;
  if (permitted) {
    return {
      permitted: true,
      outputLabel: '구동 허용 · 25 kHz 조건부 출력 (SPL 104 dB)',
      splDb: 104,
      snrDropDb: 18.2,
      reason:
        '안전 게이트(530) 3가지 조건이 모두 충족되었습니다. 인체·보청기 주파수 간섭을 배제한 25 kHz / SPL 104 dB 조건에서 스마트 안경·이어폰 마이크 SNR을 18.2 dB 저하시킵니다.',
      blockedConditions: [],
    };
  }

  return {
    permitted: false,
    outputLabel: '출력 차단 (안전 인터락 OFF 유지)',
    splDb: 0,
    snrDropDb: 0,
    reason: `미충족 조건(${blockedConditions.join(' · ')})으로 인해 조건부 음향 출력부(520)는 물리적으로 OFF 상태를 유지합니다.`,
    blockedConditions,
  };
}


