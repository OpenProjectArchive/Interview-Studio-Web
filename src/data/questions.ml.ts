import type { Question } from "../types";

/** ML · AI 전공 심층. 박사 면접과 리서치 직군 면접에서 공통으로 쓰인다. */
export const ML_QUESTIONS: Question[] = [
  {
    id: "m-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "편향-분산 트레이드오프를 미적분은 알지만 통계는 모르는 사람에게 설명해 보세요.",
      en: "Explain the bias-variance tradeoff to someone who knows calculus but not statistics.",
    },
    asks: {
      ko: "기초 개념을 외운 게 아니라 이해했는지. 설명 대상이 지정된 질문은 거의 항상 '가르칠 수 있는가'를 봅니다.",
      en: "Whether the basics are understood rather than memorised. A question with a named audience is always about whether you can teach.",
    },
    frame: {
      ko: "같은 데이터 생성 과정에서 데이터셋을 여러 번 뽑는다고 두고, 모델을 매번 다시 학습시킵니다. 예측이 평균적으로 정답에서 벗어난 정도가 편향, 데이터셋이 바뀔 때마다 예측이 흔들리는 정도가 분산. 모델을 유연하게 만들면 전자가 줄고 후자가 늡니다. 본인 연구에서 실제로 이 교환을 조정한 사례를 하나 붙이면 끝납니다.",
      en: "Imagine drawing the dataset many times from the same process and refitting each time. How far the predictions sit from the truth on average is bias; how much they swing as the dataset changes is variance. Flexibility trades one for the other. Close with a case from your own work where you tuned that trade deliberately.",
    },
    trap: {
      ko: "공식만 쓰고 끝내는 것. 그리고 '요즘 큰 모델은 이 트레이드오프를 따르지 않는다'는 말을 근거 없이 던지는 것(이중 하강을 언급할 거면 언제 관측되는지도 말해야 합니다).",
      en: "Writing the decomposition and stopping. Or asserting that large models do not obey it without support; if you raise double descent, say when it is actually observed.",
    },
  },
  {
    id: "m-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "트랜스포머에 위치 정보가 왜 필요한가요? 빼면 정확히 무엇이 망가지나요?",
      en: "Why does a transformer need positional information, and what breaks if you remove it?",
    },
    asks: {
      ko: "구조를 쓸 줄 아는 것과 왜 그렇게 생겼는지 아는 것의 차이. 이 질문은 어텐션의 순열 등변성을 이해했는지를 정확히 겨냥합니다.",
      en: "The difference between using the architecture and knowing why it looks like that. It aims precisely at whether you understand permutation equivariance of attention.",
    },
    frame: {
      ko: "어텐션은 토큰 집합에 대해 순열 등변이라서, 위치 정보가 없으면 입력 순서를 섞어도 각 토큰의 출력이 그대로 따라 섞일 뿐 값이 달라지지 않습니다. 즉 모델이 '고양이가 개를 물었다'와 '개가 고양이를 물었다'를 구분할 수 없습니다. 그다음 해법을 비교합니다. 절대 위치 임베딩, 상대 위치 편향, RoPE 같은 회전 방식, 그리고 각각이 학습 길이를 넘어선 외삽에서 어떻게 다른지.",
      en: "Attention is permutation equivariant over the token set, so without positional information shuffling the input just shuffles the outputs with it; the values do not change. The model cannot tell the cat bit the dog from the dog bit the cat. Then compare the fixes: absolute embeddings, relative position biases, rotary methods, and how they differ when you go past the trained length.",
    },
    probes: [
      { ko: "학습 때보다 긴 입력에서는 어떤 방식이 더 잘 버티나요? 왜죠?", en: "Which scheme holds up better beyond the training length, and why?" },
      { ko: "디코더의 인과 마스크만 있어도 위치 정보가 생기지 않나요?", en: "Does a causal mask alone give the decoder positional information?" },
    ],
  },
  {
    id: "m-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml", "neuro"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "의료 데이터셋에서 모델이 99% 정확도를 냈습니다. 가장 먼저 무엇을 묻겠습니까?",
      en: "Your model gets 99% accuracy on a medical dataset. What is your first question?",
    },
    asks: {
      ko: "좋은 숫자를 의심할 줄 아는지. 이 반사신경이 없는 지원자는 연구에서도 실무에서도 위험합니다.",
      en: "Whether you doubt a good number. A candidate without that reflex is a risk in research and in production.",
    },
    frame: {
      ko: "클래스 불균형부터 묻습니다(양성이 1%면 전부 음성이라 찍어도 99%). 그다음 누수: 같은 환자의 데이터가 학습과 테스트에 나뉘어 들어갔는지, 전처리 통계를 전체 데이터로 계산했는지, 촬영 기기나 병원이 라벨과 상관되어 있는지. 그리고 정확도 대신 무엇을 봐야 하는지 말합니다(민감도/특이도, PR 곡선, 운영 지점에서의 비용).",
      en: "Start with class balance: at one percent prevalence, always predicting negative gives ninety-nine. Then leakage: the same patient on both sides of the split, preprocessing statistics fitted on everything, scanner or site correlating with the label. Then say what to look at instead of accuracy: sensitivity and specificity, a PR curve, the cost at the operating point.",
    },
    trap: {
      ko: "'좋은 결과네요'로 받는 것. 그리고 환자 단위 분할을 빠뜨리는 것. 의료 데이터에서 가장 흔한 실수입니다.",
      en: "Taking it as good news, or forgetting patient-level splitting, which is the most common mistake in medical data.",
    },
  },
  {
    id: "m-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "배치 정규화가 왜 도움이 되는지 설명하고, 오히려 해가 되는 상황을 하나 말해 주세요.",
      en: "Explain why batch normalization helps, and name a setting where it hurts.",
    },
    asks: {
      ko: "교과서 설명을 그대로 외웠는지, 아니면 그 설명이 이후에 반박됐다는 것까지 아는지.",
      en: "Whether you memorised the textbook story or know that the story was later disputed.",
    },
    frame: {
      ko: "원 논문의 내부 공변량 이동 설명을 말하되, 이후 연구에서 그것이 주된 이유가 아니라는 반론이 나왔고 손실 지형을 매끄럽게 만드는 효과가 더 설득력 있다는 점까지 말합니다. 해가 되는 상황: 배치가 아주 작거나 1일 때, 배치 안의 샘플이 독립이 아닐 때(같은 환자, 같은 영상의 연속 프레임), 학습과 추론의 통계가 다를 때, 시퀀스 길이가 들쭉날쭉할 때. 그래서 레이어 정규화나 그룹 정규화를 씁니다.",
      en: "Give the internal covariate shift story from the paper, then note that later work disputed it as the main reason and that smoothing the loss landscape is the better-supported account. Where it hurts: very small or unit batches, samples within a batch that are not independent (same patient, consecutive frames), a mismatch between training and inference statistics, and ragged sequence lengths. Hence layer or group normalization.",
    },
    probes: [
      { ko: "추론 시에는 어떤 통계를 쓰나요? 그게 틀어지면 어떤 증상이 나타나죠?", en: "What statistics are used at inference, and what is the symptom when they drift?" },
    ],
  },
  {
    id: "m-05",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "파라미터 1만 개짜리 모델을 미세조정한 파운데이션 모델보다 선호할 때는 언제인가요?",
      en: "When would you prefer a ten-thousand-parameter model over a fine-tuned foundation model?",
    },
    asks: {
      ko: "도구를 상황에 맞게 고를 줄 아는지. 큰 모델을 반사적으로 집는 사람인지 아닌지.",
      en: "Whether you choose tools by situation, or reach for the large model by reflex.",
    },
    frame: {
      ko: "조건을 나열합니다. 지연시간이나 전력 예산이 빡빡한 온디바이스 환경, 규제상 해석이 필요한 경우(의료기기, 신용), 학습 데이터가 수백 건 수준이라 큰 모델이 암기하는 경우, 입력이 저차원 정형 데이터라 트리 기반이 더 강한 경우, 분포가 고정되어 있고 재학습 주기가 긴 경우, 그리고 유지보수 비용. 마지막으로 '먼저 작은 모델로 기준선을 잡고 큰 모델이 그걸 얼마나 이기는지 본다'는 순서를 말합니다.",
      en: "List conditions: tight latency or power budgets on device, regulatory need for interpretability, a few hundred labelled examples where the large model memorises, low-dimensional tabular input where trees still win, a fixed distribution with long retraining cycles, and maintenance cost. End with the order you would actually work in: small baseline first, then measure how much the large model beats it.",
    },
    trap: {
      ko: "'작은 모델이 빠르니까'만 말하는 것. 면접관은 정확도 외의 제약을 몇 가지나 떠올리는지를 셉니다.",
      en: "Only because it is faster. They are counting how many non-accuracy constraints you can name.",
    },
  },
  {
    id: "m-06",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "배포된 모델에서 분포 변화를 어떻게 감지하고 측정하겠습니까?",
      en: "How would you detect and measure distribution shift in a deployed model?",
    },
    asks: {
      ko: "라벨이 늦게 오거나 아예 안 오는 현실을 아는지. 연구만 해 본 사람과 운영해 본 사람이 갈립니다.",
      en: "Whether you know that labels arrive late or never. It separates people who have only trained models from people who have run them.",
    },
    frame: {
      ko: "먼저 어떤 변화인지 구분합니다. 입력 분포 변화, 라벨 분포 변화, 관계 자체의 변화. 라벨 없이 볼 수 있는 것부터: 입력 특징의 분포 거리(PSI, KS, MMD), 예측 분포와 신뢰도 히스토그램, 임베딩 공간에서의 이상치 비율. 라벨이 지연되어 들어오면 그때 성능을 소급 계산합니다. 그리고 경보 기준을 어떻게 정할지(절대 임계값이 아니라 과거 변동폭 대비)와 경보 후 행동(재학습, 롤백, 사람에게 넘기기)까지.",
      en: "First separate covariate shift, label shift, and concept drift. What you can watch without labels: distances on input features (PSI, KS, MMD), the prediction and confidence histograms, the share of outliers in embedding space. When delayed labels arrive, backfill the performance. Then how you set the alarm, against historical variation rather than a fixed threshold, and what the alarm triggers: retraining, rollback, or routing to a human.",
    },
    probes: [
      { ko: "입력 분포는 그대로인데 성능만 떨어지면 무슨 일이 벌어진 건가요?", en: "If the input distribution is unchanged but performance drops, what happened?" },
    ],
  },
  {
    id: "m-07",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "확산 모델이 최소화하는 손실이 무엇인지, 그 손실이 왜 샘플 생성으로 이어지는지 설명해 주세요.",
      en: "Explain what a diffusion model is doing, in terms of the loss it minimizes.",
    },
    asks: {
      ko: "유행하는 모델을 수식 수준에서 이해했는지. 말로만 아는 지원자를 걸러내는 대표적인 질문입니다.",
      en: "Whether you understand a fashionable model at the level of its objective. A standard filter for people who only know it verbally.",
    },
    frame: {
      ko: "전방 과정은 데이터에 정해진 스케줄로 가우시안 잡음을 더해 결국 순수 잡음으로 보내는 고정된 과정입니다. 학습은 잡음이 섞인 샘플과 시간 단계를 받아 '더해진 잡음'을 예측하는 회귀이고, 그 제곱 오차는 로그 가능도의 변분 하한과 연결됩니다. 그 잡음 예측은 스코어, 즉 로그 밀도의 기울기에 비례하므로, 학습이 끝나면 잡음에서 출발해 스코어 방향으로 조금씩 되돌리며 샘플을 만듭니다. 가능하면 왜 단순 MSE 가중이 실제로 잘 되는지도 언급합니다.",
      en: "The forward process is fixed: add Gaussian noise on a schedule until the sample is pure noise. Training is a regression that takes a noised sample and a timestep and predicts the noise that was added, and that squared error connects to a variational bound on the log likelihood. The predicted noise is proportional to the score, the gradient of the log density, so sampling starts from noise and steps back along the score. If you can, say why the simple MSE weighting works better in practice.",
    },
    probes: [
      { ko: "샘플링 단계 수를 줄이면 무엇이 희생되나요?", en: "What do you give up when you cut the number of sampling steps?" },
      { ko: "분류자 없는 가이던스는 무엇을 바꾸는 건가요?", en: "What does classifier-free guidance actually change?" },
    ],
  },
  {
    id: "m-08",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml", "neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "라벨이 500개뿐이고 라벨 없는 데이터는 많습니다. 어떻게 하겠습니까?",
      en: "You have 500 labeled examples and a lot of unlabeled data. What is your plan?",
    },
    asks: {
      ko: "실제 연구 환경에서 가장 흔한 조건을 다뤄 봤는지. 선택지를 비용 순서로 정렬할 수 있는지.",
      en: "Whether you have worked in the most common real research condition, and whether you can order the options by cost.",
    },
    frame: {
      ko: "싼 것부터 갑니다. ① 강한 기준선 먼저(사전학습 특징 + 선형 분류기, 교차검증) ② 데이터 증강과 일관성 정규화 ③ 자기지도 사전학습을 그 도메인 데이터로 ④ 의사 라벨링은 신뢰도 임계값과 확증 편향 점검을 붙여서 ⑤ 능동 학습으로 라벨 예산을 어디에 쓸지 고르기. 그리고 500개에서는 평가가 더 문제라는 점을 짚습니다. 반복 교차검증과 신뢰구간 없이는 0.02 차이를 믿을 수 없습니다.",
      en: "Cheapest first: a strong baseline (pretrained features plus a linear head, cross-validated), augmentation with consistency regularisation, self-supervised pretraining on the in-domain unlabelled data, pseudo-labelling with a confidence threshold and a check for confirmation bias, and active learning to decide where the labelling budget goes. Then point out that at five hundred examples evaluation is the harder problem: without repeated cross-validation and intervals you cannot believe a two-point difference.",
    },
    probes: [
      { ko: "의사 라벨링이 오히려 성능을 떨어뜨리는 경우는 언제인가요?", en: "When does pseudo-labelling make things worse?" },
    ],
  },
  {
    id: "m-09",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "과적합을 교과서 예시 말고 본인 연구의 사례로 설명해 주세요.",
      en: "Explain overfitting using an example from your own work, not a textbook.",
    },
    asks: {
      ko: "개념이 손에 붙어 있는지. 자기 데이터에서 과적합을 실제로 만난 사람은 설명이 구체적입니다.",
      en: "Whether the concept is in your hands. People who have actually met it in their own data describe it concretely.",
    },
    frame: {
      ko: "증상(학습 손실은 계속 내려가는데 검증 지표가 특정 시점부터 올라감), 내 데이터에서의 원인(샘플 수 대비 파라미터, 피험자 단위가 아닌 분할, 하이퍼파라미터를 테스트셋에서 고름), 그리고 조치와 그 효과를 숫자로. 테스트셋을 여러 번 들여다보면서 생긴 과적합을 고백하면 오히려 신뢰를 얻습니다.",
      en: "The symptom (training loss still falling while the validation metric turns), the cause in your data (parameters against sample size, a split that was not by subject, hyperparameters chosen on the test set), then what you did and what it bought you in numbers. Admitting the overfitting that came from looking at the test set repeatedly actually earns trust.",
    },
  },
  {
    id: "m-10",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "학습이 300스텝에서 손실이 NaN이 됩니다. 어떻게 추적하겠습니까?",
      en: "Walk me through how you would debug a training run whose loss becomes NaN at step 300.",
    },
    asks: {
      ko: "실제로 학습을 돌려 본 사람인지. 이 질문의 답은 경험이 없으면 지어낼 수 없습니다.",
      en: "Whether you have actually trained things. This answer cannot be faked without the experience.",
    },
    frame: {
      ko: "재현부터 고정합니다(시드와 데이터 순서를 고정해 같은 스텝에서 터지는지). 그다음 데이터인지 수치인지 가릅니다. 그 스텝의 배치를 꺼내 봅니다(라벨 이상값, 0으로 나눔, 길이 0 시퀀스, 패딩 전부인 샘플). 수치 쪽은 학습률과 워밍업, 그래디언트 노름 추이, 혼합정밀도에서 손실 스케일링, log와 sqrt와 softmax 안의 값, 어텐션 마스크가 한 행을 전부 막아 softmax가 0/0이 되는 경우. 순전파 각 층의 최대 절댓값을 찍어 어디서 처음 커지는지 봅니다.",
      en: "Pin reproduction first: fix the seed and data order and check it blows up at the same step. Then split data from numerics. Pull out that batch and look at it: an outlier label, a divide by zero, a zero-length sequence, an all-padding sample. On the numerics side: learning rate and warmup, the gradient norm trajectory, loss scaling under mixed precision, what goes into log, sqrt and softmax, and a fully masked attention row making softmax zero over zero. Log the max absolute activation per layer and find where it first grows.",
    },
    probes: [
      { ko: "그래디언트 클리핑으로 덮는 것과 원인을 찾는 것은 어떻게 다릅니까?", en: "How is clipping the gradient different from finding the cause?" },
    ],
  },
  {
    id: "m-11",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "벤치마크가 포화됐다는 말은 무슨 뜻이고, 그럴 때 무엇을 하나요?",
      en: "What does it mean for a benchmark to be saturated, and what do you do about it?",
    },
    asks: {
      ko: "평가를 설계할 줄 아는지. 모델을 만드는 사람보다 평가를 만드는 사람이 귀해서, 이 답이 좋으면 눈에 띕니다.",
      en: "Whether you can design an evaluation. People who build evaluations are scarcer than people who build models, so a good answer stands out.",
    },
    frame: {
      ko: "포화는 상위 모델 간 차이가 측정 잡음과 라벨 오류 범위 안으로 들어간 상태입니다. 먼저 상한을 확인합니다(사람 일치도, 라벨 오류율). 그다음 할 일: 어려운 부분집합 분리, 오류 유형별 분석, 적대적이거나 분포 밖 평가셋 추가, 오염 검사(학습 데이터에 테스트가 들어갔는지), 측정 대상을 바꾸기(정확도에서 보정, 견고성, 비용당 성능으로). 그리고 단일 숫자 대신 여러 축의 카드 형태로 보고하는 쪽으로 갑니다.",
      en: "Saturation means the gap between top models has fallen inside measurement noise and label error. Check the ceiling first: human agreement, label error rate. Then split out the hard subset, analyse error types, add adversarial or out-of-distribution sets, check for contamination, and change what you measure, from accuracy to calibration, robustness, or performance per unit cost. Report a card across axes instead of one number.",
    },
  },
  {
    id: "m-12",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "어떤 문제에서 교차 엔트로피 대신 랭킹 손실을 쓰는 것이 맞나요?",
      en: "When would you choose a ranking loss over cross-entropy?",
    },
    asks: {
      ko: "손실 함수를 제품 목표에서 역산할 수 있는지. 추천과 검색 쪽 직무에서 거의 반드시 나옵니다.",
      en: "Whether you can derive the loss from the product goal. Nearly guaranteed in search and recommendation roles.",
    },
    frame: {
      ko: "결정 규칙이 무엇인지부터 묻습니다. 절대적인 확률이 필요한가(의료 판정, 임계값 기반 경보), 아니면 순서만 필요한가(상위 10개 노출). 순서만 필요하면 랭킹 손실이 목표와 일치하고, 특히 양성이 희박할 때 교차 엔트로피는 대부분의 기울기를 쉬운 음성에 씁니다. 반대로 보정된 확률이 필요하면 교차 엔트로피를 쓰고, 필요하면 사후 보정을 붙입니다. 평가 지표도 같이 바뀌어야 한다는 점을 짚습니다.",
      en: "Start from the decision rule: do you need an absolute probability (a clinical call, a threshold alarm) or only an order (show the top ten)? If only the order matters, a ranking loss matches the objective, and with sparse positives cross-entropy spends most of its gradient on easy negatives. If you need calibrated probabilities, keep cross-entropy and add post-hoc calibration. Note that the evaluation metric has to move with the loss.",
    },
  },
  {
    id: "m-13",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "실험 두 개의 지표 차이가 0.4%p입니다. 이걸 개선이라고 보고해도 되나요?",
      en: "Two runs differ by 0.4 points on your metric. Can you report that as an improvement?",
    },
    asks: {
      ko: "통계적 사고가 몸에 있는지. 논문과 제품 모두에서 가장 자주 저질러지는 잘못이라 비중이 큽니다.",
      en: "Whether statistical thinking is a habit. It is the most frequently committed error in both papers and products.",
    },
    frame: {
      ko: "먼저 비교 대상의 변동폭을 알아야 한다고 말합니다. 같은 설정으로 시드만 바꿔 여러 번 돌렸을 때의 표준편차가 0.4보다 크면 그 차이는 아무 말도 하지 않습니다. 그다음 테스트셋 크기에서 오는 신뢰구간, 하이퍼파라미터 탐색 횟수에 따른 다중 비교, 그리고 '최고 실행'이 아니라 '평균과 분산'을 보고해야 한다는 점. 마지막으로 그 0.4%p가 제품에서 의미 있는 크기인지도 묻습니다.",
      en: "Say you need the variation of the comparison first: if reruns differing only in seed have a standard deviation above 0.4, the gap says nothing. Then the confidence interval implied by the test set size, the multiple comparisons implied by how many configurations you searched, and the rule that you report mean and spread rather than the best run. Finally, ask whether 0.4 points means anything downstream.",
    },
    trap: {
      ko: "'그 정도면 개선입니다'라고 답하는 것. 또는 시드를 한 번만 돌려 놓고 비교하는 것.",
      en: "Saying it counts as an improvement, or comparing single runs at all.",
    },
  },
  {
    id: "m-14",
    track: ["phd", "job"],
    region: ["us"],
    field: ["ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "대형 언어 모델의 평가에서 '오염'이 왜 다루기 까다로운 문제인가요?",
      en: "Why is contamination a hard problem in evaluating large language models?",
    },
    asks: {
      ko: "최근 평가 논의의 쟁점을 따라가고 있는지. 그리고 '모르는 것을 모른다고 말하는지'.",
      en: "Whether you follow current evaluation debates, and whether you can say what is not known.",
    },
    frame: {
      ko: "학습 데이터가 공개되지 않으면 오염을 직접 확인할 수 없다는 점이 출발점입니다. 탐지 방법들(n-gram 중복, 정답 순서를 섞었을 때의 성능 변화, 문항을 바꿔 쓴 변형에서의 하락, 멤버십 추론)과 각 방법의 한계를 말합니다. 그리고 현실적인 대응: 공개 이후에 만들어진 평가셋, 비공개 홀드아웃, 동형 문제 자동 생성, 절대 점수 대신 상대 비교. 어디까지가 아직 미해결인지 솔직하게 말하는 것이 이 질문에서는 가점입니다.",
      en: "Start from the fact that without the training corpus you cannot verify contamination directly. Cover the detection attempts (n-gram overlap, sensitivity to shuffling answer order, the drop on rewritten variants, membership inference) and the limits of each. Then the practical responses: evaluation sets built after a release, private holdouts, generating isomorphic items, and relative rather than absolute scoring. Saying plainly what remains unsolved scores well here.",
    },
  },
];
