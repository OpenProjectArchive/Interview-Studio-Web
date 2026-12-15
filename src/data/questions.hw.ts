import type { Question } from "../types";

/** 하드웨어 · 임베디드 · 반도체. 국내 대기업 면접 비중이 큰 분야라 기초 확인 질문이 많다. */
export const HW_QUESTIONS: Question[] = [
  {
    id: "hw-01",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "인터럽트 핸들러 안에서 하면 안 되는 일은 무엇인가요?",
      en: "What must you not do inside an interrupt handler?",
    },
    asks: {
      ko: "임베디드 기초. 이 질문에서 막히면 나머지를 들을 이유가 없어집니다.",
      en: "Embedded fundamentals. Stumble here and there is no reason to hear the rest.",
    },
    frame: {
      ko: "금지 항목과 이유를 짝지어 말합니다. 블로킹이나 대기(스케줄러가 없거나 컨텍스트가 없어서 교착), 동적 할당(힙 락과 비결정적 시간), 긴 연산(다른 인터럽트의 지연 증가), 재진입 불가 함수 호출(printf 같은 것), 그리고 뮤텍스 획득. 그다음 올바른 구조를 말합니다. 핸들러에서는 하드웨어 플래그만 지우고 최소한의 데이터만 버퍼에 넣은 뒤 하위 절반 — 태스크나 워크큐 — 으로 넘깁니다. volatile과 메모리 배리어가 왜 필요한지, 그리고 volatile이 원자성을 주지 않는다는 점을 덧붙이면 확실합니다.",
      en: "Pair each prohibition with its reason: blocking or waiting (no scheduler, no context — deadlock), dynamic allocation (heap locks, non-deterministic time), long computation (added latency for other interrupts), non-reentrant calls such as printf, and taking a mutex. Then give the correct shape: the handler clears the hardware flag, pushes minimal data into a buffer, and defers to a bottom half — a task or work queue. Explaining why volatile and memory barriers are needed, and that volatile does not give atomicity, settles it.",
    },
    probes: [
      { ko: "공유 변수를 어떻게 보호하나요?", en: "How do you protect a shared variable there?" },
    ],
  },
  {
    id: "hw-02",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw"],
    cat: "craft",
    diff: 1,
    q: {
      ko: "보드가 간헐적으로 리셋됩니다. 어떻게 추적하나요?",
      en: "A board resets intermittently. How do you track that down?",
    },
    asks: {
      ko: "간헐적 고장을 다뤄 봤는지. 임베디드에서 가장 비싼 문제이고, 접근법이 전부입니다.",
      en: "Whether you have chased an intermittent fault — the most expensive class of bug in embedded, where approach is everything.",
    },
    frame: {
      ko: "먼저 리셋 원인을 하드웨어가 알려 준다는 점을 씁니다. 리셋 원인 레지스터를 읽어 워치독인지, 브라운아웃인지, 외부 리셋인지, 소프트웨어 리셋인지 구분합니다. 여기서 범위가 네 갈래로 줄어듭니다. 워치독이면 어느 태스크가 굶었는지 추적하고, 브라운아웃이면 전원을 의심합니다. 부하 전환 시 전압 강하를 오실로스코프로 보고, 디커플링 커패시터와 전류 피크를 확인합니다. 그다음 재현을 돕는 조건을 찾습니다. 온도, 무선 송신 타이밍, 모터 기동. 마지막으로 로그를 남기는 방법을 말합니다. 리셋 전 상태를 비휘발 영역이나 보존 RAM에 기록해 두기.",
      en: "Start from the fact that the hardware tells you: read the reset-cause register to separate watchdog, brown-out, external reset and software reset. That cuts the space to four. For watchdog, trace which task starved; for brown-out, suspect power — scope the rail during load transitions and check decoupling and current peaks. Then look for conditions that aid reproduction: temperature, radio transmit timing, motor start-up. Finally say how you keep evidence: write pre-reset state into non-volatile or retained RAM.",
    },
  },
  {
    id: "hw-03",
    track: ["job"],
    region: ["kr"],
    field: ["hw"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "셋업 타임과 홀드 타임을 설명하고, 위반하면 무엇이 생기는지 말해 주세요.",
      en: "Explain setup and hold time, and what happens when they are violated.",
    },
    asks: {
      ko: "디지털 설계 기초. 국내 반도체 기업 면접에서 거의 반드시 나오고, 정의를 정확히 말해야 합니다.",
      en: "Digital design fundamentals. Near-certain in Korean semiconductor interviews, and the definitions must be exact.",
    },
    frame: {
      ko: "기준을 클럭 에지로 잡고 말합니다. 셋업은 에지 이전에 데이터가 안정해 있어야 하는 시간, 홀드는 에지 이후에 유지되어야 하는 시간. 위반하면 플립플롭이 메타스테이블 상태에 들어가 출력이 정해지지 않은 채 한동안 머물고, 그 값이 하류 논리로 퍼지면 회로가 비일관적인 상태를 봅니다. 그다음 실무로 넘어갑니다. 셋업 위반은 느리게 해서 고치고(주파수 하향, 로직 깊이 축소, 파이프라인 추가) 홀드 위반은 지연을 넣어 고칩니다. 비동기 신호를 받을 때는 2단 또는 3단 동기화기를 쓰고, MTBF 개념으로 몇 단이 필요한지 정한다는 점까지 말하면 좋습니다.",
      en: "Anchor on the clock edge: setup is how long data must be stable before it, hold is how long it must stay after it. A violation drives the flip-flop metastable — the output sits undefined for a while, and if that propagates, downstream logic sees an inconsistent state. Then the practice: setup violations are fixed by slowing down (lower frequency, less logic depth, added pipelining) and hold violations by adding delay. Add that asynchronous inputs get a two- or three-stage synchroniser, with the number of stages chosen from an MTBF target.",
    },
  },
  {
    id: "hw-04",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "전력 소모를 줄여야 합니다. 어디부터 보나요?",
      en: "You need to cut power consumption. Where do you start?",
    },
    asks: {
      ko: "전력을 측정으로 접근하는지 감으로 접근하는지. 배터리 제품에서는 이게 제품의 성패입니다.",
      en: "Whether power is a measurement problem or a hunch to you. On battery products it decides the product.",
    },
    frame: {
      ko: "먼저 측정한다고 말합니다. 평균 전류가 아니라 시간에 따른 전류 파형을 봐야 하고, 대부분의 소모는 짧은 피크와 긴 저전력 구간의 비율에서 결정됩니다. 그다음 구조적으로 나눕니다. 동적 전력(전압 제곱과 주파수에 비례하므로 전압 스케일링이 가장 효과가 큽니다), 정적 누설(공정과 온도, 그리고 쓰지 않는 블록의 전원을 끊었는지), 그리고 주변장치와 무선(라디오가 켜져 있는 시간, 센서 샘플링 주기). 실무 순서는 보통 깨어 있는 시간을 줄이는 것이 클럭을 낮추는 것보다 먼저입니다. 그 이유를 한 문장으로 말하면 깊이가 보입니다.",
      en: "Say you measure first: not average current but the current waveform over time, since the budget is usually set by the ratio of short peaks to long low-power stretches. Then split it structurally: dynamic power (proportional to V² and frequency, so voltage scaling buys the most), static leakage (process and temperature, and whether unused blocks are power-gated), and peripherals and radio (time the radio is on, sensor sampling period). In practice, reducing awake time comes before lowering the clock — saying why in one sentence shows depth.",
    },
  },
  {
    id: "hw-05",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "펌웨어 업데이트를 안전하게 만들려면 무엇이 필요한가요?",
      en: "What does a safe firmware update need?",
    },
    asks: {
      ko: "현장에 나간 장비를 다뤄 봤는지. 벽돌이 된 기기 한 대의 비용을 아는 사람인지.",
      en: "Whether you have shipped devices into the field and know what one bricked unit costs.",
    },
    frame: {
      ko: "실패를 전제로 설계한다는 점을 축으로 삼습니다. 전원이 업데이트 중간에 끊겨도 복구되어야 하므로 이중 뱅크(A/B) 구조와 원자적 전환, 전환 후 자가 검증과 실패 시 자동 롤백, 이미지 서명 검증과 롤백 방지 카운터, 그리고 부트로더 자체는 가능하면 갱신하지 않거나 별도 절차로 다룹니다. 그다음 운영 쪽을 말합니다. 단계적 배포와 중단 기준, 기기별 버전 보고, 그리고 네트워크가 나쁜 환경에서의 재개 가능한 전송. 마지막으로 가장 중요한 한 줄. 롤백 경로를 실제로 테스트해 보지 않으면 없는 것과 같습니다.",
      en: "Make design-for-failure the axis. Power can be lost mid-update, so: dual-bank (A/B) images with an atomic switch, self-test after switching with automatic rollback on failure, signature verification plus an anti-rollback counter, and leaving the bootloader itself unupdated or behind a separate procedure. Then the operational side: staged rollout with abort criteria, per-device version reporting, and resumable transfer over poor links. Close with the line that matters: a rollback path you have not actually exercised does not exist.",
    },
  },
  {
    id: "hw-06",
    track: ["job"],
    region: ["kr"],
    field: ["hw"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "수율이 떨어졌습니다. 어떻게 원인을 찾아가나요?",
      en: "Yield has dropped. How do you find the cause?",
    },
    asks: {
      ko: "반도체·제조 공정 직군의 핵심 질문. 데이터와 공정 지식을 잇는 능력을 봅니다.",
      en: "The core question for semiconductor and process roles: can you connect data to process knowledge.",
    },
    frame: {
      ko: "분해로 시작합니다. 언제부터인지(변곡점을 찾아 설비·레시피·자재 변경 이력과 겹쳐 봅니다), 어디인지(웨이퍼 맵 패턴 — 가장자리 집중인지, 중심 대칭인지, 특정 다이 위치인지가 원인을 크게 좁힙니다), 무엇인지(불량 모드별 분류와 전기적 특성 분포의 변화). 그다음 설비·챔버·로트 단위로 커미널리티 분석을 돌려 공통 인자를 찾습니다. 상관이 나와도 인과가 아니라는 점을 짚고, 분할 로트 실험으로 확인한다고 말합니다. 측정 시스템 자체(계측 장비 드리프트, 검사 기준 변경)를 먼저 의심하는 사람은 현장 경험이 있는 것으로 읽힙니다.",
      en: "Start by decomposing: when (find the inflection and overlay it with equipment, recipe and material change history), where (the wafer-map signature — edge-concentrated, radially symmetric, or a specific die location — narrows the cause a great deal), and what (failure-mode classification and shifts in electrical parameter distributions). Then run commonality analysis across tools, chambers and lots to find the shared factor. Note that correlation is not cause and say you confirm with a split-lot experiment. Suspecting the measurement system first — metrology drift, a changed inspection criterion — reads as fab experience.",
    },
  },
  {
    id: "hw-07",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw", "cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "캐시가 성능에 미치는 영향을 코드 수준에서 설명해 주세요.",
      en: "Explain how caches affect performance at the level of your code.",
    },
    asks: {
      ko: "하드웨어와 소프트웨어 사이를 오갈 수 있는지. 고성능 코드를 짜는 자리에서는 필수입니다.",
      en: "Whether you can move between hardware and software. Required wherever performance matters.",
    },
    frame: {
      ko: "구체적인 현상으로 말합니다. 배열을 행 우선으로 순회하느냐 열 우선으로 하느냐에 따라 캐시 라인 활용이 달라져 몇 배 차이가 나고, 구조체 배열과 배열 구조체의 선택이 같은 이유로 성능을 가릅니다. 멀티스레드에서는 거짓 공유 — 서로 다른 스레드가 같은 캐시 라인의 다른 변수를 쓰는 것 — 가 조용히 성능을 깎습니다. 그다음 측정으로 넘어갑니다. 캐시 미스율과 분기 예측 실패를 성능 카운터로 확인하고, 추측 대신 프로파일로 판단합니다. 프리페처가 어떤 접근 패턴을 잡아 주는지까지 말하면 수준이 드러납니다.",
      en: "Speak in concrete effects: traversing an array row-major versus column-major changes cache-line utilisation and can differ by several times; array-of-structs versus struct-of-arrays splits performance for the same reason. In multithreaded code, false sharing — different threads writing different variables on one cache line — quietly destroys scaling. Then move to measurement: read miss rate and branch mispredictions from performance counters and judge by profile rather than guess. Saying which access patterns the prefetcher can follow shows the level.",
    },
  },
  {
    id: "hw-08",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "테스트하기 어려운 하드웨어 위에서 펌웨어를 어떻게 검증하나요?",
      en: "How do you test firmware when the hardware is hard to test on?",
    },
    asks: {
      ko: "검증 설계 능력. 실기가 부족한 환경에서 품질을 어떻게 만드는지 봅니다.",
      en: "Verification design: how you build quality when physical units are scarce.",
    },
    frame: {
      ko: "계층을 나눕니다. 하드웨어 접근을 얇은 추상화 계층 뒤로 몰아 두면 로직 대부분은 호스트에서 단위 테스트가 가능합니다. 그 위에 레지스터 수준 모형이나 하드웨어-인-더-루프 장비를 둡니다. 그다음 실기에서만 확인할 수 있는 것을 목록화합니다. 타이밍, 전기적 특성, 온도와 노이즈, 그리고 실제 센서의 이상 거동. 이것들은 자동화된 회귀 시험대로 묶어 야간에 돌립니다. 마지막으로 현장 데이터도 검증의 일부라고 말합니다. 고장 통계와 로그를 다시 테스트 케이스로 옮기는 경로.",
      en: "Separate the layers. Push hardware access behind a thin abstraction and most of the logic becomes unit-testable on the host. Above that, a register-level model or hardware-in-the-loop rig. Then list what only real units can tell you: timing, electrical behaviour, temperature and noise, and the misbehaviour of actual sensors — bundle those into an automated regression bench that runs overnight. Finally, call field data part of verification: a path that turns failure statistics and logs back into test cases.",
    },
  },
  {
    id: "hw-09",
    track: ["job"],
    region: ["kr"],
    field: ["hw"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "신호 무결성 문제를 겪어 본 적이 있나요? 어떻게 해결했나요?",
      en: "Have you dealt with a signal-integrity problem? How did you resolve it?",
    },
    asks: {
      ko: "회로를 실제로 디버깅해 봤는지. 교과서 지식과 측정 경험을 가릅니다.",
      en: "Whether you have really debugged a board. It separates textbook knowledge from measurement.",
    },
    frame: {
      ko: "증상에서 출발해 측정으로 갑니다. 간헐적 데이터 오류, 특정 길이의 케이블에서만 발생, 주변 장치가 동작할 때만 발생 같은 단서. 그다음 확인한 것을 말합니다. 오실로스코프로 상승 시간과 링잉, 아이 다이어그램, 종단 저항의 유무와 값, 임피던스 불연속(비아, 커넥터, 스터브), 리턴 경로가 끊긴 그라운드 플레인, 그리고 크로스토크가 의심되는 인접 배선. 해결도 층으로 말합니다. 종단 추가, 슬루 레이트 제한, 레이아웃 수정, 차동 신호로 전환, 아니면 속도를 낮추는 타협. 어떤 대가를 치렀는지 말하는 답이 신뢰를 줍니다.",
      en: "Start from symptoms and move to measurement: intermittent data errors, only with a cable of a certain length, only while another peripheral is active. Then say what you checked — rise time and ringing on a scope, an eye diagram, whether termination exists and at what value, impedance discontinuities (vias, connectors, stubs), a ground plane with a broken return path, and adjacent traces for crosstalk. Give the fixes as layers too: adding termination, limiting slew rate, changing layout, moving to differential signalling, or trading speed down. Saying what the fix cost is what makes it credible.",
    },
  },
  {
    id: "hw-10",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hw", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "모델을 엣지 장치에 올려야 합니다. 무엇부터 정하나요?",
      en: "You have to put a model on an edge device. What do you settle first?",
    },
    asks: {
      ko: "하드웨어 제약 아래에서 ML을 다룰 수 있는지. 온디바이스 AI 직군의 핵심 질문입니다.",
      en: "Whether you can do ML under hardware constraints. The core question for on-device AI roles.",
    },
    frame: {
      ko: "예산을 먼저 정한다고 말합니다. 지연 시간 목표, 메모리(가중치뿐 아니라 활성값 피크), 전력, 그리고 열. 이 네 개가 모델 선택의 공간을 결정합니다. 그다음 수단을 비용과 함께 댑니다. 양자화(정수 8비트는 보통 안전하지만 활성 분포가 넓은 층은 정확도가 떨어지므로 층별 처리와 보정 데이터가 필요), 프루닝(구조적이지 않으면 실제 속도 이득이 없습니다), 지식 증류, 그리고 아예 더 작은 구조로 재설계. 마지막으로 하드웨어가 실제로 지원하는 연산을 확인해야 한다는 점을 짚습니다. 가속기가 특정 연산을 지원하지 않으면 그 층에서 CPU로 떨어지며 이득이 사라집니다.",
      en: "Say you fix the budget first: latency target, memory (weights plus peak activations), power, and thermals. Those four define the space of admissible models. Then list the levers with their costs: quantisation (int8 is usually safe, but layers with wide activation ranges lose accuracy, so per-layer treatment and calibration data are needed), pruning (no real speedup unless it is structured), distillation, and simply redesigning smaller. Finally stress checking what the hardware actually supports — an unsupported op drops that layer back to the CPU and the gain evaporates.",
    },
  },
  {
    id: "hw-11",
    track: ["job"],
    region: ["kr"],
    field: ["hw"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "양산 직전에 결함을 발견했습니다. 어떻게 하시겠습니까?",
      en: "You find a defect right before mass production. What do you do?",
    },
    asks: {
      ko: "국내 제조 기업 면접의 전형. 비용과 품질 사이에서 어떻게 판단하고 누구에게 보고하는지를 봅니다.",
      en: "A standard in Korean manufacturing interviews: how you judge between cost and quality, and whom you tell.",
    },
    frame: {
      ko: "판단 순서를 보여 줍니다. 먼저 사실을 확정합니다. 재현되는가, 발생률이 얼마인가, 어떤 조건에서 생기는가. 그다음 영향을 분류합니다. 안전 관련인가, 기능 상실인가, 외관인가. 안전이면 논의 대상이 아니고 즉시 보고하고 멈춥니다. 그다음 선택지를 비용과 함께 올립니다. 일정 연기, 소프트웨어 우회, 선별 출하, 부분 리콜 대비. 그리고 결정권자가 판단할 수 있도록 정보를 정리하는 것이 본인 역할이라는 점을 분명히 합니다. 끝으로 실제 경험이 있으면 결말과 사후 조치(원인 분석, 공정 검사 항목 추가)를 말합니다.",
      en: "Show the order of judgement. Establish the facts first: does it reproduce, at what rate, under what conditions. Then classify the impact: safety, loss of function, or cosmetic. If safety, it is not a discussion — report and stop immediately. Then put the options up with their costs: delay, a software workaround, screened shipment, preparing for a partial recall. Be explicit that your job is to organise the information so the decision owner can decide. If you have lived it, close with how it ended and what followed — root-cause analysis, a new in-process inspection.",
    },
  },
  {
    id: "hw-12",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw", "cs"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "DMA를 쓸 때 조심해야 하는 것은 무엇인가요?",
      en: "What do you have to be careful about when using DMA?",
    },
    asks: {
      ko: "메모리 일관성과 하드웨어 동작을 함께 볼 수 있는지. 실제로 써 본 사람만 아는 함정이 있습니다.",
      en: "Whether you see memory coherence and hardware behaviour together. The traps are known only to people who have used it.",
    },
    frame: {
      ko: "함정을 구체적으로 댑니다. 캐시 일관성(DMA가 쓴 메모리를 CPU가 캐시에서 읽으면 오래된 값을 봅니다. 전송 전후로 캐시를 무효화·플러시해야 하고, 버퍼가 캐시 라인 경계에 정렬되지 않으면 인접 데이터까지 깨집니다), 물리 주소와 가상 주소의 구분, 버퍼가 전송 중에 이동하거나 해제되지 않도록 고정하는 것, 그리고 완료 인터럽트와 실제 메모리 가시성의 순서. 더블 버퍼링이나 순환 버퍼로 오버런을 막는 구조, 그리고 전송 오류 처리까지 말합니다. 캐시 라인 정렬을 언급하는 사람은 드물고, 언급하면 바로 신뢰를 얻습니다.",
      en: "Name the traps concretely: cache coherence — the CPU reading DMA-written memory from cache sees stale data, so you invalidate and flush around transfers, and if the buffer is not cache-line aligned you corrupt neighbouring data; the distinction between physical and virtual addresses; pinning the buffer so it is neither moved nor freed mid-transfer; and the ordering between the completion interrupt and actual memory visibility. Add the structure that prevents overrun — double or circular buffering — and error handling. Few candidates mention cache-line alignment; those who do earn trust immediately.",
    },
  },
  {
    id: "hw-13",
    track: ["phd"],
    region: ["us"],
    field: ["hw"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "무어의 법칙이 느려진 뒤 컴퓨팅 성능은 어디에서 나온다고 보나요?",
      en: "With Moore's law slowing, where do you think performance comes from now?",
    },
    asks: {
      ko: "분야의 큰 흐름을 읽는지. 컴퓨터 구조나 반도체 박사과정에서 연구 방향과 직결됩니다.",
      en: "Whether you read the field's arc. In architecture or device PhDs it maps directly onto research direction.",
    },
    frame: {
      ko: "축을 나눠 말합니다. 특화(도메인 특화 가속기와 데이터 흐름 구조), 집적 방식(칩렛과 이종 집적, 선단 패키징, 3D 적층), 메모리 쪽(대역폭과 데이터 이동이 연산보다 비싸졌다는 사실, 근접 메모리 연산), 소프트웨어와 하드웨어의 공동 설계(컴파일러와 수치 형식), 그리고 전력·열이 실질적 상한이라는 점. 그다음 본인이 흥미로워하는 축을 하나 고르고, 그 축에서 지금 풀리지 않은 문제를 하나 말합니다. 흐름만 읊는 답과 자기 질문이 있는 답은 여기서 갈립니다.",
      en: "Split the axes: specialisation (domain-specific accelerators and dataflow architectures), integration (chiplets and heterogeneous integration, advanced packaging, 3D stacking), memory (the fact that bandwidth and data movement now cost more than compute, and near-memory processing), hardware-software co-design (compilers and numeric formats), and power and thermals as the real ceiling. Then pick the axis that interests you and name one open problem on it. Reciting the trends and having a question of your own part ways exactly here.",
    },
  },
  {
    id: "hw-14",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hw"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "데이터시트에 없는 동작을 발견했습니다. 어떻게 확인하고 어떻게 대응하나요?",
      en: "You find behaviour the datasheet does not document. How do you confirm it and what do you do?",
    },
    asks: {
      ko: "불확실성 아래에서 일하는 방식. 하드웨어 일은 문서가 틀려 있는 경우가 흔합니다.",
      en: "How you work under uncertainty. In hardware the documentation is often simply wrong.",
    },
    frame: {
      ko: "확인 절차부터 말합니다. 최소 재현 코드를 만들어 다른 보드와 다른 개체에서도 나오는지 보고(개체 문제인지 설계 문제인지), 에라타 문서와 리비전을 확인하고, 다른 온도·전압에서 재현해 봅니다. 그다음 대응을 층으로 말합니다. 우회 코드를 넣되 왜 넣었는지 주석과 테스트로 고정하고, 제조사 FAE에 문의해 공식 답변을 받아 두고(나중에 다른 사람이 같은 함정에 빠지지 않게), 재현 조건을 팀 문서에 남깁니다. 마지막으로 납품 일정과의 균형을 말합니다. 우회는 임시 조치이고 근본 원인이 남아 있다는 점을 기록해 두는 것까지가 일입니다.",
      en: "Start with confirmation: build a minimal reproduction, check whether it appears on other boards and other units (a unit problem or a design problem), read the errata and silicon revision, and retry at other temperatures and voltages. Then layer the response: add the workaround but pin it down with a comment and a test saying why, ask the vendor's FAE and get the answer in writing so the next person does not fall in, and record the reproduction conditions in the team's documentation. Finally, balance against schedule: part of the job is recording that the workaround is temporary and the root cause is still there.",
    },
  },
];
