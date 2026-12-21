export const IMAGE_ASSETS = {
  heroExamHall: '/src/assets/images/hero_exam_security_1797840262754.jpg',
  rfSensor: '/src/assets/images/architecture_rf_sensor_1797840262217.jpg',
  securityPrint: '/assets/aistudio/image_0b615208.png',
  controlCenter: '/src/assets/images/architecture_control_center_1797840264450.jpg',
} as const;

export const VIDEO_ASSETS = {
  systemDemo: '/assets/aistudio/video_J_931dbfe0.mp4',
  systemDemoPoster: '/assets/aistudio/video_J_931dbfe0_poster.jpg',
} as const;

export const PIPELINE_TOPOLOGY = [
  {
    code: '01 · 시험지에 기반한 S/W',
    title: '광학 보안 시험지 · LEPP AI 차단 게이트웨이 · 5중 보호 체계',
    detail:
      '전자서명 QR · 마이크로 코드(130) · OCR 지연 +333% 유도 패턴(140) · 동적 허니팟 접속 코드(135)로 AI 대리 풀이와 유출을 소프트웨어·정책 층에서 차단',
    href: '#pillar-01',
  },
  {
    code: '02 · 전파 탐지에 기반한 H/W',
    title: '차폐 튜브 센서(Lumirex_Mini_S1_RevA_Fixed) · HLD v2.0 방사계 · GPR 융합 측위',
    detail:
      '−120 dBm 극미약 전파 탐지 · 파랑→빨강 LED 표시 · 수신 전용 RF 노드(610a–610d) · 음향 TDOA · 책상 미세탭 · 수동 차폐 FSS(810)',
    href: '#pillar-02a',
  },
  {
    code: '03 · 감독시스템 · 블록체인 제도적 방지',
    title: 'WaveScope 감독체계 · 15초 ACK 승계 · 블록체인 불변 증거 원장',
    detail:
      '현장 확인·사후 정밀 수색 절차(Human-in-the-Loop)와 SHA-256 해시 체인·전자서명 기반 지정 서버 영구 기록으로 제도적 부정시험 방지 확립',
    href: '#pillar-03',
  },
] as const;

export const HERO_METRICS = [
  {
    label: 'HLD v2.0 최소 검출 전력 (1s 적분)',
    value: '−120 dBm',
    caption: 'Deep 10s −125 dBm · 동적 범위 ≥100 dB',
  },
  {
    label: '광학 교란 OCR 연산 지연 유도',
    value: '+333%',
    caption: '112ms → 485ms · 문자 오류율 38.6%',
  },
  {
    label: 'GPR 좌석 후보군 Top-2 적중률',
    value: '89.4%',
    caption: '위치 오차 3.8m → 1.1m 개선',
  },
  {
    label: '감독관 무음 통보 ACK 승계',
    value: '15 sec',
    caption: '미응답 시 차순위 감독관 자동 승계',
  },
  {
    label: '핵심 지식재산권 포트폴리오',
    value: '6 건',
    caption: '10-2026-0265146 모특허 + 5대 주변특허',
  },
] as const;

export const FIVE_LEVEL_PROTECTION = [
  {
    level: 1,
    code: 'LEVEL 1',
    title: '페이지별 전자서명 QR 코드',
    desc: '시험지 단위 식별 및 시험 기간 정책 확인',
    status: '활성',
  },
  {
    level: 2,
    code: 'LEVEL 2',
    title: '문항별 마이크로 코드 (130)',
    desc: '600–1200 dpi 하프톤 도트 · 부분 촬영 시에도 문항 식별',
    status: '활성',
  },
  {
    level: 3,
    code: 'LEVEL 3',
    title: '분산형 디지털 워터마크 · OCR 교란 패턴 (140)',
    desc: 'QR 미포함 영상 식별 보조 및 적대적 텍스처로 CER 38.6% 유도',
    status: '상시 보호',
  },
  {
    level: 4,
    code: 'LEVEL 4',
    title: '문항 특징값(Content Fingerprint) & 동적 허니팟 (135)',
    desc: '동적 Nonce URL 실제 HTTP/DNS 접속 시 광학 유출 이벤트 등록',
    status: '활성',
  },
  {
    level: 5,
    code: 'LEVEL 5',
    title: 'LUMERIX 시험보호 정책 검증',
    desc: '표준 전자서명 검증 후 최종 AI 답변·풀이·도구 호출 제한',
    status: '차단 집행',
  },
] as const;

export const TUBE_MODULES = [
  { id: 'M01', name: 'SHIELD TUBE', spec: 'Al 6061-T6 1.5mm · Ø300×100mm · ≥70 dB' },
  { id: 'M02', name: 'E/H/W ANTENNA', spec: 'E-CH 10M-3G · H-CH 10k-50M · W-CH 0.7-6GHz' },
  { id: 'M03', name: 'PARALLEL LNA', spec: '스위치리스 6채널 병렬 · NF ≤1.2dB · +1.5dB Gain' },
  { id: 'M04', name: 'DICKE + 50Ω REF', spec: '10 kHz SPDT 교대 차동 · PID 항온 ±0.5°C 격리' },
  { id: 'M05', name: 'SQUARE-LAW DET', spec: '제곱법 검파기 + 적분기' },
  { id: 'M06', name: '24-BIT ΣΔ ADC', spec: '1 kSPS DC 프레임화' },
  { id: 'M08', name: 'SFP OPTICAL', spec: '1000BASE-SX 절연' },
] as const;

export const HLD_COMPARISON = [
  {
    item: '수신 코어',
    v1: 'SDR 기반 FFT 스캔',
    v2: '전력 방사계 + 제곱법 검파 뱅크',
  },
  {
    item: '채널 구조',
    v1: '스위치 순차 선택 (−1.5 dB 손실)',
    v2: '6채널 동시 병렬 LNA 뱅크 (손실 0 dB)',
  },
  {
    item: 'ADC / 신호처리',
    v1: '고속 61.44 Msps · STFT/CFAR',
    v2: '24-bit 1 kSPS ΣΔ ADC · Dicke 차분',
  },
  {
    item: '핵심 목표 (TR-03~06)',
    v1: '주파수 분해능 중심',
    v2: '−120 dBm · DR ≥100 dB · 차폐 ≥70 dB',
  },
] as const;

export const HW_DESIGN_PRINCIPLES = [
  {
    code: 'PRINCIPLE 01 · 합법적 수동 관측',
    title: '능동 RF 교란 기본 OFF · 패킷 미복호화',
    desc: '전파법상 불법인 고출력 RF 재밍과 긴급 재난통신(112·119) 마비를 배제하고, Payload 복호화 없는 수신 전용 관측과 수동 전자기 차폐(FSS)를 우선 적용합니다.',
  },
  {
    code: 'PRINCIPLE 02 · 비식별·인체 안전',
    title: '원시 음성 미저장 · 온디바이스 특징량 추출',
    desc: '원시 음성(Raw Audio) 파형을 저장하지 않고 온디바이스 DSP에서 비식별 특징량(MFCC·ZCR·TDOA)만 추출하며, 청각·보청기 안전을 위해 고출력 가청 음향을 배제합니다.',
  },
  {
    code: 'PRINCIPLE 03 · 현장 맞춤형 구성',
    title: '10분 무공사 경량형 ~ 전용 매립형 이원화',
    desc: '임시 교실에 10분 만에 설치되는 이동식 플러그 패키지부터 창호 FSS·책상 압전 센서를 갖춘 고보안 CBT 매립형까지 현장 인프라에 맞춰 유연하게 구성합니다.',
  },
] as const;

export const OPTICAL_DEFENSE_SPECS = [
  {
    ref: '130 · 140',
    title: '600~1200 dpi 하프톤 적대적 노이즈',
    metric: 'CER 4.2% → 38.6% · 112ms → 485ms (+333%)',
    desc: '육안에는 균일한 바탕면으로 보이지만 고해상도 카메라 촬영 시 적대적 섭동과 중복 텍스처가 MobileNetV3 · CRNN · Tiny-OCR 입력 텐서에 유입되어 연산 병목을 유발합니다.',
  },
  {
    ref: '150',
    title: '시야각 의존 광학층 (Micro-Louver · 편광)',
    metric: '법선 15°~45° 투과율 ≥85%',
    desc: '응시자의 정상 독서 시야각에서는 선명한 가독성을 유지하고, 스마트 안경의 수평 근접 저각도 촬영이나 옆 좌석 엿보기 각도에서는 반사율을 높여 문항을 광학 차폐합니다.',
  },
  {
    ref: '160',
    title: '답안지 테두리 전도성 인쇄 패턴부',
    metric: '외부 리더 · 책상 진동 센서 인터페이스',
    desc: '시험지·답안지 테두리에 형성된 전도성·광학 점 접촉부로, 책상 상판 진동 센서와 연동해 응시자 손과 답안지 사이의 비정상적인 접촉 패턴을 포착합니다.',
  },
] as const;

export const HETEROGENEOUS_NODES = [
  {
    ref: 'NODE 610',
    title: '수신 전용 무선 관측 노드 (표준 4-노드)',
    protocols: 'IEEE 802.15.1 (BLE) · 802.11 (Wi-Fi) · 802.15.4 (Zigbee)',
    metric: '오차 3.8m → 1.1m · Top-2 41% → 89.4%',
    desc: '패킷 내용(Payload)을 복호화하지 않고 물리 계층 프리앰블·RSSI·채널·타임스탬프·송출 빈도 메타데이터만 수집해 사전 교정 GPR 기저선 지도와 결합합니다.',
  },
  {
    ref: 'NODE 510 · 520 · 530',
    title: '환경 음향 관측부 및 조건부 초음파 안전 게이트',
    protocols: 'MFCC · 스펙트럼 중심 · ZCR · TDOA (원음 미저장)',
    metric: '25 kHz · SPL 104 dB · SNR 18.2 dB 저하',
    desc: '천장·전후면 무지향성 마이크 어레이가 온디바이스 DSP로 속삭임·골전도 발화 방향을 포착하며, 24~26 kHz 출력부(520)는 3중 안전 게이트(530) 충족 시에만 허용됩니다.',
  },
  {
    ref: 'NODE 710 · 720',
    title: '미세동작 감지용 압전 진동 · 제스처 센서',
    protocols: 'Δt · 반복 간격 표준편차 · 타격 세기 · 진동 감쇄 곡선',
    metric: '1초 이내 균일 3회 모스형 탭 패턴 판별',
    desc: '필기구 마찰·지우개 사용·손목 거치 같은 일상 동작과 스마트 링의 기계적 반복 조작을 구분해 비정상 주기 패턴 감지 시 1차 동작 플래그를 관제 서버로 전달합니다.',
  },
] as const;

export const FSS_ATTENUATION_BANDS = [
  { band: '5G NR (n77/n78)', label: '≥20 dB (설계 목표)', db: 20, measured: false, note: '수동 대역 저지 (Band-stop)' },
  { band: 'LTE (Band 1/3/5/7)', label: '≥20 dB (설계 목표)', db: 20, measured: false, note: '외부 셀룰러 링크 마진 고갈' },
  { band: '2.4 GHz (Wi-Fi / BLE)', label: '24.5 dB (실측 PoC)', db: 24.5, measured: true, note: '일반 창호 0 dB 대비 감쇠' },
  { band: '5.8 GHz (Wi-Fi)', label: '21.8 dB (실측 PoC)', db: 21.8, measured: true, note: '일반 창호 0 dB 대비 감쇠' },
] as const;

export const HW_DEPLOYMENT_COMPARISON = [
  {
    aspect: '적용 대상',
    embedded: '고보안 전용 CBT 센터 등 상시 시험장',
    plugAndPlay: '대학 강의실, 중고교 일반 교실 등 임시 시험장',
  },
  {
    aspect: '주요 하드웨어 구성',
    embedded:
      '보안 인쇄물(100) + RF·음향 노드 + 책상 매립 압전 센서(720) + 창호 수동 FSS 필름(810)',
    plugAndPlay:
      '보안 인쇄물(100) + 교실 네 모퉁이 콘센트형 이동식 RF·음향 일체형 플러그 노드(610) 4대 + 감독관 앱(300)',
  },
  {
    aspect: '구축 및 운영 특징',
    embedded: '물리적 외부 통신 차폐와 미세동작 검증까지 완전 구비',
    plugAndPlay: '별도 공사 없이 10분 내 설치 완료, 시험 전 1회 통로 순회로 기저선 자동 학습',
  },
  {
    aspect: '고려 사항',
    embedded: '초기 시공 비용 및 시설 협의 필요',
    plugAndPlay: '창호 FSS 차폐와 책상 접촉 미세동작 검증 기능 제외',
  },
] as const;

export const HW_POC_BENCHMARKS = [
  {
    module: '광학 보안 인쇄물 (130, 140)',
    metric: 'OCR 문자 오류율 / 평균 추론 지연',
    legacy: 'CER 4.2% / 112 ms',
    lumerix: 'CER 38.6% / 485 ms (+333%)',
  },
  {
    module: '수신 전용 무선 노드 (610)',
    metric: 'BLE 위치 추정 오차 / Top-2 적중률',
    legacy: '평균 3.8 m / 41%',
    lumerix: '평균 1.1 m / 89.4%',
  },
  {
    module: '수동 FSS 차폐 필름 (810)',
    metric: '2.4 GHz / 5.8 GHz 감쇠량',
    legacy: '0 dB / 0 dB',
    lumerix: '24.5 dB / 21.8 dB 감쇠',
  },
  {
    module: '조건부 음향 제어 (520, 530)',
    metric: '25 kHz 초음파 SNR 저하 / 안전성',
    legacy: '가청 경보(시험 방해)',
    lumerix: 'SNR 18.2 dB 저하 / SPL 104 dB 유지',
  },
] as const;

export const FIELD_RESPONSE_STEPS = [
  {
    step: '01',
    phase: 'STEP 01 · 탐지',
    shortTitle: '책상 튜브 BLE 감지 & LED 전환',
    shortSub: '파란 LED → 빨간 LED 전환',
    heading: 'STEP 01. Lumirex_Mini_S1_RevA_Fixed 책상 튜브 BLE 감지 및 LED 전환',
    stateNote: 'LED: BLUE → RED 전환',
    detail:
      '각 수험생 책상 위에 설치된 Lumirex_Mini_S1_RevA_Fixed 차폐 튜브 센서가 30cm 이내 근접 영역에서 비인가 BLE 패킷을 감지하면 상단 정상동작 파란 LED가 즉시 빨간 LED로 전환됩니다. 관제 서버는 수신 전용 무선 노드·허니팟·음향·동작 데이터를 5초 윈도우로 융합해 좌석 후보와 R(s) 점수를 산출하며, 시스템이 단독으로 부정행위를 자동 확정하지 않고 다음 현장 확인 단계로 넘깁니다.',
  },
  {
    step: '02',
    phase: 'STEP 02 · 현장 확인',
    shortTitle: '감독관 통보 & WaveScope 확인·기록',
    shortSub: '15초 ACK 승계 · 근접 전파 실측',
    heading: 'STEP 02. 최근접 감독관 무음 통보 및 WaveScope 근접 전파 실측·기록',
    stateNote: '15초 ACK 대기 · 자동 승계',
    detail:
      '보행 비용 함수(Jᵢ)가 최소인 정감독관 단말기에 무음 햅틱 알림을 전송합니다(15초 미응답 시 차순위 부감독관 자동 승계). 감독관은 WaveScope 앱으로 후보 좌석군(S12·S13) 주변 전파 파형을 직접 확인하고 3대 육안 체크포인트(안경·귓속·손가락) 결과와 전자서명을 기록합니다.',
  },
  {
    step: '03',
    phase: 'STEP 03 · 사후 수색',
    shortTitle: '시험 종료 후 정밀 몸 수색',
    shortSub: '정상 시험 보호 후 정밀 검사',
    heading: 'STEP 03. 정상 응시자 보호 및 시험 종료 후 정밀 몸 수색',
    stateNote: 'Human-in-the-Loop 수색 절차',
    detail:
      '시험 도중 불필요한 소란과 무고 피해 가능성을 방지하기 위해 현장 확인 기록을 보존한 뒤, 시험 종료 직후 감독관 입회 하에 정밀 몸 수색 및 미승인 웨어러블 기기 실물 대조를 수행합니다.',
  },
  {
    step: '04',
    phase: 'STEP 04 · 증거 확보',
    shortTitle: '불법 데이터 및 CCTV 기록 확보',
    shortSub: '규제통합관리 서버 이관 준비',
    heading: 'STEP 04. 4대 현장 증빙 정규화 및 지정 서버 이관 준비',
    stateNote: 'SHA-256 · Ed25519 무결성 봉인',
    detail:
      '확보된 불법 데이터(기기 캐시·허니팟 로그), 공통 시각 동기화부(620) 연동 CCTV 구간 영상, WaveScope 점검 기록 및 정밀 몸 수색 결과 보고서를 단일 암호화 패키지로 묶어 규제통합관리 지정 서버에 영구 보존합니다.',
  },
] as const;

export interface ArchiveRecord {
  key: string;
  num: string;
  title: string;
  subtitle: string;
  badge: string;
  bundleTitle: string;
  actor: string;
  timestamp: string;
  payload: Record<string, string | string[]>;
}

export const ARCHIVE_RECORDS: ArchiveRecord[] = [
  {
    key: 'illegal_data',
    num: '01',
    title: '불법 데이터 (웨어러블·기기 추출 증거)',
    subtitle: '촬영 문항 캐시 · 동적 허니팟 접속 로그 · 송수신 메타데이터',
    badge: '블록 #1 앵커링',
    bundleTitle: '불법 데이터 규제통합관리 변환 패키지',
    actor: 'PROCTOR_01_AND_HONEYPOT_GW',
    timestamp: '2026-12-20T01:47:11Z',
    payload: {
      archive_system: 'LUMERIX_REGULATORY_BLOCKCHAIN_LEDGER',
      target_server: 'DESIGNATED_GOV_EXAM_SERVER_KR',
      bundle_id: 'RIM-2026-1220-S12-001',
      source_category: 'ILLEGAL_DATA_CAPTURE',
      linked_seat_candidate: ['S12', 'S13'],
      tube_sensor_unit: 'Lumirex_Mini_S1_RevA_Fixed',
      contents: [
        'honeypot_nonce_http_request_log',
        'ble_rssi_surge_metadata_stream',
        'seized_device_cached_exam_frames_sha256',
      ],
      proctor_signature: 'SIGNED_ED25519_PROCTOR_01',
      retention_policy: 'PERMANENT_IMMUTABLE_AUDIT_STORE',
    },
  },
  {
    key: 'cctv',
    num: '02',
    title: 'CCTV 기록 (시험장 영상 타임라인)',
    subtitle: '공통 시각 동기화부(620) 연동 구간 영상 및 해시 증빙',
    badge: '블록 #2 체인 연결',
    bundleTitle: '시험장 CCTV 타임라인 동기화 패키지',
    actor: 'COMMON_CLOCK_620_PTP',
    timestamp: '2026-12-20T01:47:14Z',
    payload: {
      archive_system: 'LUMERIX_REGULATORY_BLOCKCHAIN_LEDGER',
      target_server: 'DESIGNATED_GOV_EXAM_SERVER_KR',
      bundle_id: 'RIM-2026-1220-S12-002',
      source_category: 'CCTV_TIMELINE_SEGMENT',
      time_sync_module: 'COMMON_CLOCK_620_PTP',
      linked_seat_candidate: ['S12', 'S13'],
      window_utc: '2026-12-20T01:42:10Z ~ 01:47:10Z',
      contents: [
        'front_angle_clip_sha256',
        'rear_angle_clip_sha256',
        'ntp_ptp_offset_certificate',
      ],
      proctor_signature: 'SIGNED_ED25519_PROCTOR_01',
      retention_policy: 'PERMANENT_IMMUTABLE_AUDIT_STORE',
    },
  },
  {
    key: 'wavescope',
    num: '03',
    title: '감독관 WaveScope 점검 기록',
    subtitle: '근접 전파 실측 파형 · 3대 체크포인트 · 15초 ACK 및 승계 이력',
    badge: '블록 #3 서명 결합',
    bundleTitle: 'WaveScope 현장 점검 및 ACK 승계 로그',
    actor: 'PROCTOR_01_PRIMARY_APP',
    timestamp: '2026-12-20T01:48:02Z',
    payload: {
      archive_system: 'LUMERIX_REGULATORY_BLOCKCHAIN_LEDGER',
      target_server: 'DESIGNATED_GOV_EXAM_SERVER_KR',
      bundle_id: 'RIM-2026-1220-S12-003',
      source_category: 'WAVESCOPE_FIELD_INSPECTION',
      assigned_proctor: 'PROCTOR_01_PRIMARY',
      ack_latency_sec: '8.4s (handover_threshold: 15s)',
      contents: [
        'nearfield_ble_radiometer_snapshot',
        'three_point_visual_check_result',
        'proctor_dispatch_cost_ji_trace',
      ],
      proctor_signature: 'SIGNED_ED25519_PROCTOR_01',
      retention_policy: 'PERMANENT_IMMUTABLE_AUDIT_STORE',
    },
  },
  {
    key: 'body_search',
    num: '04',
    title: '정밀 몸 수색 결과 보고서',
    subtitle: '시험 종료 후 확인된 미승인 기기 실물 대조 및 감독관 최종 소견',
    badge: '블록 #4 최종 봉인',
    bundleTitle: '사후 정밀 수색 및 최종 확인 보고서',
    actor: 'SUPERVISOR_CHAIN_MULTISIG',
    timestamp: '2026-12-20T02:15:40Z',
    payload: {
      archive_system: 'LUMERIX_REGULATORY_BLOCKCHAIN_LEDGER',
      target_server: 'DESIGNATED_GOV_EXAM_SERVER_KR',
      bundle_id: 'RIM-2026-1220-S12-004',
      source_category: 'POST_EXAM_SEARCH_REPORT',
      linked_seat_candidate: ['S12'],
      contents: [
        'prohibited_device_serial_inventory',
        'witness_confirmation_timestamp',
        'final_authority_review_opinion',
      ],
      proctor_signature: 'SIGNED_ED25519_SUPERVISOR_CHAIN',
      retention_policy: 'PERMANENT_IMMUTABLE_AUDIT_STORE',
    },
  },
];

export const INSTITUTIONAL_GOVERNANCE_RULES = [
  {
    code: 'GOVERNANCE 01 · 인간 개입형 감독',
    title: '자동 적발 금지 · 감독관 다중 서명 확정',
    desc: '센서나 AI가 단독으로 부정행위를 확정하지 않으며, WaveScope 근접 실측과 시험 종료 후 입회 수색을 거쳐 감독 책임자 서명이 결합되어야 사건 기록이 승격됩니다.',
  },
  {
    code: 'GOVERNANCE 02 · 블록체인 무결성 봉인',
    title: 'SHA-256 해시 체인 · 사후 위·변조 원천 차단',
    desc: '불법 데이터·CCTV·WaveScope 점검 로그·수색 보고서 4대 증빙의 해시값을 이전 블록과 연쇄 결합해 기관 내부 또는 외부에서의 사후 조작·누락 시도를 즉시 검출합니다.',
  },
  {
    code: 'GOVERNANCE 03 · 법적 증거 능력·이의심사',
    title: '공통 시각 동기화 · 지정 기관 서버 영구 보존',
    desc: '정상 시험 중 원음·패킷 내용 저장을 배제하면서도, 확정 사건은 공통 시각 동기화부(620) 타임스탬프와 블록체인 증명서를 동반 보존해 공정한 소명·이의심사 절차를 지원합니다.',
  },
] as const;

export const DEPLOYMENT_TABLE = [
  {
    model: '경량형 Plug-and-Play 모델',
    target: '일반 학교 교실 · 민간 자격시험장',
    composition: '보안 인쇄물(100) + 이동식 RF/음향 일체형 노드 4대 + 감독관 스마트폰 WaveScope 앱',
    feature:
      '시설 공사 없이 10분 이내 구축 · 사전 워크스루(Walk-through) 캘리브레이션으로 통로·배경 전파 자동 학습',
  },
  {
    model: '고보안 전용 센터 모델',
    target: '국가시험 · 고보안 CBT 시험센터',
    composition:
      'Lumirex_Mini_S1_RevA_Fixed 책상 튜브 + 책상 압전 센서(720) + 창호 수동 FSS(810) + 독립 안전 통신 경로(830) + 규제통합관리 지정 서버',
    feature: '−120 dBm 극미약 전파 탐지 + 전파 차폐(≥20 dB) + 재난안전망 바이패스 백홀 완비',
  },
] as const;

export const SURROUNDING_PATENTS = [
  {
    code: 'SURROUNDING PATENT 01 · 주변특허 1',
    title: '광학 보안 인쇄물 · 동적 허니팟 AI 교란',
    desc: '600–1200 dpi 마이크로 코드, OCR 연산 지연 패턴(140), 시야각 의존 광학층(150) 및 동적 Nonce 허니팟 접속 코드(135) 기반 유출 탐지',
  },
  {
    code: 'SURROUNDING PATENT 02 · 주변특허 2',
    title: '차폐 튜브 극미약 전파 방사계 탐지',
    desc: 'Ø300×100mm 차폐 튜브(Lumirex_Mini_S1_RevA_Fixed), 병렬 LNA 뱅크, Dicke 스위치·항온 기준 부하를 통한 −120 dBm급 강도 측정',
  },
  {
    code: 'SURROUNDING PATENT 03 · 주변특허 3',
    title: '수신 전용 무선 관측 및 GPR 좌석 측위',
    desc: '패킷 페이로드 복호화 없는 RSSI 메타데이터 수집, 백색 목록 기저선 차감 및 가우시안 프로세스 회귀(GPR) 95% 신뢰 타원 산출',
  },
  {
    code: 'SURROUNDING PATENT 04 · 주변특허 4',
    title: '비침습 음향 · 미세 탭 동작 상관 융합',
    desc: '원음 미저장 온디바이스 DSP(MFCC/TDOA), 책상 압전·답안지 전도성 탭 주기성 검출 및 수동 FSS(810) 전파 차폐·안전 백홀(830)',
  },
  {
    code: 'SURROUNDING PATENT 05 · 주변특허 5',
    title: '감독관 기동 배정 · 15초 승계 · 블록체인 증빙 관리',
    desc: '보행 경로 비용 함수(Jᵢ) 기반 최근접 감독관 무음 통보, 15초 ACK 타임아웃 자동 승계 및 WaveScope 점검·수색 결과의 블록체인 불변 원장·규제통합관리',
  },
] as const;

export const LEADERSHIP = [
  {
    role: 'CHIEF EXECUTIVE OFFICER',
    name: '김상욱 대표이사',
    bio: '고려대 법학과 졸업, 국가정보원 부이사관 퇴직(산업기술보호 전담). 국가 보안·공공 신뢰 인프라 총괄.',
  },
  {
    role: 'HEAD OF TECHNOLOGY',
    name: '김봉겸 기술총괄',
    bio: 'UC Berkeley 물리학과 합격/E-Commerce 수료, San Jose State 공학 석사. 실리콘밸리 IBM/Corning JV 반도체·광통신 엔지니어 및 한국광통신㈜ 대표이사 역임, 미국 APEL Holdings 공동창업.',
  },
  {
    role: 'CHIEF TECHNOLOGY OFFICER',
    name: '임중권 CTO',
    bio: '경북대 컴퓨터공학 학/석사. 삼보정보통신 연구소 선임연구원, 유너스테크놀러지 연구소 부장, 나우테스테크놀러지 총괄 대표이사.',
  },
] as const;

export const US_PARTNER = {
  eyebrow: 'US STRATEGIC PARTNER · 미국 델라웨어 법인',
  name: 'APEL Holdings, LLC',
  description:
    '스탠포드 AI(Symbolics) 수석 졸업 Kjetil Larsen 공동창업(미국 델라웨어 법인, www.apel.llc). AIOS 정책 실행·AEGIS 감사 무결성·NOD 기관 연결 기술 협력.',
  domain: 'www.apel.llc',
} as const;
