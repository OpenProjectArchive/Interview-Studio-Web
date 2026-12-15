import type { Question } from "../types";

/** 신경과학·생체신호 심층 2차분. EEG/fMRI/BCI 연구실 면접과 의료 AI 직무 양쪽에서 나오는 범위. */
export const NEURO2_QUESTIONS: Question[] = [
  {
    id: "n2-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "EEG의 시간 해상도는 좋은데 공간 해상도가 나쁜 이유를 설명해 주세요.",
      en: "Explain why EEG has good temporal but poor spatial resolution.",
    },
    asks: {
      ko: "측정 원리를 물리적으로 이해하는지. 외운 문장인지 아닌지가 꼬리질문에서 바로 드러납니다.",
      en: "Whether you understand the physics of the measurement. The follow-up exposes a memorised sentence immediately.",
    },
    frame: {
      ko: "전기장은 거의 즉시 전파되므로 시간 해상도는 샘플링 속도가 결정합니다. 공간이 나쁜 이유는 역문제입니다. 두피에서 측정한 전위 분포를 만들어 낼 수 있는 뇌 내부 전류원 조합이 무수히 많아서 유일해가 없고, 게다가 두개골의 낮은 전도도가 전위를 번지게 합니다. 그래서 해를 하나로 고르려면 가정(최소 노름, 희소성, 해부학적 제약)을 넣어야 한다고 정리합니다.",
      en: "Electric fields propagate essentially instantly, so temporal resolution is set by the sampling rate. Space is bad because it is an inverse problem: infinitely many internal current configurations produce the same scalp potential, so there is no unique solution, and the skull's low conductivity smears it further. Picking one solution requires assumptions: minimum norm, sparsity, anatomical constraints.",
    },
    probes: [
      { ko: "그럼 소스 로컬라이제이션은 어떤 가정을 넣는 건가요?", en: "So what assumption does source localisation add?" },
    ],
  },
  {
    id: "n2-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "ERP 연구에서 베이스라인 구간을 어떻게 정하나요? 잘못 정하면 무엇이 생기나요?",
      en: "How do you choose the baseline window for an ERP, and what goes wrong if you choose badly?",
    },
    asks: {
      ko: "전처리 선택이 결과를 만든다는 것을 아는지. 신경생리 연구실 면접에서 매우 자주 나옵니다.",
      en: "Whether you know preprocessing choices create results. Very common in electrophysiology lab interviews.",
    },
    frame: {
      ko: "보통 자극 전 100~200ms를 쓰되, 그 구간에 조건 간 차이가 없어야 한다는 것이 전제입니다. 잘못되면 두 가지가 생깁니다. 베이스라인에 조건 차가 있으면 그 차이가 부호만 뒤집혀 전 구간에 퍼집니다. 그리고 느린 드리프트나 선행 자극의 잔향이 들어가면 가짜 성분이 만들어집니다. 그래서 베이스라인 구간 자체를 조건별로 그려서 확인한다고 말합니다.",
      en: "Typically 100-200 ms before the stimulus, on the assumption that conditions do not differ there. Two things go wrong: a condition difference inside the baseline is pushed, sign-flipped, across the whole epoch; and slow drift or a carry-over from the previous trial manufactures a component. So you plot the baseline window itself per condition and check.",
    },
  },
  {
    id: "n2-03",
    track: ["phd", "job"],
    region: ["us"],
    field: ["neuro"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "시간-주파수 분석에서 윈도 길이를 어떻게 정하나요?",
      en: "How do you choose the window length in a time-frequency analysis?",
    },
    asks: {
      ko: "해상도의 교환 관계를 수식이 아니라 설계 문제로 다룰 수 있는지.",
      en: "Whether you treat the resolution trade-off as a design problem rather than a formula.",
    },
    frame: {
      ko: "시간 해상도와 주파수 해상도는 동시에 좋아질 수 없다는 데서 출발합니다. 낮은 주파수에서는 한 주기가 길어서 긴 윈도가 필요하고, 높은 주파수에서는 짧은 윈도로도 됩니다. 그래서 주파수에 따라 사이클 수를 고정하는 모를렛 웨이블릿 방식이 흔합니다. 관심 현상의 지속 시간과 대역폭을 먼저 적어 놓고 거기서 역산한다고 말하면 설계자처럼 들립니다.",
      en: "Start from the fact that time and frequency resolution cannot both improve. Low frequencies have long cycles and need long windows; high frequencies do not. Hence the common Morlet approach of fixing the number of cycles per frequency. Saying you first write down the duration and bandwidth of the phenomenon and work backwards sounds like a designer.",
    },
  },
  {
    id: "n2-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "fMRI의 BOLD 신호는 무엇을 측정하는 건가요? 신경 활동과 어떤 관계인가요?",
      en: "What does the BOLD signal actually measure, and how does it relate to neural activity?",
    },
    asks: {
      ko: "대리 측정을 대리 측정으로 아는지. 'fMRI는 뇌 활동을 본다'로 답하면 그 간극을 모르는 것입니다.",
      en: "Whether you know a proxy is a proxy. Saying fMRI shows brain activity misses the gap entirely.",
    },
    frame: {
      ko: "BOLD는 혈중 산소 농도 변화에 따른 자기 감수성 차이를 봅니다. 즉 혈역학 반응이고, 신경 활동에 수 초 뒤처지며 저역 통과 필터를 거친 꼴입니다. 전기생리와의 비교 연구에서 국소장전위, 특히 시냅스 입력 쪽과 더 잘 대응한다는 보고가 있습니다. 그래서 스파이크 출력이 아니라 입력과 국소 처리를 더 반영한다고 보는 편이 안전하다고 정리합니다.",
      en: "BOLD measures susceptibility changes from blood oxygenation: a haemodynamic response, lagging neural activity by seconds and low-pass filtered. Comparisons with electrophysiology report closer correspondence to the local field potential, particularly synaptic input. So it is safer to read it as input and local processing rather than spiking output.",
    },
  },
  {
    id: "n2-05",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro", "ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "뇌 데이터로 디코딩을 할 때 교차 검증을 어떻게 나누나요?",
      en: "How do you split folds for cross-validation on brain data?",
    },
    asks: {
      ko: "누수를 막을 줄 아는지. 뇌 데이터는 시간 상관과 피험자 구조 때문에 일반 분할이 거의 항상 틀립니다.",
      en: "Whether you prevent leakage. With temporal correlation and subject structure, an ordinary split is nearly always wrong for brain data.",
    },
    frame: {
      ko: "구조를 먼저 적습니다. 피험자 > 세션 > 런 > 시행. 일반화하고 싶은 수준이 무엇이냐에 따라 분할 단위를 고릅니다. 새 피험자에게 쓰고 싶으면 피험자 단위로 완전히 빼야 합니다(leave-one-subject-out). 같은 피험자 안에서 쓰는 시스템이면 세션이나 런 단위. 인접 시행은 상관이 있으므로 블록 단위로 끊고, 전처리(정규화, ICA 성분 선택, 특징 선택)는 반드시 분할 안에서 수행합니다.",
      en: "Write the hierarchy first: subject, session, run, trial. Choose the split unit by the level you want to generalise to. For a new subject, hold out whole subjects (leave-one-subject-out). For a within-subject system, split by session or run. Adjacent trials correlate, so cut in blocks, and every preprocessing step (normalisation, ICA component selection, feature selection) must happen inside the fold.",
    },
    trap: {
      ko: "전체 데이터에서 ICA를 돌리고 성분을 고른 뒤 교차 검증을 하는 것. 신경 데이터에서 가장 흔한 누수입니다.",
      en: "Running ICA and choosing components on all the data before cross-validating. The most common leak in neural data.",
    },
  },
  {
    id: "n2-06",
    track: ["phd", "job"],
    region: ["us"],
    field: ["neuro", "ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "다변량 패턴 분석에서 분류 정확도가 높다는 것이 그 영역이 정보를 쓴다는 뜻인가요?",
      en: "If a decoder reads out information from a region, does that mean the brain uses it?",
    },
    asks: {
      ko: "디코딩 결과의 해석 한계를 아는지. 신경과학 쪽에서 가장 중요한 비판적 질문 중 하나입니다.",
      en: "Whether you know the interpretive limits of decoding. One of the sharpest critical questions in the field.",
    },
    frame: {
      ko: "아니라고 답합니다. 디코더가 읽을 수 있다는 것은 정보가 그 신호에 존재한다는 뜻이지, 뇌의 다른 영역이 그 정보를 읽어 간다는 뜻이 아닙니다. 해독 가능성과 사용 가능성은 다릅니다. 그리고 혼입 가능성을 덧붙입니다. 눈 움직임, 주의, 반응 시간, 전체 각성 수준 같은 것이 조건과 상관되면 디코딩이 됩니다. 인과를 주장하려면 개입(자극, 병변, TMS)이 필요하다고 정리합니다.",
      en: "No. That a decoder reads it means the information is present in the signal, not that any downstream region reads it; decodability is not use. Add the confounds: eye movements, attention, reaction time, global arousal, any of which can carry the condition. A causal claim needs intervention: stimulation, lesion, TMS.",
    },
  },
  {
    id: "n2-07",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "근전도나 심전도 같은 생체신호에서 기저선 변동을 어떻게 처리하나요?",
      en: "How do you handle baseline wander in a signal like EMG or ECG?",
    },
    asks: {
      ko: "필터를 걸 때 무엇이 함께 사라지는지 아는지. 실무에서 가장 자주 사고가 나는 지점입니다.",
      en: "Whether you know what a filter removes along with the noise. It is where most practical accidents happen.",
    },
    frame: {
      ko: "원인을 먼저 나눕니다. 호흡, 전극 움직임, 피부 임피던스 변화. 그다음 수단: 고역 통과 필터, 중앙값 기반 추세 제거, 웨이블릿 기반 분해. 그리고 대가를 말합니다. 고역 통과를 세게 걸면 ST 분절 같은 저주파 성분이 왜곡되고, 위상 왜곡을 피하려면 영위상 필터링을 써야 합니다. 어떤 분석을 할 것인지에 따라 허용 가능한 차단 주파수가 달라진다는 점이 핵심입니다.",
      en: "Separate the causes first: respiration, electrode motion, skin impedance drift. Then the tools: a high-pass filter, median-based detrending, wavelet decomposition. Then the cost: an aggressive high-pass distorts low-frequency content such as the ST segment, and avoiding phase distortion requires zero-phase filtering. The acceptable cutoff depends on which analysis comes next.",
    },
  },
  {
    id: "n2-08",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "실험 설계에서 시행 수와 피험자 수 중 어느 쪽을 늘리는 게 나은가요?",
      en: "Would you add more trials or more subjects?",
    },
    asks: {
      ko: "분산의 출처를 구분할 수 있는지. 자원이 한정된 실제 실험 설계에서 매번 부딪히는 선택입니다.",
      en: "Whether you can separate sources of variance. It is the choice every resource-limited experiment faces.",
    },
    frame: {
      ko: "분산을 두 층으로 나눕니다. 시행 내 측정 잡음은 시행 수를 늘리면 줄고, 피험자 간 변이는 피험자 수를 늘려야 줄어듭니다. 집단 수준의 효과를 주장하려면 피험자 수가 지배적이고, 개인별 효과의 신뢰도를 올리려면 시행 수가 중요합니다. 그리고 예비 데이터로 두 층의 분산 비를 추정해서 결정한다고 말하면 가장 좋습니다.",
      en: "Split the variance into two levels: measurement noise within a subject shrinks with more trials, between-subject variability only with more subjects. A group-level claim is dominated by subject count; reliability of an individual estimate needs trials. Best of all is saying you estimate the ratio of the two from pilot data and decide from that.",
    },
  },
  {
    id: "n2-09",
    track: ["phd", "job"],
    region: ["us"],
    field: ["neuro", "ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "뇌 영상 분석의 다중 비교 문제를 어떻게 다루나요?",
      en: "How do you handle multiple comparisons in neuroimaging?",
    },
    asks: {
      ko: "복셀 수만 개를 검정한다는 사실의 무게를 아는지. 이 분야의 재현성 논쟁의 중심이었습니다.",
      en: "Whether you grasp the weight of testing tens of thousands of voxels. It sat at the centre of the field's replication debate.",
    },
    frame: {
      ko: "방법을 나열합니다. 본페로니는 보수적이고 복셀 간 상관을 무시합니다. 거짓 발견율 통제, 랜덤 필드 이론 기반 보정, 순열 검정 기반 클러스터 추론이 실제로 쓰입니다. 여기서 클러스터 형성 임계값을 느슨하게 잡으면 거짓 양성률이 크게 올라간다는 보고가 있었다는 점을 아는 것이 중요합니다. 그래서 요즘은 순열 기반 비모수 접근과 사전 등록이 권장된다고 정리합니다.",
      en: "List them: Bonferroni is conservative and ignores spatial correlation; false discovery rate control, random field theory, and permutation-based cluster inference are what actually get used. The important thing to know is the finding that a lenient cluster-forming threshold inflates false positives badly. Hence the current preference for permutation-based nonparametric inference and preregistration.",
    },
  },
  {
    id: "n2-10",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "뇌-컴퓨터 인터페이스에서 사용자가 적응하는 것과 디코더가 적응하는 것 중 무엇이 중요한가요?",
      en: "In a BCI, which matters more: the user adapting or the decoder adapting?",
    },
    asks: {
      ko: "닫힌 루프 시스템으로 볼 수 있는지. 양쪽이 동시에 학습한다는 점을 놓치는 지원자가 많습니다.",
      en: "Whether you see it as a closed loop. Many candidates miss that both sides learn at once.",
    },
    frame: {
      ko: "둘 다이고, 동시에 적응시키면 불안정해질 수 있다는 점이 핵심입니다. 디코더가 계속 바뀌면 사용자는 안정적인 목표를 학습할 수 없습니다. 그래서 실무에서는 초기에 디코더를 맞추고, 이후에는 디코더를 고정하거나 아주 느린 속도로만 갱신해 사용자가 운동 학습을 할 수 있게 합니다. 공적응 설계와 그 안정성 문제를 언급하면 깊이가 보입니다.",
      en: "Both, and the key point is that adapting them simultaneously can be unstable: if the decoder keeps moving, the user cannot learn a fixed target. In practice you fit the decoder early, then freeze it or update it very slowly so motor learning can happen. Mentioning co-adaptive designs and their stability problem shows depth.",
    },
  },
  {
    id: "n2-11",
    track: ["job"],
    region: ["us", "kr"],
    field: ["neuro", "ml"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "웨어러블에서 들어오는 생체신호의 품질을 실시간으로 어떻게 판단하나요?",
      en: "How do you judge signal quality from a wearable in real time?",
    },
    asks: {
      ko: "연구실 데이터와 현장 데이터의 차이를 아는지. 디지털 헬스 직무에서 거의 반드시 묻습니다.",
      en: "Whether you know how field data differs from lab data. Nearly guaranteed in digital health roles.",
    },
    frame: {
      ko: "지표를 층으로 쌓습니다. 하드웨어 수준(전극 임피던스, 접촉 감지, 포화), 신호 수준(진폭 범위, 선 잡음 비율, 평탄 구간, 급격한 점프), 생리 수준(심박이 가능한 범위인지, 박동 간격의 생리적 타당성), 그리고 모델 수준(분포 경보). 그다음 품질이 나쁠 때의 정책을 말합니다. 버릴지, 보간할지, 불확실성을 키워 출력할지. 마지막 선택지를 아는 사람이 적습니다.",
      en: "Stack the indicators: hardware level (electrode impedance, contact detection, saturation), signal level (amplitude range, line-noise ratio, flat segments, sudden jumps), physiological level (is the heart rate possible, are the intervals plausible), and model level (a distribution alarm). Then the policy when quality is bad: discard, impute, or emit with widened uncertainty. Few people know the third option.",
    },
  },
  {
    id: "n2-12",
    track: ["phd", "job"],
    region: ["us"],
    field: ["neuro"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "신경과학 논문에서 상관 분석의 순환성 문제를 설명할 수 있나요?",
      en: "Can you explain the circular analysis problem in neuroscience papers?",
    },
    asks: {
      ko: "분석 절차 자체가 결과를 만드는 경우를 아는지. 이 분야에서 유명한 방법론 비판입니다.",
      en: "Whether you know when the analysis pipeline manufactures the result. A well-known methodological critique in the field.",
    },
    frame: {
      ko: "같은 데이터로 관심 영역이나 복셀을 고르고, 그 선택에 쓴 기준으로 다시 효과를 측정하면 효과가 과대추정됩니다. 선택 과정이 잡음을 함께 고른 뒤 그 잡음을 다시 보여 주는 것이기 때문입니다. 해결은 독립적인 데이터로 영역을 정하거나(독립 국소화기), 교차 검증 방식으로 선택과 추정을 분리하는 것. 상관계수가 비현실적으로 높게 보고된 사례들이 이 문제와 함께 논의됐다는 점도 언급합니다.",
      en: "If you select regions or voxels with the same data and then measure the effect using the criterion that selected them, the effect is inflated: the selection picks up noise and the measurement shows that noise back. The fix is choosing regions from independent data, an independent localiser, or separating selection from estimation by cross-validation. Note that implausibly high reported correlations were discussed alongside this problem.",
    },
  },
  {
    id: "n2-13",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "vision",
    diff: 3,
    q: {
      ko: "인공신경망이 뇌 모델로서 어디까지 유효하다고 보나요?",
      en: "How far do you think artificial networks are valid as models of the brain?",
    },
    asks: {
      ko: "두 분야를 잇는 지점에서 자기 입장이 있는지. ML과 신경과학을 같이 하는 지원자에게 거의 반드시 묻습니다.",
      en: "Whether you have a position at the junction. Nearly guaranteed for candidates who do both ML and neuroscience.",
    },
    frame: {
      ko: "유효한 지점과 깨지는 지점을 나눕니다. 유효: 계층적 시각 표현과 일부 피질 영역의 반응 예측에서 기존 모델보다 잘 맞는다는 보고. 깨짐: 학습 규칙(역전파의 생물학적 타당성), 시간 구조와 스파이크, 에너지 제약, 체화와 능동적 감각. 그리고 '모델로서의 목적'을 구분합니다. 예측 모델인지, 기전 설명인지, 규범 이론인지에 따라 요구되는 타당성이 다르다고 정리하면 수준이 올라갑니다.",
      en: "Separate where it holds from where it breaks. Holds: hierarchical visual representations, and reports of better response prediction in some cortical areas than previous models. Breaks: the learning rule and the biological plausibility of backpropagation, temporal structure and spikes, energy constraints, embodiment and active sensing. Then distinguish the purpose: a predictive model, a mechanistic explanation and a normative theory each demand different validity.",
    },
  },
  {
    id: "n2-14",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["neuro"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "사람 데이터를 다루는 연구에서 윤리 절차와 데이터 관리를 어떻게 했나요?",
      en: "How did you handle ethics approval and data governance for human data?",
    },
    asks: {
      ko: "실제로 사람 데이터를 다뤄 봤는지. 추상적으로 답하면 안 해 본 것으로 읽힙니다.",
      en: "Whether you have actually worked with human data. An abstract answer reads as never having done it.",
    },
    frame: {
      ko: "절차를 구체적으로 댑니다. 기관 윤리위원회 승인 범위, 동의서에 적힌 2차 활용 범위, 식별 정보 제거와 저장 위치 분리, 접근 권한 관리, 보관 기간과 폐기. 그리고 실제로 겪은 제약을 하나 듭니다. 동의 범위 밖이라 공개할 수 없었던 데이터라든지. 제약을 말할 수 있는 사람이 실제 경험자입니다.",
      en: "Be concrete: the scope of the ethics approval, what the consent form allowed for secondary use, de-identification and separate storage, access control, retention and disposal. Then one real constraint you hit, such as data you could not release because it fell outside consent. Naming a constraint is what marks real experience.",
    },
  },
];
