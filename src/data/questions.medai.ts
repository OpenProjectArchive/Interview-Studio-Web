import type { Question } from "../types";

/** 의료 AI · 임상 적용. 모델 성능보다 "병원에서 실제로 쓸 수 있는가"를 묻는 질문들. */
export const MEDAI_QUESTIONS: Question[] = [
  {
    id: "md-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "AUC 0.95인 모델을 병원에 넣자고 합니다. 무엇을 더 물어보겠습니까?",
      en: "Someone proposes deploying a model with 0.95 AUC in a hospital. What else do you ask?",
    },
    asks: {
      ko: "지표와 임상적 유용성을 구분하는지. 의료 AI 면접의 핵심 질문이고, 여기서 갈립니다.",
      en: "Whether you separate a metric from clinical usefulness. The core question in clinical AI interviews.",
    },
    frame: {
      ko: "질문을 층으로 쌓습니다. 어떤 집단에서 측정했나(외부 기관 검증이 있나, 유병률이 다른 곳에서도 되나), 비교 대상이 무엇인가(기존 임상 점수나 당직의보다 나은가, 아니면 그냥 무작위보다 나은가), 운영점은 어디로 잡았고 그 지점에서 민감도·특이도·양성예측도는 얼마인가, 유병률이 낮으면 양성예측도가 무너진다는 점, 그리고 이 예측으로 임상의가 무엇을 다르게 하는가. 마지막 질문이 가장 중요합니다. 행동이 바뀌지 않으면 정확도는 의미가 없습니다.",
      en: "Stack the questions. On which population was it measured — is there external validation, does it hold where prevalence differs? Against what baseline — better than the existing clinical score or the on-call resident, or just better than chance? Where is the operating point, and what are sensitivity, specificity and PPV there — remembering PPV collapses at low prevalence? And what does a clinician do differently given the prediction? The last one matters most: if no action changes, accuracy is irrelevant.",
    },
    trap: {
      ko: "지표 자체를 더 파고드는 데서 끝나는 답. 임상에서는 '이 경보를 받고 무엇을 하는가'와 '하루에 몇 번 울리는가'가 채택을 결정합니다.",
      en: "Stopping at a deeper discussion of metrics. Adoption is decided by what the clinician does with the alert and how many times a day it fires.",
    },
    probes: [
      { ko: "경보 피로는 어떻게 측정하나요?", en: "How would you measure alert fatigue?" },
    ],
  },
  {
    id: "md-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "의료 데이터에서 데이터 누수가 생기는 경로를 아는 대로 말해 주세요.",
      en: "Name the ways data leakage creeps into medical datasets.",
    },
    asks: {
      ko: "의료 데이터를 직접 다뤄 봤는지. 이 분야는 누수의 형태가 독특하고, 논문 상당수가 여기서 무너집니다.",
      en: "Whether you have handled medical data. Leakage here takes peculiar forms, and many papers fall to it.",
    },
    frame: {
      ko: "유형을 구체적으로 나열합니다. 환자 단위가 아니라 영상 단위로 분할해서 같은 환자가 양쪽에 들어가는 것, 같은 장비·기관에서 온 데이터가 라벨과 상관되어 기기 특성을 학습하는 것, 전처리(정규화, 결측 대체, 특징 선택)를 분할 전에 수행하는 것, 미래 정보가 들어간 변수(퇴원 시점에만 기록되는 코드, 진단 후에 처방된 약), 그리고 영상 안의 텍스트나 표식(흉부 사진의 휴대용 표시가 중증도를 알려 주는 식). 마지막 예시를 들면 실제 경험자로 읽힙니다.",
      en: "List the forms concretely: splitting by image rather than patient so one patient lands on both sides; data from one scanner or site correlated with the label so the model learns the device; preprocessing (normalisation, imputation, feature selection) applied before the split; variables carrying future information (codes recorded only at discharge, drugs prescribed after diagnosis); and markers inside the image itself — a \"portable\" tag on a chest film proxying for severity. Giving that last example reads as lived experience.",
    },
  },
  {
    id: "md-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "모델이 배포 후 성능이 떨어졌습니다. 의료 환경에서 특히 의심할 원인은 무엇인가요?",
      en: "Performance drops after deployment. In a clinical setting, what do you suspect first?",
    },
    asks: {
      ko: "의료 데이터의 비정상성을 아는지. 일반 ML 답(분포 이동)에서 한 단계 더 내려가야 합니다.",
      en: "Whether you know how non-stationary clinical data is. The generic ML answer needs one more level down.",
    },
    frame: {
      ko: "의료 특유의 원인을 댑니다. 장비·프로토콜 교체(스캐너 업그레이드, 검사실 시약 변경), 코딩 체계 변경, 전자의무기록 시스템 업데이트로 변수 의미가 바뀜, 계절성과 유행(감염병 유행기에 유병률 급변), 진료 지침 개정으로 치료 패턴 자체가 변함, 그리고 모델 자체가 만든 피드백(경보를 보고 조기 개입하면 예측한 사건이 덜 일어나 모델이 틀린 것처럼 보임). 마지막 항목은 거의 아무도 말하지 않습니다. 그리고 감시 방법을 붙입니다. 라벨 없이 볼 수 있는 입력 분포 모니터링과 예측 분포 모니터링.",
      en: "Name the clinically specific causes: a device or protocol change (scanner upgrade, new lab reagent), a coding-system revision, an EHR update that silently changes what a field means, seasonality and outbreaks shifting prevalence, guideline changes that alter treatment patterns, and feedback created by the model itself — acting early on the alert means the predicted event happens less, so the model looks wrong. Almost nobody mentions that last one. Then attach the monitoring: input-distribution and prediction-distribution tracking, which need no labels.",
    },
  },
  {
    id: "md-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "임상의가 모델을 믿지 않습니다. 설명가능성이 답이 될까요?",
      en: "Clinicians do not trust the model. Is explainability the answer?",
    },
    asks: {
      ko: "설명가능성을 유행어로 쓰는지, 그 한계를 아는지. 날카로운 면접관이 좋아하는 질문입니다.",
      en: "Whether explainability is a buzzword to you or something whose limits you know. Sharp interviewers like this one.",
    },
    frame: {
      ko: "먼저 신뢰의 근거가 무엇인지 되묻습니다. 임상의가 믿는 것은 대개 설명이 아니라 검증입니다. 전향적 연구 결과, 자기 기관 데이터에서의 성능, 그리고 틀렸을 때의 양상. 사후 설명 기법(saliency, SHAP)이 왜 부족한지도 말합니다. 모델이 실제로 쓴 근거와 일치한다는 보장이 없고, 같은 입력에 대해 기법마다 다른 설명을 내놓으며, 임상의가 설명을 보고 잘못된 확신을 갖는 역효과도 보고되어 있습니다. 그래서 순서를 뒤집습니다. 설명보다 불확실성 표시, 적용 범위 명시, 실패 사례 공개, 그리고 임상의가 모델과 불일치할 때 어떻게 하라는 지침. 설명이 필요한 자리(규제, 이의 제기)도 인정합니다.",
      en: "First ask back what trust is actually built on. Clinicians mostly trust validation, not explanation: prospective results, performance on their own site's data, and the shape of its mistakes. Then say why post-hoc methods (saliency, SHAP) fall short — no guarantee they reflect what the model used, different methods disagreeing on the same input, and documented cases of explanations inducing misplaced confidence. So invert the order: uncertainty display, a stated scope of applicability, published failure cases, and guidance for when the clinician disagrees with the model. Grant the places explanation genuinely is required — regulation, contestability.",
    },
  },
  {
    id: "md-05",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "모델이 특정 환자군에서 더 나쁘게 작동합니다. 어떻게 접근하나요?",
      en: "The model performs worse for one patient group. How do you approach that?",
    },
    asks: {
      ko: "공정성을 구호가 아니라 측정과 설계의 문제로 다루는지.",
      en: "Whether fairness is a slogan to you or a matter of measurement and design.",
    },
    frame: {
      ko: "원인을 가능한 층으로 나눕니다. 표본 수 부족, 라벨 자체의 편향(진단률이 집단마다 다르면 라벨이 질병이 아니라 진료 접근성을 반영), 측정 장비의 차이(피부색에 따른 산소포화도 측정 오차처럼 센서 수준의 문제), 그리고 실제 생물학적 차이. 각각 대응이 다르다는 점이 핵심입니다. 표본 문제면 수집, 라벨 편향이면 결과변수 재정의, 기기 문제면 모델로 못 고칩니다. 그리고 어떤 공정성 지표를 쓸지는 임상적 결정에 달려 있다고 말합니다. 동등한 민감도와 동등한 양성예측도는 유병률이 다르면 동시에 만족할 수 없습니다.",
      en: "Separate the candidate causes: too few samples; bias in the label itself (differing diagnosis rates mean the label encodes access to care, not disease); measurement differences at the sensor level, as with pulse-oximetry error by skin tone; and genuine biological difference. The point is that each demands a different response — collection for the first, redefining the outcome for the second, and no model fixes the third. Add that which fairness metric applies is a clinical decision: equal sensitivity and equal PPV cannot both hold when prevalence differs.",
    },
  },
  {
    id: "md-06",
    track: ["job"],
    region: ["us", "kr"],
    field: ["medai"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "의료기기 소프트웨어로 규제를 받는다면 개발 과정이 어떻게 달라지나요?",
      en: "If this ships as regulated medical-device software, how does development change?",
    },
    asks: {
      ko: "규제를 장애물로 보는지, 제품 설계의 조건으로 보는지. 이 분야 취업에서는 아는 것 자체가 희소 자원입니다.",
      en: "Whether regulation is an obstacle or a design constraint to you. Knowing it at all is scarce in this market.",
    },
    frame: {
      ko: "실무적으로 바뀌는 것들을 댑니다. 의도된 사용 목적(intended use)을 먼저 문서로 고정하고 그 범위를 벗어난 성능 주장을 하지 않는 것, 검증 데이터셋을 잠가 두고 개발 중 들여다보지 않는 것, 변경 관리(모델을 업데이트할 때마다 무엇이 재검증 대상인지), 위험 관리 파일과 추적성, 그리고 임상 평가 근거. 미국이면 FDA의 SaMD 경로와 Predetermined Change Control Plan을, 국내면 식약처 인허가와 임상시험 요구를 언급할 수 있으면 좋습니다. 한 문장으로 요약합니다. 모델 가중치보다 문서와 절차가 병목이 됩니다.",
      en: "Name what actually changes: fixing the intended use in writing first and never claiming performance outside it; locking the validation set and not looking at it during development; change control — knowing what revalidation a model update triggers; a risk-management file and traceability; and the clinical evaluation evidence. For the US, mention the FDA's SaMD pathway and a Predetermined Change Control Plan; for Korea, MFDS approval and its clinical-evidence requirements. Summarise in one line: documentation and process, not weights, become the bottleneck.",
    },
  },
  {
    id: "md-07",
    track: ["phd"],
    region: ["us"],
    field: ["medai"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "의료 AI가 지난 10년간 논문은 많았는데 임상 현장에 적게 들어간 이유가 무엇이라고 보나요?",
      en: "Clinical AI produced a decade of papers and little bedside adoption. Why?",
    },
    asks: {
      ko: "분야 전체를 읽는 눈. 그리고 본인 연구를 그 진단 위에 놓을 수 있는지.",
      en: "Whether you read the whole field — and can place your own work on that diagnosis.",
    },
    frame: {
      ko: "원인을 세 묶음으로 정리합니다. 증거의 종류(후향적 성능과 전향적 효과는 다른 질문인데 전자만 쌓였습니다), 워크플로(예측이 임상 결정 지점과 시간적으로 맞지 않으면 쓸 수 없다, 통합 비용이 모델 개발비보다 큽니다), 그리고 유인(누가 비용을 내고 누가 이득을 보는지가 어긋남, 수가 체계). 그다음 본인은 어느 묶음을 다루려 하는지 말합니다. 셋 다 고치겠다고 하면 믿기 어렵고, 하나를 골라 왜 그것인지 말하면 연구 계획처럼 들립니다.",
      en: "Group the causes in three. Evidence type: retrospective performance and prospective effect are different questions and only the first accumulated. Workflow: a prediction that does not land at the decision point in time is unusable, and integration costs more than building the model. Incentives: whoever pays is not whoever benefits, plus reimbursement. Then say which group your own work addresses. Claiming all three is not credible; picking one and saying why sounds like a research plan.",
    },
  },
  {
    id: "md-08",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai", "neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "환자 데이터로 모델을 학습시키려 합니다. 기관 승인과 비식별화를 어떻게 처리하나요?",
      en: "You want to train on patient data. How do you handle approvals and de-identification?",
    },
    asks: {
      ko: "연구 윤리와 데이터 거버넌스를 실제로 거쳐 봤는지. 면접관은 입학·입사 후 바로 이 일을 시킬 수 있는지를 봅니다.",
      en: "Whether you have actually been through research ethics and data governance — and so whether you can be handed this on day one.",
    },
    frame: {
      ko: "절차를 순서대로 말합니다. IRB 심의(국내는 기관생명윤리위원회) 범위와 동의 면제 요건, 데이터 사용 협약, 최소 수집 원칙, 비식별 수준(직접 식별자 제거만으로는 재식별 위험이 남고, 영상이라면 얼굴 재구성이나 DICOM 헤더가 문제), 그리고 저장과 접근 통제(원내 분석 환경에서만 돌리는지, 반출되는 것이 모델 가중치인지 요약 통계인지). 가능하면 자기 경험을 붙입니다. 제출해 봤다면 어떤 지적을 받았는지 말하는 게 가장 강합니다. 모델이 학습 데이터를 기억할 수 있다는 점까지 언급하면 수준이 다르게 읽힙니다.",
      en: "Walk the process: IRB review and the conditions for a consent waiver, the data use agreement, minimum necessary collection, the de-identification level (removing direct identifiers leaves re-identification risk; for imaging, face reconstruction and DICOM headers), and storage and access control — does analysis stay inside the hospital enclave, and is what leaves it weights or summary statistics. Attach your own experience if you have it; saying what the committee pushed back on is strongest. Mentioning that models can memorise training data sets you apart.",
    },
  },
  {
    id: "md-09",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai", "ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "여러 병원이 데이터를 못 내놓습니다. 연합학습이 답인가요?",
      en: "Several hospitals cannot share data. Is federated learning the answer?",
    },
    asks: {
      ko: "유행하는 해법을 무비판적으로 가져오는지. 연합학습은 비용이 큰 선택입니다.",
      en: "Whether you import a fashionable solution uncritically. Federated learning is an expensive choice.",
    },
    frame: {
      ko: "먼저 문제를 정확히 규정합니다. 못 내놓는 이유가 법적 제약인지, 기관 간 신뢰인지, 아니면 그냥 협약 체결이 느린 것인지. 세 번째라면 연합학습이 아니라 계약 문제입니다. 기술적으로 따질 것도 댑니다. 기관 간 데이터가 심하게 이질적이면(라벨 정의, 장비, 환자 구성) 평균된 모델이 어느 기관에서도 최선이 아닐 수 있고, 통신과 운영 부담이 크며, 기울기 공유만으로도 정보가 샐 수 있어 차분 프라이버시나 보안 집계가 추가로 필요합니다. 대안도 제시합니다. 각 기관 모델의 외부 검증 교환, 요약 통계 기반 메타분석, 합성 데이터, 또는 안전한 분석 환경에 데이터를 모으는 방식.",
      en: "First pin down the problem: is sharing blocked by law, by inter-institutional trust, or just by slow agreements? If the third, this is a contracts problem, not a learning problem. Then the technical costs: strong heterogeneity across sites (label definitions, devices, case mix) can make the averaged model best for nobody; communication and operational burden are real; and gradients alone leak, so differential privacy or secure aggregation is an additional requirement. Offer alternatives: exchanging external validation of per-site models, meta-analysis over summary statistics, synthetic data, or pooling into a trusted research environment.",
    },
  },
  {
    id: "md-10",
    track: ["job"],
    region: ["kr"],
    field: ["medai"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "임상 교수와 엔지니어 사이에서 요구사항이 충돌할 때 어떻게 조율하나요?",
      en: "How do you reconcile conflicting requirements between a clinician and the engineering team?",
    },
    asks: {
      ko: "국내 의료 AI 기업·병원 공동연구에서 실제로 매일 벌어지는 일. 중간에서 번역할 수 있는 사람을 찾습니다.",
      en: "What actually happens daily in hospital-industry collaborations. They are looking for someone who can translate.",
    },
    frame: {
      ko: "사례를 하나 들고 구조를 보여 줍니다. 충돌은 대개 같은 단어를 다르게 쓰기 때문에 생깁니다. '정확도'가 임상 쪽에서는 놓치면 안 되는 것(민감도)을, 공학 쪽에서는 전체 지표를 뜻하는 식. 그래서 먼저 각자의 성공 기준을 숫자로 적게 합니다. 그다음 제약을 드러냅니다. 어느 쪽 요구가 기술적으로 가능한지, 비용이 얼마인지. 마지막으로 결정권자를 분명히 하고 결정을 기록합니다. 본인은 양쪽 말을 옮기는 사람이 아니라 선택지와 대가를 정리해 주는 사람이라는 자리 설정이 좋습니다.",
      en: "Take one case and show the structure. Conflicts usually come from one word used two ways — \"accuracy\" meaning what must not be missed (sensitivity) on the clinical side and an aggregate metric on the engineering side. So first have each side write its success criterion as a number. Then surface the constraints: which request is technically feasible and at what cost. Finally make the decision owner explicit and record the decision. Position yourself not as a messenger but as the person who lays out options and their costs.",
    },
  },
  {
    id: "md-11",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai", "stats"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "후향적 연구와 전향적 연구의 차이가 모델 평가에서 왜 중요한가요?",
      en: "Why does the retrospective-versus-prospective distinction matter for evaluating a model?",
    },
    asks: {
      ko: "검증의 위계를 아는지. 의료 쪽에서는 이 위계를 모르면 과장된 주장을 하게 됩니다.",
      en: "Whether you know the hierarchy of validation. Not knowing it leads to overstated claims.",
    },
    frame: {
      ko: "무엇이 달라지는지 구체적으로 말합니다. 후향적에서는 데이터가 이미 정제되어 있고(결측이 적고 라벨이 확정), 환자 선택이 결과를 알고 난 뒤에 이루어지며, 모델이 실제 워크플로에 들어갔을 때의 지연과 누락이 반영되지 않습니다. 전향적에서는 실시간으로 쓸 수 있는 변수만 쓸 수 있고, 유병률이 다르며, 임상의 반응이 결과를 바꿉니다. 그래서 위계를 말합니다. 내부 검증 → 외부 기관 검증 → 전향적 관찰 → 무작위 배정으로 임상 결과 개선을 보인 연구. 그리고 본인의 작업이 어느 단계에 있는지 솔직히 위치시킵니다.",
      en: "Say concretely what changes. Retrospectively the data arrives cleaned — little missingness, settled labels — patients are selected knowing the outcome, and the latency and dropouts of real workflow are absent. Prospectively you may use only variables available in real time, prevalence differs, and clinician response changes the outcome. So state the hierarchy: internal validation, external site validation, prospective observation, then a randomised study showing improved clinical outcomes. And place your own work honestly on that ladder.",
    },
  },
  {
    id: "md-12",
    track: ["phd"],
    region: ["us"],
    field: ["medai"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "임상 지식이 없는데 의료 AI를 하겠다는 것에 대해 어떻게 생각하나요?",
      en: "You have no clinical training. How do you think about working in clinical AI?",
    },
    asks: {
      ko: "자기 한계를 어떻게 메울 계획인지. 공학 배경 지원자에게 거의 반드시 들어옵니다.",
      en: "How you plan to cover the gap. Almost guaranteed for engineering-background applicants.",
    },
    frame: {
      ko: "방어하지 말고 설계로 답합니다. 필요한 임상 지식의 종류를 구분합니다. 진료를 하는 능력은 필요 없지만, 변수가 어떻게 생성되는지(언제 측정되고 왜 결측이 생기는지), 라벨이 어떻게 만들어지는지, 그리고 임상 결정 지점이 어디인지는 반드시 알아야 합니다. 그다음 메우는 방법을 구체적으로 말합니다. 임상의와 정기적으로 차트를 같이 읽기, 회진이나 판독 과정을 참관하기, 해당 영역의 임상 지침을 읽기, 그리고 공동 1저자 구조. 실제로 해 본 것이 하나라도 있으면 그걸 앞세웁니다.",
      en: "Do not defend — answer with a plan. Distinguish the kinds of clinical knowledge: you do not need to practise medicine, but you must know how a variable is generated (when it is measured, why it goes missing), how the label is constructed, and where the clinical decision point sits. Then say concretely how you close it: reading charts alongside a clinician regularly, shadowing rounds or a reading session, reading the domain's clinical guidelines, and co-first-author structure. Lead with whichever of those you have actually done.",
    },
  },
  {
    id: "md-13",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["medai", "ml"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "의료 분야에서 대형 언어 모델을 쓸 때 가장 위험한 실패 양상은 무엇인가요?",
      en: "What is the most dangerous failure mode of large language models in medicine?",
    },
    asks: {
      ko: "유행 기술을 임상 위험의 관점에서 평가할 수 있는지.",
      en: "Whether you can assess a fashionable technology in terms of clinical risk.",
    },
    frame: {
      ko: "가장 위험한 것을 하나 고르고 왜인지 말합니다. 단순한 오답보다, 자신 있고 그럴듯한 형식으로 틀리는 것이 더 위험합니다. 임상의가 검증 비용을 치르지 않게 만들기 때문입니다. 여기에 구체적 양상을 붙입니다. 존재하지 않는 참고문헌이나 용량, 맥락에서 빠진 금기, 지침 개정 이전 정보, 그리고 환자군에 따라 다른 권고를 평균해 버리는 것. 그다음 완화책을 짝짓습니다. 검색 근거 제시와 출처 링크, 구조화된 출력과 규칙 기반 검증, 불확실할 때 거부하도록 설계, 좁은 적용 범위, 그리고 사람이 반드시 확인하는 지점의 설계. 마지막으로 평가 문제를 지적합니다. 시험 문제 정답률은 임상 안전성을 측정하지 않습니다.",
      en: "Pick one and justify it: being confidently and fluently wrong is more dangerous than being obviously wrong, because it removes the clinician's incentive to verify. Attach the concrete forms — invented references or doses, a contraindication dropped from context, pre-revision guidance, and averaging away recommendations that differ by subgroup. Pair the mitigations: retrieval with cited sources, structured output with rule-based checking, designed refusal under uncertainty, a narrow scope, and an explicit human-verification point. Close on the evaluation gap: exam-question accuracy does not measure clinical safety.",
    },
  },
  {
    id: "md-14",
    track: ["job"],
    region: ["us", "kr"],
    field: ["medai"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "병원 시스템에 모델을 실제로 연결해 본 경험이 있나요? 무엇이 가장 어려웠나요?",
      en: "Have you connected a model to a hospital system? What was hardest?",
    },
    asks: {
      ko: "통합 경험. 의료 AI에서 이 경험은 모델링 경험보다 희소하고, 그래서 더 비쌉니다.",
      en: "Integration experience. In clinical AI it is scarcer than modelling experience, and therefore worth more.",
    },
    frame: {
      ko: "경험이 있으면 어려웠던 지점을 기술적으로 특정합니다. 데이터 표준(HL7 v2 메시지나 FHIR 리소스 매핑, 같은 검사에 기관마다 다른 코드), 실시간성(언제 예측을 계산하고 어디에 띄우는지, EMR 화면 안인지 별도 대시보드인지), 인증과 감사 로그, 그리고 장애 시 동작. 경험이 없으면 솔직히 말하고 대신 인접 경험을 댑니다. 레거시 시스템 연동, 온프레미스 배포, 병원 네트워크 제약 아래 작업. 그리고 이 일에서 무엇을 가장 먼저 확인하겠는지 한 문단으로 보여 줍니다.",
      en: "If you have it, be technically specific about what was hard: data standards (mapping HL7 v2 messages or FHIR resources, site-specific codes for the same lab test), timing (when the prediction is computed and where it surfaces — inside the EMR view or a separate dashboard), authentication and audit logging, and behaviour under outage. If you have not, say so and substitute adjacent experience — legacy-system integration, on-premise deployment, working under hospital network constraints — then show, in one paragraph, what you would check first.",
    },
  },
];
