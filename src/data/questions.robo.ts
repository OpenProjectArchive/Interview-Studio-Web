import type { Question } from "../types";

/** 로보틱스 · 제어. 실물이 움직이는 분야라 면접도 "시뮬에서만 됐나"를 집요하게 확인한다. */
export const ROBO_QUESTIONS: Question[] = [
  {
    id: "rb-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "시뮬레이션에서는 되는데 실물에서는 안 됐던 경험을 말해 주세요. 원인이 무엇이었나요?",
      en: "Tell me about something that worked in simulation and failed on hardware. What was the cause?",
    },
    asks: {
      ko: "sim-to-real 간극을 말로만 아는지, 직접 뚫어 본 적이 있는지. 로보틱스 면접에서 가장 변별력이 큰 질문입니다.",
      en: "Whether the sim-to-real gap is a phrase to you or something you have actually fought. The single most discriminating question in a robotics interview.",
    },
    frame: {
      ko: "원인을 한 층 더 내려가서 지목합니다. 접촉 모델이 달랐는지, 액추에이터 지연과 백래시를 모델에 안 넣었는지, 센서 노이즈 분포가 달랐는지, 아니면 제어 주기가 실제로는 일정하지 않았는지. 그다음 무엇으로 좁혔는지 말합니다. 실기에서 로그를 뜨고 시뮬에 같은 입력을 넣어 궤적을 겹쳐 봤다는 식의 구체적인 절차. 마지막으로 해결책이 일반적인 것(도메인 랜덤화, 시스템 식별, 모델 보정)인지 임시방편이었는지 솔직히 구분합니다.",
      en: "Name the cause one level down: a different contact model, actuator latency and backlash left out of the model, a different sensor-noise distribution, or a control loop that was not actually isochronous. Then say how you narrowed it: logged the real run, replayed the same inputs in sim, overlaid the trajectories. Finally be honest about whether the fix generalised (domain randomisation, system identification, model calibration) or was a patch.",
    },
    trap: {
      ko: "\"도메인 랜덤화를 했습니다\"로 끝내는 답. 무엇을, 어느 범위로, 왜 그 범위로 흔들었는지가 빠지면 들은 말을 옮긴 것으로 읽힙니다.",
      en: "Ending at \"we used domain randomisation.\" Without what you randomised, over what range, and why that range, it reads as repeating something you heard.",
    },
    probes: [
      { ko: "그 간극을 미리 알 방법이 있었을까요?", en: "Could you have predicted that gap in advance?" },
      { ko: "시뮬레이터를 직접 고쳤나요?", en: "Did you modify the simulator itself?" },
    ],
  },
  {
    id: "rb-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "이 작업에 강화학습을 쓸지 고전 제어를 쓸지 어떻게 정하나요?",
      en: "How do you decide between reinforcement learning and classical control for a task?",
    },
    asks: {
      ko: "유행을 따라가는지, 문제의 성질을 보고 고르는지.",
      en: "Whether you follow the fashion or pick from the structure of the problem.",
    },
    frame: {
      ko: "기준을 세 가지로 내립니다. 첫째, 동역학 모델이 충분히 정확한가. 정확하면 MPC가 거의 항상 더 싸고 검증 가능합니다. 둘째, 접촉이 풍부하고 불연속적인가. 접촉 스케줄을 사람이 설계하기 어려우면 학습이 유리합니다. 셋째, 안전 보장이 필요한가. 필요하면 학습 정책을 쓰더라도 바깥에 제약 기반 안전 필터를 둡니다. 실제 답은 보통 하나를 고르는 게 아니라 계층을 나눈 것입니다. 상위는 학습, 하위는 임피던스 제어처럼.",
      en: "Reduce it to three tests. One: is the dynamics model accurate enough — if yes, MPC is almost always cheaper and verifiable. Two: is the task contact-rich and discontinuous — if the contact schedule is hard to hand-design, learning wins. Three: do you need safety guarantees — if so, wrap even a learned policy in a constraint-based safety filter. The honest answer is usually not one or the other but a hierarchy: learned on top, impedance control underneath.",
    },
    probes: [{ ko: "안전 필터는 어떻게 구성하나요?", en: "How would you build that safety filter?" }],
  },
  {
    id: "rb-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "PID로 충분하지 않은 상황은 언제인가요?",
      en: "When is PID not enough?",
    },
    asks: {
      ko: "기초를 실제로 이해하는지. 로보틱스에서 이 질문을 못 넘기면 뒤가 다 흔들립니다.",
      en: "Whether the basics are real. Fumbling this one undermines everything after it.",
    },
    frame: {
      ko: "한계를 구조적으로 말합니다. PID는 단일 입출력에 선형 근사를 전제합니다. 그래서 (1) 강하게 결합된 다입력 시스템, (2) 중력·마찰처럼 상태에 따라 변하는 비선형 항, (3) 큰 지연이나 비최소위상 영점, (4) 제약이 지배하는 문제에서 무너집니다. 각각 대안을 하나씩 붙입니다. 피드포워드와 중력 보상, 게인 스케줄링, 스미스 예측기, MPC. 그리고 현장에서는 PID에 피드포워드만 더해도 대부분 해결된다는 점을 덧붙이면 과시하지 않으면서 깊이가 보입니다.",
      en: "State the limits structurally. PID assumes a single-input loop and a linear approximation. So it breaks on (1) strongly coupled MIMO plants, (2) state-dependent nonlinearities like gravity and friction, (3) large delay or non-minimum-phase zeros, and (4) constraint-dominated problems. Attach one remedy each: feedforward and gravity compensation, gain scheduling, a Smith predictor, MPC. Adding that PID plus feedforward solves most of it in practice shows depth without showing off.",
    },
    probes: [{ ko: "적분 와인드업은 어떻게 처리하나요?", en: "How do you handle integral windup?" }],
  },
  {
    id: "rb-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "로봇이 자기 위치를 잃었습니다. 어떻게 진단하나요?",
      en: "The robot has lost track of where it is. How do you diagnose that?",
    },
    asks: {
      ko: "추정 파이프라인을 층으로 보는지. 상태 추정은 고장이 중간 어딘가에서 생깁니다.",
      en: "Whether you see the estimation pipeline in layers. State estimation fails somewhere in the middle.",
    },
    frame: {
      ko: "아래에서 위로 올라갑니다. 센서 자체(타임스탬프가 어긋났는지, 캘리브레이션이 틀어졌는지, 외부 파라미터가 바뀌었는지), 전처리(이상치 제거가 정상 데이터를 버리고 있는지), 융합(공분산이 과신 상태라 관측을 무시하는지), 그리고 환경(특징이 없는 복도, 반복 구조로 인한 루프 클로저 오인). 각 층에서 볼 지표를 하나씩 댑니다. 혁신(innovation) 시퀀스가 흰 잡음인지, NEES가 통계적으로 일관적인지. 이 두 단어를 아는 사람은 거의 바로 통과합니다.",
      en: "Go bottom-up: the sensors themselves (misaligned timestamps, drifted calibration, changed extrinsics), preprocessing (outlier rejection discarding good data), fusion (an overconfident covariance ignoring measurements), and the environment (featureless corridors, repetitive structure causing false loop closures). Name one diagnostic per layer — is the innovation sequence white, is NEES statistically consistent. Candidates who know those two terms usually pass on the spot.",
    },
    probes: [{ ko: "공분산이 과신인지 어떻게 아나요?", en: "How do you tell the covariance is overconfident?" }],
  },
  {
    id: "rb-05",
    track: ["phd"],
    region: ["us"],
    field: ["robo"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "로봇 학습 분야에서 지금 가장 과대평가된 방향은 무엇이라고 보나요?",
      en: "What do you think is the most overrated direction in robot learning right now?",
    },
    asks: {
      ko: "분야를 읽고 있는지, 그리고 유행에 휩쓸리지 않는 자기 판단이 있는지. 지도교수는 이걸 봅니다.",
      en: "Whether you read the field and hold a judgement against the fashion. Advisors are checking exactly this.",
    },
    frame: {
      ko: "공격이 아니라 한계 지적으로 갑니다. 방향 하나를 고르고, 그 방향이 무엇을 잘하는지 먼저 인정한 다음, 측정되지 않고 있는 비용을 짚습니다. 예를 들어 대규모 모방학습이 보여 주는 일반화는 인상적이지만 데이터 수집 비용과 분포 밖 실패의 치명성이 논문에서는 거의 보고되지 않는다는 식. 그리고 본인이라면 그 비용을 어떻게 측정할지 한 문장으로 제안합니다. 판단에 제안이 붙어야 건방짐이 아니라 연구 취향으로 읽힙니다.",
      en: "Go after a limitation, not a target. Pick one direction, first grant what it does well, then name the cost nobody is measuring. For instance: the generalisation large-scale imitation learning shows is real, but data-collection cost and the severity of out-of-distribution failure are almost never reported. Then propose, in one sentence, how you would measure that cost. A judgement with a proposal attached reads as taste, not arrogance.",
    },
  },
  {
    id: "rb-06",
    track: ["job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "실시간 제어 루프에서 지켜야 하는 제약을 코드 수준에서 말해 주세요.",
      en: "What constraints does a real-time control loop impose at the code level?",
    },
    asks: {
      ko: "로봇 소프트웨어를 써 본 적 있는지. 일반 백엔드 습관을 그대로 들고 오면 바로 드러납니다.",
      en: "Whether you have written robot software. Ordinary backend habits show up immediately.",
    },
    frame: {
      ko: "루프 안에서 금지되는 것들을 구체적으로 댑니다. 동적 할당, 락을 잡는 연산, 블로킹 I/O, 로그를 동기로 쓰는 것, 예외 경로가 긴 코드. 그다음 대안을 짝지어 말합니다. 사전 할당된 버퍼, 락프리 링버퍼로 비실시간 스레드에 넘기기, 로그는 별도 스레드에서 플러시, 최악 실행 시간을 측정해 둠. 지터를 어떻게 측정했는지(루프 주기 히스토그램, 데드라인 미스 카운터)까지 말하면 확실합니다.",
      en: "Name what is banned inside the loop: dynamic allocation, anything that takes a lock, blocking I/O, synchronous logging, long exception paths. Pair each with its alternative: preallocated buffers, a lock-free ring buffer handing off to a non-real-time thread, logs flushed elsewhere, worst-case execution time measured. Saying how you measured jitter — a loop-period histogram, a deadline-miss counter — settles it.",
    },
  },
  {
    id: "rb-07",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "로봇 팔이 사람 옆에서 일합니다. 안전을 어떻게 설계하나요?",
      en: "A robot arm works next to a person. How do you design for safety?",
    },
    asks: {
      ko: "안전을 소프트웨어 기능으로 보는지, 계층과 인증의 문제로 보는지.",
      en: "Whether safety is a software feature to you or a question of layers and certification.",
    },
    frame: {
      ko: "계층을 나눕니다. 기구 설계 단계(질량과 속도를 줄여 충돌 에너지 자체를 낮춤, 백드라이버블한 구동), 하드웨어 안전 회로(STO, 이중화된 비상정지, 안전 등급 입출력), 제어 수준(임피던스·어드미턴스 제어로 접촉 시 순응, 토크 한계), 그리고 인지 수준(사람 추적과 속도·거리 감시). 핵심 한 문장을 꼭 넣습니다. 인지 기반 안전은 가장 바깥 층이지 최후의 보루가 아닙니다. 최후의 보루는 인증된 하드웨어입니다. ISO 10218과 ISO/TS 15066을 언급할 수 있으면 언급합니다.",
      en: "Separate the layers: mechanical design (lower mass and speed so collision energy is small, backdrivable actuation), hardware safety circuitry (STO, redundant e-stop, safety-rated I/O), the control level (impedance or admittance control to comply on contact, torque limits), and perception (human tracking with speed-and-separation monitoring). Include one key sentence: perception-based safety is the outermost layer, not the last line of defence — certified hardware is. Cite ISO 10218 and ISO/TS 15066 if you can.",
    },
    trap: {
      ko: "비전 모델이 사람을 보면 멈춘다는 답을 안전 설계로 내놓는 것. 모델이 못 봤을 때를 묻는 꼬리질문이 바로 들어옵니다.",
      en: "Offering \"the vision model stops it when it sees a person\" as the safety design. The follow-up about what happens when the model misses is immediate.",
    },
  },
  {
    id: "rb-08",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "로봇 논문의 실험 결과를 믿을지 판단할 때 무엇을 보나요?",
      en: "What do you look at to decide whether to believe a robotics paper's results?",
    },
    asks: {
      ko: "재현성 감각. 이 분야는 성공률 숫자 하나가 조건에 따라 통째로 달라집니다.",
      en: "A sense of reproducibility. In this field one success-rate number changes entirely with the conditions.",
    },
    frame: {
      ko: "확인할 목록을 댑니다. 시행 횟수와 신뢰구간이 있는지(10회 중 8회는 신뢰구간이 거의 반쪽짜립니다), 초기 조건을 어떻게 뽑았는지, 실패를 어떻게 셌는지, 사람이 중간에 개입했는지, 물체·조명·배치가 학습 때와 겹치는지, 하드웨어가 몇 대였는지, 그리고 영상이 몇 배속인지. 마지막으로 코드와 체크포인트 공개 여부. 이걸 다 말하면 논문을 읽는 사람이 아니라 재현해 본 사람으로 읽힙니다.",
      en: "List what you check: number of trials and confidence intervals (8 of 10 has an interval half as wide as the claim), how initial conditions were sampled, how failures were counted, whether a human intervened, whether objects, lighting and layout overlap with training, how many physical units were used, and what speed the video is at. Finally, code and checkpoint release. Covering that reads as someone who has reproduced papers, not read them.",
    },
  },
  {
    id: "rb-09",
    track: ["job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "센서 융합에서 칼만 필터 대신 다른 방법을 쓸 때는 언제인가요?",
      en: "When would you reach for something other than a Kalman filter in sensor fusion?",
    },
    asks: {
      ko: "도구의 가정을 아는지. 칼만 필터를 만능으로 쓰는 사람인지.",
      en: "Whether you know a tool's assumptions, or treat the Kalman filter as universal.",
    },
    frame: {
      ko: "가정을 먼저 말하고 깨지는 지점을 짚습니다. 선형 모델, 가우시안 노이즈, 단봉 사후분포. 비선형이면 EKF나 UKF로 갈 수 있지만 둘 다 여전히 단봉입니다. 다봉이 되는 순간 — 전역 위치 추정, 데이터 연관이 모호한 경우 — 파티클 필터나 다가설 추적이 필요합니다. 지연된 관측이나 비동기 센서가 많으면 필터링 대신 슬라이딩 윈도우 최적화나 팩터 그래프가 낫습니다. 요즘 SLAM이 필터에서 최적화로 옮겨간 이유를 한 문장으로 붙입니다.",
      en: "State the assumptions, then where they break: linear model, Gaussian noise, unimodal posterior. Nonlinearity gets you to EKF or UKF, but both remain unimodal. The moment the posterior is multimodal — global localisation, ambiguous data association — you need a particle filter or multi-hypothesis tracking. With delayed measurements and many asynchronous sensors, sliding-window optimisation or a factor graph beats filtering. Add one sentence on why SLAM moved from filters to optimisation.",
    },
  },
  {
    id: "rb-10",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["robo"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "로봇을 처음 켰는데 아무 반응이 없습니다. 어떤 순서로 보나요?",
      en: "You power up the robot and nothing responds. In what order do you check?",
    },
    asks: {
      ko: "실제로 장비를 만져 봤는지. 순서가 있으면 만져 본 것이고, 없으면 아닙니다.",
      en: "Whether you have actually handled hardware. Having an order means you have; not having one means you have not.",
    },
    frame: {
      ko: "싼 것부터 봅니다. 전원과 전압, 비상정지가 눌려 있는지, 드라이브가 인에이블 상태인지, 통신 링크(CAN·EtherCAT이 올라왔는지, 노드가 몇 개 보이는지), 펌웨어 버전과 설정이 맞는지, 그리고 소프트웨어 쪽 토픽이 실제로 발행되고 있는지. 각 단계에서 측정으로 확인한다는 점이 중요합니다. 멀티미터, 버스 모니터, 토픽 주파수 확인. '로그를 보겠습니다'보다 '이 지점에서 전압을 재겠습니다'가 훨씬 강합니다.",
      en: "Cheapest first: power and voltage, is the e-stop latched, are the drives enabled, is the bus up (CAN/EtherCAT — how many nodes are visible), do firmware version and configuration match, and is anything actually being published on the software side. What matters is that each step is confirmed by a measurement: multimeter, bus monitor, topic frequency. \"I would measure the voltage here\" is far stronger than \"I would look at the logs.\"",
    },
  },
  {
    id: "rb-11",
    track: ["phd"],
    region: ["us"],
    field: ["robo"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "모방학습이 분포 이동에 취약한 이유를 설명하고, 어떻게 완화하나요?",
      en: "Explain why imitation learning is fragile under distribution shift, and how you mitigate it.",
    },
    asks: {
      ko: "복합 오차(compounding error)를 수식 수준에서 이해하는지.",
      en: "Whether you understand compounding error at the level of the argument, not the slogan.",
    },
    frame: {
      ko: "원인을 정확히 말합니다. 행동 복제는 전문가 상태 분포에서 학습하지만 실행 시에는 자기 정책이 만든 분포에서 작동합니다. 작은 오차가 상태를 분포 밖으로 밀고, 거기서 오차가 더 커지므로 시계열 길이에 대해 이차적으로 누적됩니다. 완화책을 계보로 정리합니다. DAgger처럼 전문가에게 다시 라벨을 받는 것, 노이즈를 섞어 복구 데이터를 모으는 것, 행동 청킹으로 결정 횟수를 줄이는 것, 그리고 오프라인 RL로 가치 정보를 더하는 것. 각각 무엇을 대가로 치르는지(전문가 비용, 데이터 수집 위험, 반응성 저하)까지 말합니다.",
      en: "Name the cause precisely: behaviour cloning trains on the expert's state distribution but runs under its own. Small errors push the state out of distribution, where errors grow, so error accumulates quadratically in horizon. Then organise the remedies as a lineage: re-labelling by the expert as in DAgger, injecting noise to collect recovery data, action chunking to reduce the number of decisions, and adding value information via offline RL. Say what each costs — expert time, risk during collection, reduced reactivity.",
    },
  },
  {
    id: "rb-12",
    track: ["job"],
    region: ["kr"],
    field: ["robo"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "양산 단계에서 로봇 소프트웨어가 연구 단계와 가장 다른 점은 무엇이라고 보나요?",
      en: "What changes most about robot software between research and production?",
    },
    asks: {
      ko: "국내 제조·로봇 기업 면접의 핵심. 연구만 해 본 사람과 제품을 내 본 사람을 가릅니다.",
      en: "Central in Korean manufacturing and robotics interviews: it separates research-only from shipped-product experience.",
    },
    frame: {
      ko: "축을 바꿔서 말합니다. 연구는 최고 성능을, 양산은 최악의 경우와 편차를 봅니다. 그래서 들어오는 것들을 댑니다. 개체 편차를 흡수하는 캘리브레이션 절차, 현장에서 돌릴 수 있는 자가진단, 원격 로그와 OTA 업데이트, 버전 호환성, 부품 단종에 대비한 추상화 계층, 그리고 고장 시 서비스 기사가 읽을 수 있는 에러 코드 체계. 마지막 항목을 말하는 사람은 거의 없습니다. 말하면 기억에 남습니다.",
      en: "Shift the axis: research optimises peak performance, production cares about the worst case and the variance. Then list what that pulls in — a calibration procedure that absorbs unit-to-unit variation, self-diagnostics runnable in the field, remote logging and OTA updates, version compatibility, an abstraction layer against part obsolescence, and an error-code scheme a service technician can read. Almost nobody mentions the last one; mentioning it is memorable.",
    },
  },
  {
    id: "rb-13",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["robo", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "로봇 데이터는 왜 비싼가요? 그 비용을 어떻게 줄이겠습니까?",
      en: "Why is robot data expensive, and how would you reduce that cost?",
    },
    asks: {
      ko: "데이터 중심 접근의 현실 감각. 이 분야에서 데이터는 웹에서 긁어오는 게 아닙니다.",
      en: "A realistic sense of the data-centric view. In this field data is not scraped.",
    },
    frame: {
      ko: "비용의 종류를 나눕니다. 수집 자체(사람이 원격조작해야 하고 실시간보다 빨라질 수 없음), 하드웨어 마모와 고장, 리셋 비용(물체를 다시 놓아야 함), 그리고 라벨이 아니라 '성공 판정' 비용. 줄이는 방법도 종류별로 짝짓습니다. 자동 리셋 설계, 플레이 데이터와 사후 재라벨링, 시뮬레이션과 혼합, 여러 로봇의 데이터를 공유하는 교차 구현 학습, 그리고 사람 영상처럼 값싼 데이터로 표현만 미리 학습하기. 어떤 방법이 어떤 비용을 못 줄이는지도 말합니다.",
      en: "Break the cost down: collection itself (a human teleoperates and it cannot run faster than real time), hardware wear and failure, reset cost (someone replaces the objects), and the cost of judging success rather than labelling. Pair remedies to each: designing for automatic resets, play data with hindsight relabelling, mixing in simulation, cross-embodiment learning that shares data across robots, and pretraining representations on cheap data like human video. Also say which cost each remedy does not touch.",
    },
  },
  {
    id: "rb-14",
    track: ["phd"],
    region: ["us"],
    field: ["robo"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "우리 연구실은 하드웨어를 직접 만듭니다. 손으로 만드는 일에 시간을 쓸 준비가 되어 있나요?",
      en: "This lab builds its own hardware. Are you prepared to spend your time building things by hand?",
    },
    asks: {
      ko: "로보틱스 박사과정의 실제 일상을 알고 지원했는지. 알고리즘만 하고 싶다면 이 연구실은 서로 불행해집니다.",
      en: "Whether you know what a robotics PhD actually looks like day to day. If you only want algorithms, this lab makes both sides unhappy.",
    },
    frame: {
      ko: "솔직하게, 그러나 근거를 대고 답합니다. 직접 만든 경험이 있으면 가장 지저분했던 일을 구체적으로 말합니다. 케이블 하네스를 다시 짰다거나, 3D 프린트 치구를 열 번 고쳤다거나. 경험이 적으면 숨기지 말고 어디까지 해 봤는지 정확히 긋고, 배울 의향과 함께 자기가 기여할 수 있는 축(제어, 추정, 소프트웨어 인프라)을 제시합니다. 로보틱스에서 과장은 입학 후 첫 주에 들통납니다.",
      en: "Answer honestly, with evidence. If you have built things, describe the dirtiest part concretely: rewiring a cable harness, iterating a printed fixture ten times. If your experience is thin, draw the line exactly rather than hiding it, state your willingness to learn, and name the axis you can contribute on now — control, estimation, software infrastructure. In robotics, exaggeration is exposed in the first week.",
    },
  },
];
