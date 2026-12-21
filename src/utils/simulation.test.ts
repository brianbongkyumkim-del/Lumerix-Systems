import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTubeReadout,
  computeFusionRisk,
  generateIrMemo,
  GATEWAY_SCENARIOS,
  sha256Hex,
  buildBlockchainLedger,
  verifyBlockchainLedger,
  evaluateUltrasonicGate,
} from './simulation';

test('tube readout switches LED state and integration floor accurately', () => {
  const normal = computeTubeReadout('normal', 'normal_1s');
  assert.equal(normal.floorDbm, -120);
  assert.match(normal.ledLabel, /BLUE/);

  const deepRed = computeTubeReadout('ble_detected', 'deep_10s');
  assert.equal(deepRed.floorDbm, -125);
  assert.match(deepRed.ledLabel, /RED/);
});

test('multi-modal fusion risk matches S12 = 81점 calibration with RF + honeypot + penalty', () => {
  const res = computeFusionRisk({
    rfTube: true,
    honeypot: true,
    acoustic: false,
    gesture: false,
    multipathPenalty: true,
  });
  assert.equal(res.roundedScore, 81);
  assert.equal(res.level, 'inspect');
  assert.equal(res.s12Prob, 58);
  assert.equal(res.s13Prob, 34);
});

test('single RF tube event without honeypot stays below inspect threshold', () => {
  const single = computeFusionRisk({
    rfTube: true,
    honeypot: false,
    acoustic: false,
    gesture: false,
    multipathPenalty: true,
  });
  assert.ok(single.roundedScore < 50, `Expected < 50, got ${single.roundedScore}`);
  assert.equal(single.level, 'normal');
});

test('gateway scenarios cover all 4 states with valid LEPP payloads', () => {
  assert.equal(GATEWAY_SCENARIOS.length, 4);
  const blocked = GATEWAY_SCENARIOS.find((s) => s.key === 'exam_active');
  const allowed = GATEWAY_SCENARIOS.find((s) => s.key === 'post_exam');
  assert.equal(blocked?.verdictTone, 'blocked');
  assert.equal(allowed?.verdictTone, 'allowed');
});

test('generateIrMemo formats adoption and demo requests cleanly', () => {
  const emptyMemo = generateIrMemo('  ', 'adoption');
  assert.match(emptyMemo, /발신: \[기관명 입력\]/);
  assert.match(emptyMemo, /10-2026-0265146/);

  const filled = generateIrMemo('한국교육평가원', 'demo');
  assert.match(filled, /발신: 한국교육평가원/);
  assert.match(filled, /Lumirex_Mini_S1_RevA_Fixed/);
});

test('sha256Hex matches standard NIST vector and blockchain ledger detects tamper cascade', () => {
  assert.equal(
    sha256Hex('abc'),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
  );

  const entries = [
    {
      key: 'illegal_data',
      num: '01',
      title: '불법 데이터',
      actor: 'PROCTOR_01',
      timestamp: '2026-12-20T01:47:11Z',
      payload: { source: 'illegal_data' },
    },
    {
      key: 'cctv',
      num: '02',
      title: 'CCTV 기록',
      actor: 'COMMON_CLOCK_620',
      timestamp: '2026-12-20T01:47:14Z',
      payload: { source: 'cctv' },
    },
    {
      key: 'wavescope',
      num: '03',
      title: 'WaveScope 기록',
      actor: 'PROCTOR_01',
      timestamp: '2026-12-20T01:48:02Z',
      payload: { source: 'wavescope' },
    },
  ];

  const intact = buildBlockchainLedger(entries, null);
  const intactSummary = verifyBlockchainLedger(intact);
  assert.equal(intactSummary.allValid, true);
  assert.equal(intactSummary.validCount, 3);
  assert.equal(intactSummary.brokenIndex, null);

  const tampered = buildBlockchainLedger(entries, 'cctv');
  const tamperedSummary = verifyBlockchainLedger(tampered);
  assert.equal(tamperedSummary.allValid, false);
  assert.equal(tamperedSummary.validCount, 1);
  assert.equal(tamperedSummary.brokenIndex, 2);
  assert.equal(tampered[1].tampered, true);
  assert.equal(tampered[2].linkBroken, true);
});

test('evaluateUltrasonicGate permits 25kHz output only when all 3 safety interlocks are met', () => {
  const blocked = evaluateUltrasonicGate({
    noHearingAidUser: true,
    splWithinLimit: true,
    authorityApproved: false,
  });
  assert.equal(blocked.permitted, false);
  assert.equal(blocked.splDb, 0);
  assert.equal(blocked.snrDropDb, 0);
  assert.equal(blocked.blockedConditions.length, 1);

  const permitted = evaluateUltrasonicGate({
    noHearingAidUser: true,
    splWithinLimit: true,
    authorityApproved: true,
  });
  assert.equal(permitted.permitted, true);
  assert.equal(permitted.splDb, 104);
  assert.equal(permitted.snrDropDb, 18.2);
});


