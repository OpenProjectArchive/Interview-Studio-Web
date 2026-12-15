import type { Question } from "../types";

/** 신경과학 · 생체신호 전공 심층. EEG/MEG/fMRI, BCI, 생체신호 디코딩 쪽 면접에서 실제로 나오는 질문들. */
export const NEURO_QUESTIONS: Question[] = [
  {
    id: "n-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "EEG 전처리 파이프라인을 처음부터 끝까지 설명하고, 각 단계를 왜 넣었는지 근거를 대 주세요.",
      en: "Walk me through your EEG preprocessing pipeline, and justify each step.",
    },
    asks: {
      ko: "남의 파이프라인을 복사해 쓰는 사람인지, 각 단계의 효과와 부작용을 아는 사람인지. 생체신호 면접의 기본 관문입니다.",
      en: "Whether you copied someone's pipeline or know what each step does and costs. The basic gate in any biosignal interview.",
    },
    frame: {
      ko: "순서와 함께 '왜 그 순서인지'를 말합니다. 리샘플링과 안티에일리어싱 → 대역통과(고역 차단 주파수가 ERP의 느린 성분을 깎는다는 점) → 노치 또는 선형회귀로 전원 잡음 → 불량 채널 탐지와 보간 → 재참조 → ICA로 안구·근전도 성분 제거(ICA 전에 고역 1Hz를 쓰는 관행과 그 이유) → 에포킹과 베이스라인 → 자동 아티팩트 거부 기준. 각 단계마다 '이걸 과하게 하면 무엇이 사라지는지'를 한 줄씩 붙이면 수준이 드러납니다.",
      en: "Give the order and why it is that order: resampling with the anti-alias filter, band-pass (noting that the high-pass corner eats slow ERP components), line noise by notch or regression, bad channel detection and interpolation, re-referencing, ICA for ocular and muscle components (including the convention of a 1 Hz high-pass for fitting ICA and why), epoching and baseline, then the automatic rejection criterion. Adding one line per step on what disappears if you overdo it is what shows the level.",
    },
    trap: {
      ko: "툴박스 기본값을 그대로 읊는 것. 특히 고역 통과를 0.5Hz보다 높게 쓰면서 그것이 결과에 미치는 영향을 모르는 경우, 꼬리질문에서 바로 드러납니다.",
      en: "Reciting toolbox defaults, especially a high-pass above 0.5 Hz without knowing what it does to the component you are measuring. The follow-up finds it immediately.",
    },
    probes: [
      { ko: "고역 통과를 1Hz로 올리면 어떤 성분이 왜곡되나요?", en: "What gets distorted when you raise the high-pass to 1 Hz?" },
      { ko: "ICA 성분이 안구 운동인지 어떻게 판단하나요?", en: "How do you decide a component is ocular?" },
    ],
  },
  {
    id: "n-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "피험자 간 차이가 조건 간 차이보다 큰 상황을 어떻게 다루나요?",
      en: "How do you handle the fact that your subjects differ from each other more than your conditions differ?",
    },
    asks: {
      ko: "생체신호 연구의 가장 근본적인 문제를 정면으로 다뤄 봤는지. 이걸 모르면 결과를 과대 해석하게 됩니다.",
      en: "Whether you have faced the fundamental problem in biosignal work. Not knowing it leads straight to overclaiming.",
    },
    frame: {
      ko: "두 갈래로 답합니다. 통계 쪽은 피험자를 변량 효과로 넣는 혼합효과 모형, 피험자 내 설계, 피험자별 베이스라인 보정. 모델 쪽은 피험자별 정규화(z-score, 공분산 기반 화이트닝), 리만 기하 접근, 도메인 적응과 피험자 불변 표현 학습, 그리고 캘리브레이션 데이터를 소량 허용하는 전이 방식. 평가는 반드시 피험자 단위 leave-one-subject-out으로 보고해야 한다는 점을 못 박습니다.",
      en: "Answer on two tracks. Statistically: subject as a random effect in a mixed model, within-subject designs, per-subject baseline correction. On the model side: per-subject normalisation (z-scoring, covariance-based whitening), Riemannian approaches, domain adaptation and subject-invariant representations, and transfer schemes that allow a short calibration block. Then insist that evaluation is reported leave-one-subject-out.",
    },
    trap: {
      ko: "전체 데이터를 섞어서 무작위 분할하는 것. 같은 피험자의 시행이 학습과 테스트에 섞이면 성능이 크게 부풀려지고, 이걸 모르고 보고한 논문이 실제로 많습니다.",
      en: "Pooling everything and splitting at random. Trials from the same subject on both sides inflate the number badly, and papers have been published that way.",
    },
  },
  {
    id: "n-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "디코더가 피험자 내에서는 80%인데 피험자 간에서는 55%입니다. 무슨 일이 벌어지고 있나요?",
      en: "Your decoder gets 80% within-subject but 55% cross-subject. What is going on?",
    },
    asks: {
      ko: "숫자를 보고 원인 가설을 세울 수 있는지. 실제 연구에서 거의 매번 마주치는 상황입니다.",
      en: "Whether you can form hypotheses from numbers. This situation comes up in nearly every project.",
    },
    frame: {
      ko: "가설을 분리합니다. ① 해부학적·기능적 차이(두피 전극 위치 대비 피질 접힘, 알파 주파수 개인차) ② 기록 조건 차이(임피던스, 캡 위치, 세션 날짜, 기기) ③ 피험자 내 모델이 사실은 세션이나 시행 순서 같은 지름길을 배웠을 가능성 ④ 55%가 우연 수준인지(이항 검정, 순열 검정으로 확인). 그다음 조치: 공간 필터 정렬, 주파수 개인화, 리만 정렬, 소량 캘리브레이션. 가장 먼저 할 일은 '55%가 정말 우연보다 높은지' 확인하는 것이라고 말하면 좋습니다.",
      en: "Separate the hypotheses: anatomical and functional differences (electrode position against cortical folding, individual alpha frequency), recording differences (impedance, cap placement, session date, device), the possibility that the within-subject model learned a shortcut such as session or trial order, and whether 55% is above chance at all, checked by a binomial or permutation test. Then the remedies: spatial filter alignment, individualised frequency bands, Riemannian alignment, a short calibration block. Saying that the first step is testing whether 55% beats chance lands well.",
    },
    probes: [
      { ko: "순열 검정은 정확히 무엇을 섞어서 만드나요?", en: "What exactly do you permute to build that null?" },
    ],
  },
  {
    id: "n-04",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "인코딩 모형과 디코딩 모형의 차이는 무엇이고, 각각 무엇을 주장할 수 있고 무엇은 주장할 수 없나요?",
      en: "Explain the difference between encoding and decoding models, and what each can and cannot claim.",
    },
    asks: {
      ko: "'정보가 거기 있다'와 '뇌가 그 정보를 쓴다'를 구분하는지. 신경과학 면접에서 해석의 깊이를 재는 핵심 질문입니다.",
      en: "Whether you separate information is present from the brain uses that information. It is the standard probe for interpretive depth.",
    },
    frame: {
      ko: "인코딩은 자극이나 과제 변수로 신경 반응을 예측하는 방향이고, 디코딩은 반대 방향입니다. 디코더가 잘 맞는다는 것은 그 신호에 정보가 선형적으로든 비선형적으로든 '존재한다'는 뜻이지, 뇌의 하류 영역이 그 정보를 실제로 읽는다는 뜻은 아닙니다. 또 디코더의 가중치는 혼합된 신호에서 나온 것이라 그대로 해부학적 해석을 할 수 없습니다(그래서 가중치 대신 활성화 패턴으로 변환해서 봅니다). 인코딩 모형은 가설을 구체적인 함수 형태로 검증할 수 있지만, 모형이 틀렸을 때 음성 결과의 해석이 어렵습니다.",
      en: "Encoding predicts neural responses from stimulus or task variables; decoding runs the other way. A decoder that works shows the information is present in the signal, not that any downstream area reads it. And decoder weights come from mixed sources, so they do not support anatomical interpretation directly, which is why you transform them into activation patterns before reading them. Encoding models test a hypothesis as an explicit functional form, but a negative result is hard to interpret when the form is wrong.",
    },
    probes: [
      { ko: "그러면 '뇌가 그 정보를 쓴다'는 주장을 하려면 무엇이 더 필요합니까?", en: "What would you need to claim the brain actually uses it?" },
    ],
  },
  {
    id: "n-05",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "분류기가 뇌 신호가 아니라 안구 운동이나 근전도를 잡고 있지 않다는 것을 어떻게 보장하나요?",
      en: "How do you guard against your classifier picking up eye movement or muscle artifact instead of brain signal?",
    },
    asks: {
      ko: "결과를 스스로 의심해 봤는지. BCI 논문에서 가장 흔한 치명적 오류라서, 이 질문에 답을 못 하면 결과 전체가 의심받습니다.",
      en: "Whether you have doubted your own result. It is the most common fatal flaw in BCI papers, so failing it casts doubt on everything.",
    },
    frame: {
      ko: "장치를 여러 겹으로 댑니다. EOG와 EMG를 동시 기록해서 회귀로 제거하거나 공변량으로 넣기, 아티팩트가 실릴 수 없는 채널만으로 재학습해서 성능이 유지되는지 보기, 주파수 대역을 나눠 성능의 출처를 확인하기(근전도는 20Hz 이상에 몰립니다), 조건 간 안구 운동 통계를 비교해서 애초에 차이가 없음을 보이기, 그리고 공간 필터의 패턴이 전두 안와 쪽에 몰리는지 확인하기. 설계 단계에서 응시점을 고정하는 통제가 가장 강합니다.",
      en: "Layer the guards: record EOG and EMG alongside and either regress them out or include them as covariates; retrain on channels that cannot carry the artifact and check the performance survives; split by frequency band to locate where the performance comes from, since muscle sits above 20 Hz; compare eye movement statistics between conditions to show there was no difference to exploit; and check whether the spatial pattern loads frontally. The strongest guard is fixation control in the design itself.",
    },
    trap: {
      ko: "'ICA로 제거했습니다'로 끝내는 것. ICA는 성분을 사람이 고르는 단계가 들어가므로 그 자체가 검증이 아닙니다.",
      en: "Stopping at I removed them with ICA. ICA involves a human choosing components, so it is not by itself a verification.",
    },
  },
  {
    id: "n-06",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "본인 실험의 올바른 대조 조건은 무엇이고, 왜 그것인가요?",
      en: "What is the right control condition for your experiment, and why?",
    },
    asks: {
      ko: "실험을 설계할 줄 아는지. 분석을 잘하는 사람은 많지만 대조를 제대로 고르는 사람은 적습니다.",
      en: "Whether you can design an experiment. Plenty of people analyse well; fewer choose a control properly.",
    },
    frame: {
      ko: "대조 조건은 '관심 변수만 빼고 나머지를 같게 만든 조건'이어야 한다고 정의부터 합니다. 그다음 내 실험에서 같게 맞춰야 할 것들을 나열합니다. 자극의 저수준 속성(휘도, 대비, 주파수 스펙트럼), 과제 난이도와 반응 시간, 주의와 각성 수준, 운동 반응의 유무, 시행 수. 하나를 맞추면 다른 하나가 어긋나는 상충이 보통 생기는데, 그 상충을 인식하고 어느 쪽을 택했는지 말하는 것이 좋은 답입니다.",
      en: "Define it first: a control holds everything constant except the variable of interest. Then list what has to be matched in your design: low-level stimulus properties (luminance, contrast, spectrum), task difficulty and reaction time, attention and arousal, whether a motor response is required, and trial counts. Matching one usually unbalances another; recognising that tension and saying which way you chose is the good answer.",
    },
    probes: [
      { ko: "난이도를 맞추면 무엇이 어긋나나요?", en: "What goes out of balance when you match difficulty?" },
    ],
  },
  {
    id: "n-07",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "피험자 20명짜리 fMRI 연구에서 유의한 p값이 나왔는데, 그게 왜 큰 의미가 아닐 수 있나요?",
      en: "Why might a significant p-value in an fMRI study with 20 subjects not mean much?",
    },
    asks: {
      ko: "통계적 검정력과 다중 비교에 대한 이해. 그리고 분야의 재현성 논쟁을 알고 있는지.",
      en: "Understanding of power and multiple comparisons, and whether you know the field's replication debate.",
    },
    frame: {
      ko: "순서대로 짚습니다. ① 검정력이 낮으면 유의하게 나온 효과는 과대추정되기 쉽다(승자의 저주) ② 복셀 수만큼의 다중 비교와 군집 수준 추론의 가정 문제 ③ 분석 자유도(전처리 선택, 관심영역 설정, 공변량)가 만드는 사실상의 다중 비교 ④ 유의성과 효과 크기는 다른 질문이라는 점. 대응으로는 사전등록, 효과 크기와 신뢰구간 보고, 독립 표본에서의 복제, 그리고 다중우주 분석을 듭니다.",
      en: "Take it in order: with low power, effects that reach significance are typically overestimated; the multiple comparisons across voxels and the assumptions behind cluster-level inference; the analytic degrees of freedom in preprocessing, region selection and covariates that amount to further multiplicity; and the fact that significance and effect size are different questions. The responses are preregistration, reporting effect sizes with intervals, replication in an independent sample, and multiverse analysis.",
    },
    probes: [
      { ko: "사전등록이 막아 주는 것과 막지 못하는 것은 각각 무엇인가요?", en: "What does preregistration prevent, and what does it not?" },
    ],
  },
  {
    id: "n-08",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "EEG, MEG, fMRI의 시간·공간 해상도 교환 관계를 설명하고, 본인 질문에 어느 것이 맞는지 말해 주세요.",
      en: "Explain the temporal and spatial resolution tradeoff between EEG, MEG and fMRI, and what it means for your question.",
    },
    asks: {
      ko: "장비를 '있어서 쓰는' 사람인지 '질문에 맞춰 고르는' 사람인지. 기본이지만 답의 구체성에서 차이가 크게 납니다.",
      en: "Whether you use the instrument you have or choose the one the question needs. Basic, but the specificity of the answer varies a lot.",
    },
    frame: {
      ko: "물리적 이유부터 말합니다. EEG와 MEG는 신경 전류를 직접, 밀리초 단위로 보지만 역문제가 불량조건이라 공간 추정이 흐릿합니다. MEG는 두개골에 의한 왜곡이 덜해 공간 정확도가 낫지만 방사상 전류에는 둔감합니다. fMRI는 혈역학 반응을 보기 때문에 수 초 단위로 느리지만 밀리미터 단위 공간 해상도를 줍니다. 그다음 내 질문의 시간 척도를 명시합니다. 100ms 단위 처리 순서를 보려면 fMRI로는 불가능하고, 깊은 구조의 위치를 특정하려면 EEG로는 어렵습니다.",
      en: "Start from the physics. EEG and MEG see neural currents directly at millisecond resolution, but the inverse problem is ill-posed, so the spatial estimate is blurred. MEG is less distorted by the skull and localises better, but is insensitive to radial sources. fMRI measures a haemodynamic response, so it is seconds-slow but gives millimetre spatial resolution. Then state the timescale of your own question: a 100 ms processing order cannot be resolved with fMRI, and a deep structure cannot be localised with EEG.",
    },
  },
  {
    id: "n-09",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "새 피험자 집단을 추가하자 효과가 사라졌습니다. 무엇부터 확인하겠습니까?",
      en: "Your effect disappears when you add a new cohort. Walk me through what you check.",
    },
    asks: {
      ko: "재현 실패를 분석할 수 있는지. 그리고 원래 효과가 진짜였는지를 의심할 용기가 있는지.",
      en: "Whether you can analyse a replication failure, and whether you have the nerve to doubt the original effect.",
    },
    frame: {
      ko: "두 방향을 모두 엽니다. 기술적 차이: 기록 장비와 설정, 세션 환경, 실험자, 피험자 모집 경로와 인구학적 구성, 코드 버전. 통계적 가능성: 원래 효과가 과대추정이었고 새 집단이 참값에 가까운 것. 확인 방법으로는 집단을 고정 효과로 넣어 상호작용 검정, 원 집단만으로 재분석해서 같은 숫자가 나오는지, 효과 크기와 신뢰구간을 두 집단에서 나란히 비교, 그리고 두 집단을 합친 메타적 추정. 마지막에 '원래 결과가 운이었을 가능성'을 명시적으로 말하는 것이 이 질문의 핵심입니다.",
      en: "Open both directions. Technical: device and settings, session environment, experimenter, recruitment route and demographics, code version. Statistical: the original effect was overestimated and the new cohort is closer to the truth. To check: put cohort in as a fixed effect and test the interaction, reanalyse the original cohort alone and see whether the number reproduces, compare effect sizes with intervals side by side, and pool them. Naming the possibility that the original result was luck is the heart of this answer.",
    },
    trap: {
      ko: "새 집단의 데이터 품질을 탓하고 넘어가는 것. 그 설명이 맞더라도, 먼저 자기 결과를 의심하지 않은 태도가 기록됩니다.",
      en: "Blaming the new cohort's data quality and moving on. Even if true, not doubting your own result first is what gets noted.",
    },
  },
  {
    id: "n-10",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "연구실 밖에서도 통하는 BCI 연구를 설계하려면 무엇을 달리해야 하나요?",
      en: "How would you design a BCI study so the result generalizes outside the lab?",
    },
    asks: {
      ko: "실험실 성능과 실사용 성능의 차이를 아는지. 이 분야 면접관이 가장 답답해하는 지점입니다.",
      en: "Whether you know the gap between lab numbers and real use. It is the thing interviewers in this area find most frustrating.",
    },
    frame: {
      ko: "실험실 결과가 깨지는 요인부터 나열합니다. 세션 간 전극 위치 변화, 사용자 피로와 각성, 움직임과 환경 잡음, 캘리브레이션 시간에 대한 사용자 인내, 비동기 상황(언제 명령을 내릴지 시스템이 모름), 오분류의 실제 비용. 설계 쪽 대응: 다중 세션 다중 일자 프로토콜, 시간 순서대로의 평가 분할, 비동기 평가 지표(명령당 지연, 오작동률), 사용자별 짧은 캘리브레이션 허용, 그리고 과제를 실제 사용 시나리오로 바꾸기.",
      en: "List what breaks first: electrode placement shifting across sessions, fatigue and arousal, movement and ambient noise, the user's patience for calibration, the asynchronous case where the system does not know when a command is coming, and the real cost of a misclassification. Then the design responses: a multi-session, multi-day protocol, chronological evaluation splits, asynchronous metrics such as latency per command and false activation rate, a short per-user calibration, and a task that matches the actual use.",
    },
  },
  {
    id: "n-11",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "참조 전극을 어떻게 고르고, 그 선택이 결과를 얼마나 바꾸나요?",
      en: "How do you choose a reference, and how much does that choice matter?",
    },
    asks: {
      ko: "EEG의 기본이면서 많은 사람이 대충 넘어가는 지점. 여기에 제대로 답하면 실제로 데이터를 다뤄 봤다는 신호가 됩니다.",
      en: "A basic of EEG that many people gloss over. A proper answer signals that you have really handled the data.",
    },
    frame: {
      ko: "참조는 측정값의 정의 자체를 바꾸기 때문에, 토포그래피와 성분의 겉모습이 통째로 달라질 수 있다는 점부터 말합니다. 선택지를 비교합니다. 유양돌기 연결 참조, 평균 참조(전극 수와 두피 덮임에 따라 편향), REST처럼 무한원점을 추정하는 방식, 그리고 라플라시안 같은 참조에 덜 민감한 변환. 그다음 '내 분석이 참조에 얼마나 민감한지'를 실제로 확인하는 절차를 말합니다. 여러 참조로 같은 분석을 돌려 결론이 뒤집히는지 보는 것.",
      en: "Start from the fact that the reference changes what the measurement means, so topographies and component appearance can change wholesale. Compare the options: linked mastoids, average reference (biased by electrode count and scalp coverage), estimation of an infinity reference such as REST, and reference-insensitive transforms like the surface Laplacian. Then describe how you actually test the sensitivity: run the same analysis under several references and see whether the conclusion survives.",
    },
  },
  {
    id: "n-12",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "생체신호에 딥러닝을 쓸 때, 고전적인 특징 기반 방법 대비 무엇이 실제로 나아지나요?",
      en: "What does deep learning actually buy you on biosignals, compared with classical feature-based methods?",
    },
    asks: {
      ko: "유행을 따르는지 근거로 고르는지. 이 분야는 샘플 수가 적어서 딥러닝이 항상 이기지 않는다는 것을 아는지가 핵심입니다.",
      en: "Whether you follow the fashion or choose on evidence. In this area samples are scarce and deep learning does not always win, and knowing that is the point.",
    },
    frame: {
      ko: "정직하게 조건을 나눕니다. 데이터가 수천 시행 이상이고 여러 피험자가 있으면 종단간 학습이 수작업 특징을 넘는 경우가 많습니다(특히 시공간 필터를 학습하는 구조). 반면 피험자당 수백 시행 수준에서는 CSP와 공분산 기반 리만 방법, 밴드파워 특징이 여전히 강하고 훨씬 안정적입니다. 그리고 이 분야에서 딥러닝의 실질적 이득은 성능보다 '전처리 선택의 자유도를 줄여 준다'는 점일 때가 있습니다. 비교할 때는 반드시 같은 분할, 같은 하이퍼파라미터 탐색 예산으로 해야 한다는 점을 못 박습니다.",
      en: "Split the conditions honestly. With thousands of trials across many subjects, end-to-end learning often beats hand-made features, particularly architectures that learn spatiotemporal filters. At a few hundred trials per subject, CSP, covariance-based Riemannian methods and band-power features remain strong and far more stable. And in this field the practical gain is sometimes less about accuracy than about reducing the analyst's degrees of freedom in preprocessing. Insist that comparisons use the same splits and the same hyperparameter search budget.",
    },
    trap: {
      ko: "딥러닝이 당연히 낫다고 전제하는 것. 그리고 비교 대상 고전 방법을 튜닝하지 않고 이긴 결과를 가져오는 것.",
      en: "Assuming deep learning wins, or bringing a comparison where the classical baseline was never tuned.",
    },
  },
];
