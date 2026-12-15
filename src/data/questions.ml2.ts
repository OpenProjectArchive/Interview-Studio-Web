import type { Question } from "../types";

/** ML·AI 심층 2차분. 연구직과 응용 연구/엔지니어링 양쪽에서 실제로 나오는 범위. */
export const ML2_QUESTIONS: Question[] = [
  {
    id: "m2-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "편향-분산 분해를 설명하고, 현대 딥러닝에서 그 그림이 왜 어긋나는지 말해 주세요.",
      en: "Explain the bias-variance decomposition, and why the picture breaks in modern deep learning.",
    },
    asks: {
      ko: "교과서 지식과 현재 이해를 둘 다 들고 있는지. 앞부분만 답하면 2010년에서 멈춘 사람이 됩니다.",
      en: "Whether you hold both the textbook and the current understanding. Stopping at the first half dates you to 2010.",
    },
    frame: {
      ko: "기대 오차를 편향 제곱 + 분산 + 잡음으로 나눕니다. 고전적으로는 모델 복잡도를 키우면 편향이 줄고 분산이 커져 U자 곡선이 나옵니다. 그런데 과매개변수 영역에서는 보간점을 지나 다시 오차가 내려가는 이중 하강이 관측됩니다. 그래서 '매개변수 수'가 복잡도의 좋은 척도가 아니라는 쪽으로 논의가 옮겨갔다고 정리합니다.",
      en: "Expected error splits into squared bias, variance, and noise. Classically, more capacity lowers bias and raises variance, giving a U curve. In the overparameterised regime error falls again past the interpolation point, which is double descent. Close by saying the discussion moved to parameter count being a poor measure of complexity.",
    },
    probes: [
      { ko: "그럼 무엇이 더 나은 복잡도 척도일까요?", en: "What would be a better measure of complexity?" },
    ],
  },
  {
    id: "m2-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "배치 정규화는 왜 효과가 있나요? 그리고 언제 쓰면 안 되나요?",
      en: "Why does batch normalisation work, and when should you not use it?",
    },
    asks: {
      ko: "원 논문의 설명을 그대로 외웠는지, 이후 반박까지 읽었는지. 그리고 실무에서 배치 통계가 깨지는 경우를 아는지.",
      en: "Whether you recite the original explanation or know the later pushback, and whether you know when batch statistics break.",
    },
    frame: {
      ko: "원 논문은 내부 공변량 이동을 이유로 들었지만, 이후 연구는 손실 표면을 매끄럽게 만들어 더 큰 학습률을 쓸 수 있게 하는 효과가 본질에 가깝다고 봅니다. 쓰면 안 되는 경우: 배치가 아주 작을 때, 배치 안의 샘플이 독립이 아닐 때, 학습과 추론의 통계가 달라지는 상황, 순환 구조. 대안으로 레이어/그룹 정규화를 듭니다.",
      en: "The original paper blamed internal covariate shift; later work argues the real effect is smoothing the loss surface so larger learning rates become usable. Avoid it when batches are tiny, when samples in a batch are not independent, when train and inference statistics diverge, and in recurrent structures. Name layer or group normalisation as the alternative.",
    },
  },
  {
    id: "m2-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "어텐션이 왜 합성곱이나 순환 구조보다 잘 작동하나요? 그 대가는 무엇인가요?",
      en: "Why does attention beat convolution or recurrence, and what does it cost?",
    },
    asks: {
      ko: "구조를 비용과 함께 이해하는지. 장점만 말하면 유행을 따라간 사람으로 읽힙니다.",
      en: "Whether you understand an architecture together with its cost. Listing only advantages reads as following fashion.",
    },
    frame: {
      ko: "임의의 두 위치 사이 경로 길이가 상수라서 장거리 의존을 바로 쓴다는 점, 그리고 연산이 병렬화된다는 점이 핵심입니다. 대가는 시퀀스 길이에 대한 제곱 비용과 메모리, 그리고 귀납 편향이 약해서 데이터가 많이 필요하다는 것. 합성곱의 지역성 가정은 데이터가 적을 때 오히려 유리하다는 점까지 말하면 균형이 잡힙니다.",
      en: "The path length between any two positions is constant, so long-range dependence is directly available, and the computation parallelises. The cost is quadratic time and memory in sequence length, and a weak inductive bias that demands data. Adding that convolutional locality is an advantage when data is scarce balances it.",
    },
  },
  {
    id: "m2-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "학습이 발산합니다. 무엇부터 확인하나요?",
      en: "Your training diverges. What do you check first?",
    },
    asks: {
      ko: "디버깅 순서. 좋은 답은 비용이 싼 것부터 확인하고, 하나씩 가릅니다.",
      en: "Debugging order. A good answer checks the cheap things first and isolates one variable at a time.",
    },
    frame: {
      ko: "순서가 핵심입니다. ① 손실이 NaN인지 폭증인지 구분 ② 입력 데이터에 NaN이나 극단값이 있는지 ③ 학습률을 10분의 1로 ④ 작은 배치 하나에 과적합이 되는지(안 되면 구현 버그) ⑤ 그래디언트 노름 추적, 폭발이면 클리핑 ⑥ 수치 안정성(로그에 0, 소프트맥스 전 값 범위, 혼합 정밀도) ⑦ 초기화와 정규화. ④번을 말하는 사람이 실제로 모델을 디버깅해 본 사람입니다.",
      en: "Order is the answer: is it NaN or a blow-up; are there NaNs or extreme values in the input; drop the learning rate tenfold; can it overfit one small batch (if not, it is an implementation bug); track gradient norms and clip if they explode; check numerical stability (log of zero, pre-softmax ranges, mixed precision); then initialisation and normalisation. Mentioning the overfit-one-batch step marks someone who has actually debugged a model.",
    },
  },
  {
    id: "m2-05",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "클래스 불균형이 심한 문제를 어떻게 다루겠습니까?",
      en: "How would you handle a severely imbalanced classification problem?",
    },
    asks: {
      ko: "기법 나열이 아니라 문제 정의부터 다시 보는지. 대부분의 불균형 문제는 지표 선택의 문제입니다.",
      en: "Whether you re-examine the problem rather than list techniques. Most imbalance problems are metric problems.",
    },
    frame: {
      ko: "지표부터 바꿉니다. 정확도 대신 정밀도-재현율 곡선 아래 면적, 그리고 실제 비용 비율이 정해지면 그 비용으로 임계값을 고릅니다. 그다음 기법: 클래스 가중치, 리샘플링, 어려운 음성 샘플 마이닝. 마지막으로 '그 불균형이 실제 분포라면 손대지 말고 임계값만 조정하는 게 맞다'는 점을 짚습니다. 학습 분포를 바꾸면 확률 보정이 깨집니다.",
      en: "Change the metric first: area under the precision-recall curve instead of accuracy, and once the real cost ratio is known, pick the threshold from that cost. Then the techniques: class weights, resampling, hard negative mining. Finish by noting that if the imbalance is the true distribution, you adjust the threshold rather than the data, because resampling breaks calibration.",
    },
    probes: [{ ko: "리샘플링을 하면 확률 출력이 어떻게 되나요?", en: "What happens to the predicted probabilities if you resample?" }],
  },
  {
    id: "m2-06",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "모델의 확률 출력이 보정되어 있다는 것은 무슨 뜻인가요? 어떻게 확인하나요?",
      en: "What does it mean for a model's probabilities to be calibrated, and how do you check?",
    },
    asks: {
      ko: "확률을 점수로만 쓰는지, 확률로 쓰는지. 의료나 금융처럼 결정이 걸린 문제에서는 반드시 묻습니다.",
      en: "Whether you use probabilities as scores or as probabilities. In medicine or finance, where decisions follow, it always comes up.",
    },
    frame: {
      ko: "0.7이라고 말한 사건들 중 실제로 70%가 일어나야 한다는 뜻입니다. 확인은 신뢰도 구간별로 묶어 예측 확률과 실제 빈도를 그리는 보정 곡선, 요약은 기대 보정 오차나 브라이어 점수. 보정 방법은 온도 스케일링, 플랫 스케일링, 등위 회귀. 그리고 '분류 성능이 좋은 모델도 보정은 나쁠 수 있다'는 점, 특히 현대 신경망이 과신하는 경향을 덧붙입니다.",
      en: "Among the cases you called 0.7, about seventy percent should occur. Check it with a reliability diagram binning predictions against observed frequency, summarised by expected calibration error or the Brier score. Fix it with temperature scaling, Platt scaling, or isotonic regression. Add that a model can discriminate well and still be badly calibrated, and that modern networks tend to be overconfident.",
    },
  },
  {
    id: "m2-07",
    track: ["phd", "job"],
    region: ["us"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "분포 밖 입력을 어떻게 탐지하겠습니까?",
      en: "How would you detect out-of-distribution inputs?",
    },
    asks: {
      ko: "모델을 배포해 본 적 있는지. 그리고 이 문제가 근본적으로 어렵다는 것을 아는지.",
      en: "Whether you have deployed a model, and whether you know this problem is fundamentally hard.",
    },
    frame: {
      ko: "접근을 층으로 나눕니다. 출력 기반(최대 소프트맥스 확률, 엔트로피, 에너지 점수), 특징 공간 기반(마할라노비스 거리, 최근접 이웃 거리), 앙상블이나 MC 드롭아웃의 불일치, 그리고 별도의 밀도 모형. 그다음 한계를 말합니다. 신경망은 완전히 낯선 입력에도 높은 확신을 주는 경우가 많고, 생성 모형의 우도는 OOD 탐지에 신뢰하기 어렵다는 보고가 있습니다. 결국 실무에서는 입력 분포 모니터링과 사람 검토 경로를 같이 둡니다.",
      en: "Layer the approaches: output-based (max softmax probability, entropy, energy scores), feature-space (Mahalanobis or nearest-neighbour distance), disagreement across an ensemble or MC dropout, and a separate density model. Then the limits: networks are often confident on completely unfamiliar inputs, and generative likelihoods have proved unreliable for this. In practice you pair input monitoring with a human review path.",
    },
  },
  {
    id: "m2-08",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "자기지도 학습은 왜 작동하나요? 어떤 신호로 학습되는 건가요?",
      en: "Why does self-supervised learning work? What is the signal?",
    },
    asks: {
      ko: "유행하는 방법의 작동 원리를 설명할 수 있는지. 그리고 좋은 사전 과제의 조건을 아는지.",
      en: "Whether you can explain why a popular method works, and what makes a good pretext task.",
    },
    frame: {
      ko: "핵심은 데이터 자체가 가진 구조를 예측 과제로 바꿔서 라벨 없이 지도 신호를 만든다는 것. 좋은 사전 과제의 조건은 '풀려면 우리가 원하는 표현이 필요하지만, 지름길로는 못 푸는 것'입니다. 대조 학습에서 쓰는 증강은 무엇을 불변으로 볼지 정의하는 설계 선택이고, 그래서 증강 선택이 성능을 지배합니다. 붕괴를 막는 장치(음성 샘플, 정지 그래디언트, 분산 정규화)도 같이 언급합니다.",
      en: "You turn structure already in the data into a prediction task, which manufactures supervision without labels. A good pretext task is one you cannot solve by a shortcut but can solve with the representation you want. In contrastive learning the augmentations define what should be invariant, which is why the choice of augmentation dominates performance. Mention the anti-collapse devices too: negatives, stop-gradient, variance regularisation.",
    },
  },
  {
    id: "m2-09",
    track: ["phd", "job"],
    region: ["us"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "대형 언어 모델의 환각은 왜 생기나요? 완전히 없앨 수 있나요?",
      en: "Why do large language models hallucinate, and can it be removed entirely?",
    },
    asks: {
      ko: "유행어로 답하는지, 학습 목표에서 설명하는지. 그리고 '완전히'라는 단어에 대해 정직한지.",
      en: "Whether you answer with a buzzword or from the training objective, and whether you are honest about the word entirely.",
    },
    frame: {
      ko: "학습 목표가 다음 토큰의 우도이지 사실성이 아니라는 데서 출발합니다. 그러니 모델은 그럴듯한 연속을 생성하도록 최적화되어 있고, 자기가 모른다는 사실을 표현할 유인이 약합니다. 사후 정렬이 '모르겠습니다'를 억제하는 방향으로 작용할 수도 있다는 점도 언급합니다. 완화 수단: 검색 증강, 인용 강제, 불확실성 보정, 자기 일치성 검사, 도구 사용. 완전 제거는 어렵다고 정직하게 말하고, 대신 '검증 가능한 형태로 출력을 바꾸는 것'이 실무적 방향이라고 정리합니다.",
      en: "Start from the objective: next-token likelihood, not truth. The model is optimised to produce plausible continuations and has little incentive to express not knowing; post-training can even suppress refusals. Mitigations: retrieval, forced citation, calibrated uncertainty, self-consistency checks, tool use. Say honestly that full removal is not on offer, and that the practical direction is making outputs verifiable.",
    },
  },
  {
    id: "m2-10",
    track: ["phd", "job"],
    region: ["us"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "모델 평가에서 데이터 오염을 어떻게 확인하나요?",
      en: "How do you check for data contamination in an evaluation?",
    },
    asks: {
      ko: "벤치마크 숫자를 의심하는지. 대규모 사전학습 시대에 가장 중요한 평가 질문이 됐습니다.",
      en: "Whether you doubt benchmark numbers. In the era of large-scale pretraining it has become the central evaluation question.",
    },
    frame: {
      ko: "직접 확인: 학습 코퍼스에서 n-gram이나 해시로 테스트 항목 검색. 간접 확인: 공개 시점 이후에 만들어진 데이터에서의 성능과 비교, 같은 난이도로 새로 만든 변형 문제에서의 성능 낙차, 문제의 뒷부분을 생성시켜 원문을 복원하는지 보기, 보기 순서를 섞었을 때 성능이 무너지는지. 그리고 '오염이 없다고 증명할 수는 없고, 있을 가능성을 줄이는 설계만 가능하다'고 정리합니다.",
      en: "Direct: search the training corpus for test items by n-gram or hash. Indirect: compare performance on data created after the cutoff, measure the drop on freshly written variants of the same difficulty, see whether the model completes a test item verbatim, and check whether shuffling answer options collapses the score. Then note that you cannot prove absence of contamination, only design to reduce it.",
    },
  },
  {
    id: "m2-11",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "추론 비용을 10분의 1로 줄여야 합니다. 어떤 수단이 있고 각각 무엇을 잃나요?",
      en: "You must cut inference cost tenfold. What are the options and what does each cost you?",
    },
    asks: {
      ko: "성능 외에 비용 축으로 생각할 수 있는지. 실무 ML 직무에서 거의 반드시 나옵니다.",
      en: "Whether you can think along the cost axis as well as accuracy. Nearly guaranteed in applied ML roles.",
    },
    frame: {
      ko: "수단을 비용-손실 쌍으로 나열합니다. 양자화(정확도 소폭, 하드웨어 의존), 증류(작은 모델, 분포 밖 성능 손실), 가지치기(구조적이어야 실제 속도 이득), 캐싱과 조기 종료(요청 분포에 의존), 배치 크기와 하드웨어 교체(지연 시간 증가), 그리고 애초에 더 작은 모델로 되는 요청을 라우팅하기. 마지막 항목이 보통 가장 큰 이득인데 가장 적게 언급됩니다.",
      en: "List them as cost-loss pairs: quantisation (small accuracy hit, hardware-dependent), distillation (smaller model, worse out-of-distribution), pruning (only structured pruning actually speeds things up), caching and early exit (depends on the request distribution), batching and different hardware (latency goes up), and routing easy requests to a smaller model. That last one usually gives the largest win and is mentioned least.",
    },
  },
  {
    id: "m2-12",
    track: ["phd", "job"],
    region: ["us"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "강화학습에서 보상 설계가 왜 어려운가요?",
      en: "Why is reward design hard in reinforcement learning?",
    },
    asks: {
      ko: "목적 함수와 실제 의도의 간극을 이해하는지. 정렬 문제의 기술적 핵심이기도 합니다.",
      en: "Whether you understand the gap between an objective and an intention. It is also the technical core of alignment.",
    },
    frame: {
      ko: "우리가 쓸 수 있는 보상은 의도의 대리 지표라서, 최적화 압력이 세지면 대리 지표와 의도가 갈라집니다(굿하트). 구체적 실패 양상을 댑니다. 보상 해킹, 희소 보상에서의 탐색 실패, 보상 성형이 최적 정책을 바꿔 버리는 경우, 다목적 사이의 암묵적 가중치. 대응으로는 선호 기반 학습, 제약 조건으로 분리하기, 사람 검토 경로를 듭니다.",
      en: "Any reward you can write is a proxy for the intention, and under enough optimisation pressure the two come apart, which is Goodhart's law. Give the concrete failure modes: reward hacking, exploration failure under sparse reward, shaping that changes the optimal policy, and implicit weights between competing objectives. Counters: preference-based learning, moving requirements into constraints, a human review path.",
    },
  },
  {
    id: "m2-13",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "교차 검증을 쓰면 안 되는 경우는 언제인가요?",
      en: "When should you not use cross-validation?",
    },
    asks: {
      ko: "표준 절차를 기계적으로 적용하는지, 가정을 따지는지. 시계열이나 피험자 데이터에서 여기서 사고가 납니다.",
      en: "Whether you apply a standard procedure mechanically or check its assumptions. Accidents happen here with time series and subject data.",
    },
    frame: {
      ko: "교차 검증은 표본이 교환 가능하다고 가정합니다. 깨지는 경우: 시계열(미래가 과거를 훈련시킴 → 시간 순 분할), 같은 피험자/환자/사용자의 여러 샘플(→ 그룹 단위 분할), 공간 상관, 중복 데이터, 전처리를 분할 전에 한 경우. 각각에 올바른 대안을 짝지어 말하면 완성됩니다.",
      en: "Cross-validation assumes exchangeable samples. It breaks for time series (the future trains the past, so split by time), repeated samples from the same subject or user (split by group), spatial correlation, duplicated data, and any preprocessing done before the split. Pair each with the right alternative.",
    },
    trap: {
      ko: "정규화나 특징 선택을 전체 데이터에서 먼저 하고 교차 검증을 하는 것. 가장 흔한 누수입니다.",
      en: "Normalising or selecting features on the full data before cross-validating. The most common leak there is.",
    },
  },
  {
    id: "m2-14",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "오프라인 평가에서는 좋았는데 온라인에서는 효과가 없었습니다. 왜 그럴까요?",
      en: "It looked good offline and did nothing online. Why?",
    },
    asks: {
      ko: "오프라인과 온라인의 간극을 아는지. 추천, 검색, 광고 쪽 면접의 단골입니다.",
      en: "Whether you know the offline-online gap. A staple in recommendation, search, and ads interviews.",
    },
    frame: {
      ko: "원인을 분류합니다. ① 로그 데이터가 기존 정책에 의해 편향됨(피드백 루프) ② 오프라인 지표가 사용자 행동과 상관이 약함 ③ 지연 효과(단기 클릭은 올랐지만 장기 유지가 떨어짐) ④ 학습-서빙 간 특징 불일치 ⑤ 지연 시간 증가로 인한 손실 ⑥ 실험 설계 문제(검정력 부족, 간섭). 그다음 어떤 것부터 확인할지 순서를 댑니다.",
      en: "Classify the causes: logged data biased by the incumbent policy (the feedback loop), an offline metric weakly correlated with behaviour, delayed effects (clicks up, retention down), train-serve feature skew, latency cost eating the gain, and experiment design issues (underpowered, interference). Then give the order you would check them in.",
    },
  },
  {
    id: "m2-15",
    track: ["phd", "job"],
    region: ["us"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "해석가능성 기법들을 얼마나 믿나요?",
      en: "How much do you trust interpretability methods?",
    },
    asks: {
      ko: "도구를 비판적으로 쓰는지. '어텐션 가중치를 보면 됩니다'로 답하면 최근 논의를 모르는 것입니다.",
      en: "Whether you use tools critically. Answering just look at the attention weights means you have missed the last several years.",
    },
    frame: {
      ko: "기법을 두 종류로 가릅니다. 설명을 생성하는 사후 기법(돌출맵, LIME, SHAP, 어텐션)과 모델 내부를 직접 검증하는 접근(개입, 활성화 패치, 회로 분석). 전자의 문제는 충실성을 보장하지 않는다는 것이고, 돌출맵이 모델을 무작위화해도 비슷하게 나온다는 위생 검사 실패 보고가 있습니다. 그래서 '설명이 그럴듯한가'가 아니라 '그 설명대로 개입하면 예측이 바뀌는가'로 검증해야 한다고 정리합니다.",
      en: "Split them in two: post-hoc explanations (saliency, LIME, SHAP, attention) and methods that test the model directly (interventions, activation patching, circuit analysis). The first kind does not guarantee faithfulness; saliency maps have failed sanity checks by looking similar under randomised models. So the test is not whether an explanation is plausible but whether intervening as it describes changes the prediction.",
    },
  },
  {
    id: "m2-16",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "손실 함수를 직접 설계해야 한다면 무엇을 고려하나요?",
      en: "If you had to design a loss function, what would you consider?",
    },
    asks: {
      ko: "최적화와 목적을 연결해서 볼 수 있는지. 기성 손실만 써 온 사람과 갈립니다.",
      en: "Whether you connect the objective to the optimisation. It separates people who have only used off-the-shelf losses.",
    },
    frame: {
      ko: "축을 나눕니다. ① 실제 의사결정 비용과 일치하는가 ② 미분 가능하고 그래디언트가 죽지 않는가(포화 구간) ③ 이상치에 얼마나 민감한가(제곱 대 후버) ④ 스케일과 클래스 불균형에 어떻게 반응하는가 ⑤ 최적해가 우리가 원하는 양인가(제곱 오차는 조건부 평균, 절대 오차는 중앙값, 분위 손실은 분위수) ⑥ 여러 항을 합칠 때 가중치가 무엇을 암묵적으로 결정하는가. ⑤번을 아는 사람이 드뭅니다.",
      en: "Separate the axes: does it match the real decision cost; is it differentiable with gradients that do not die in saturation; how sensitive is it to outliers (squared versus Huber); how does it react to scale and imbalance; is its minimiser the quantity you want (squared error gives the conditional mean, absolute error the median, pinball a quantile); and when terms are summed, what do the weights silently decide. Few candidates know the fifth.",
    },
  },
  {
    id: "m2-17",
    track: ["phd"],
    region: ["us"],
    field: ["ml"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "'우리 방법이 SOTA를 달성했다'는 주장을 어떻게 검증하겠습니까?",
      en: "How would you scrutinise a claim of state-of-the-art?",
    },
    asks: {
      ko: "논문 심사 능력. 박사과정 면접에서 논문 하나를 주고 비판하게 하는 라운드가 있는 곳이 많습니다.",
      en: "Reviewing ability. Many PhD interviews include a round where you are handed a paper and asked to criticise it.",
    },
    frame: {
      ko: "확인 목록을 댑니다. 베이스라인에 같은 탐색 예산을 썼는가, 여러 시드의 분산과 신뢰구간이 보고됐는가, 테스트셋을 몇 번 봤는가, 추가 데이터나 사전학습 차이가 있는가, 계산량이 공정한가, 개선폭이 분산보다 큰가, 제거 실험이 주장과 일치하는가. 그리고 '어떤 추가 실험 하나를 요구하겠는가'로 마무리하면 리뷰어처럼 들립니다.",
      en: "Give the checklist: did the baselines get the same search budget, are seeds, spread and intervals reported, how many times was the test set touched, is there extra data or a different pretraining, is the compute comparable, is the gain larger than the variance, do the ablations support the claim. Close by naming the single extra experiment you would request; that is how a reviewer speaks.",
    },
  },
  {
    id: "m2-18",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml", "neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "데이터가 아주 적을 때(샘플 수백 개) 어떤 접근을 택하겠습니까?",
      en: "With only a few hundred samples, what approach would you take?",
    },
    asks: {
      ko: "대규모 데이터 전제 없이 생각할 수 있는지. 생체신호, 의료, 실험 데이터에서는 이게 기본 상황입니다.",
      en: "Whether you can think without assuming scale. In biosignal, clinical and experimental data this is the normal situation.",
    },
    frame: {
      ko: "순서를 뒤집습니다. 먼저 강한 귀납 편향을 넣습니다. 도메인 특징 설계, 단순한 모델, 사전학습 표현에 선형 분류기만 얹기. 정규화를 세게 걸고, 평가는 반복 교차 검증이나 부트스트랩으로 불확실성까지 보고합니다. 데이터 증강은 그 도메인에서 물리적으로 타당한 변환만. 그리고 '이 표본 수로 검출 가능한 효과 크기'를 먼저 계산해서, 애초에 답할 수 있는 질문인지 확인한다고 말하면 수준이 올라갑니다.",
      en: "Invert the order: put the inductive bias in first with domain features, a simple model, or a linear head on a pretrained representation. Regularise hard, and evaluate with repeated cross-validation or bootstrapping so you report uncertainty. Augment only with transformations that are physically valid in that domain. Saying you would first compute the effect size this sample can detect, to see whether the question is answerable at all, raises the level.",
    },
  },
];
