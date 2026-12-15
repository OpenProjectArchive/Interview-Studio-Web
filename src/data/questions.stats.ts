import type { Question } from "../types";

/** 통계 · 바이오통계. 추론의 전제를 말로 설명할 수 있는지가 전부인 분야. */
export const STATS_QUESTIONS: Question[] = [
  {
    id: "st-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "p-값을 통계를 모르는 공동연구자에게 설명해 주세요.",
      en: "Explain a p-value to a collaborator who does not know statistics.",
    },
    asks: {
      ko: "정의를 외웠는지가 아니라, 틀린 해석을 피하면서 쉽게 말할 수 있는지. 바이오통계 면접의 단골 첫 질문입니다.",
      en: "Not whether you memorised the definition, but whether you can be simple without being wrong. A standard opener in biostatistics interviews.",
    },
    frame: {
      ko: "조건부 구조를 지킨 채로 쉬운 말로 옮깁니다. \"효과가 전혀 없다고 가정했을 때, 지금 본 것만큼 또는 그보다 극단적인 결과가 우연히 나올 확률\"이라고 말한 뒤, 바로 아닌 것 두 가지를 덧붙입니다. 가설이 참일 확률이 아니고, 효과의 크기도 아닙니다. 마지막에 실무적 조언 한 줄. 그래서 p-값만 보지 말고 효과 크기와 신뢰구간을 같이 보자고. 공동연구자가 실제로 쓸 수 있는 문장으로 끝내는 게 핵심입니다.",
      en: "Keep the conditional structure while making it plain: \"assuming there is no effect at all, the chance of seeing something at least as extreme as what we saw.\" Then immediately add the two things it is not — not the probability the hypothesis is true, and not the size of the effect. Close with one practical line: so look at the effect size and interval alongside it. Ending with a sentence the collaborator can actually use is the point.",
    },
    trap: {
      ko: "\"귀무가설이 참일 확률\"로 말하는 것. 한 번 나오면 그 뒤 답변의 신뢰가 전부 깎입니다.",
      en: "Saying \"the probability the null is true.\" Once it slips out, everything after it is discounted.",
    },
    probes: [
      { ko: "그러면 신뢰구간은 어떻게 설명하시겠어요?", en: "Then how would you explain a confidence interval?" },
    ],
  },
  {
    id: "st-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "다중비교 문제를 어떻게 다루나요? Bonferroni와 FDR 중 무엇을 언제 쓰나요?",
      en: "How do you handle multiple comparisons? When Bonferroni and when FDR?",
    },
    asks: {
      ko: "오류율의 종류를 구분하는지. 유전체·영상처럼 검정이 수만 개인 분야에서는 이게 설계의 출발점입니다.",
      en: "Whether you distinguish the error rates. Where there are tens of thousands of tests, this is where the design starts.",
    },
    frame: {
      ko: "통제하는 대상이 다르다는 점에서 출발합니다. Bonferroni는 하나라도 거짓 양성이 나올 확률(FWER)을, Benjamini-Hochberg는 기각한 것들 중 거짓 양성의 기대 비율(FDR)을 통제합니다. 그러므로 확증 단계의 주요 평가변수처럼 한 번의 거짓 양성이 치명적일 때는 FWER, 탐색 단계에서 후보를 추려 다음 실험으로 넘길 때는 FDR. 검정 간 상관이 있으면 BH의 가정을 확인하거나 순열 기반으로 간다는 점, 그리고 검정 개수를 사후에 정하면 안 된다는 점을 덧붙입니다.",
      en: "Start from what each controls: Bonferroni controls the chance of any false positive (FWER), Benjamini-Hochberg controls the expected share of false positives among rejections (FDR). So FWER for a confirmatory primary endpoint where one false positive is fatal, FDR for screening candidates to carry into the next experiment. Add that correlation between tests means checking BH's assumptions or going permutation-based, and that the number of tests cannot be decided after the fact.",
    },
  },
  {
    id: "st-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats", "ds"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "관찰 데이터에서 인과 효과를 추정해 달라는 요청을 받았습니다. 무엇부터 하나요?",
      en: "You are asked to estimate a causal effect from observational data. What do you do first?",
    },
    asks: {
      ko: "회귀를 돌리기 전에 식별(identification)을 생각하는지. 이걸 건너뛰는 사람은 모델을 아무리 잘 짜도 틀린 걸 추정합니다.",
      en: "Whether identification comes before regression. Skip it and you estimate the wrong thing however good the model is.",
    },
    frame: {
      ko: "순서가 분명합니다. 첫째, 추정하려는 양을 명시합니다(ATE인지 ATT인지, 어떤 모집단에 대해). 둘째, 가정을 그림으로 적습니다. 교란변수를 다 재고 있는가(조건부 무작위화), 겹침이 있는가(positivity), 처치가 결과에 영향을 주는 경로가 하나인가. 셋째, 그 가정 아래 쓸 수 있는 추정량을 고릅니다. 성향점수 가중, 매칭, 이중 로버스트, 또는 자연실험이 있으면 도구변수·DiD·회귀불연속. 넷째, 민감도 분석으로 '관찰되지 않은 교란이 얼마나 세야 결론이 뒤집히는지'를 보고합니다. 네 번째를 말하는 사람이 드뭅니다.",
      en: "The order is fixed. One: state the estimand (ATE or ATT, for which population). Two: write the assumptions down, ideally as a graph — are the confounders measured (conditional ignorability), is there overlap (positivity), is there a single path from treatment to outcome. Three: choose an estimator those assumptions license — propensity weighting, matching, doubly robust, or, given a natural experiment, IV, difference-in-differences, regression discontinuity. Four: report a sensitivity analysis saying how strong unmeasured confounding would have to be to overturn the result. Few candidates reach the fourth.",
    },
    probes: [
      { ko: "겹침이 없으면 어떻게 하나요?", en: "What if there is no overlap?" },
      { ko: "이중 로버스트가 왜 로버스트한가요?", en: "In what sense is doubly robust robust?" },
    ],
  },
  {
    id: "st-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats", "medai"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "생존분석에서 중도절단을 무시하면 무엇이 잘못되나요?",
      en: "What goes wrong if you ignore censoring in survival analysis?",
    },
    asks: {
      ko: "임상 데이터의 기본 구조를 아는지. 의료 쪽 바이오통계라면 반드시 나옵니다.",
      en: "Whether you know the basic structure of clinical data. Unavoidable in clinical biostatistics.",
    },
    frame: {
      ko: "두 가지 잘못된 처리를 각각 구분합니다. 중도절단된 사람을 사건이 일어난 것으로 세면 위험을 과대평가하고, 분석에서 빼 버리면 추적이 짧은 사람을 체계적으로 버리는 셈이라 편향이 생깁니다. 그다음 가정을 말합니다. 대부분의 방법은 비정보적 중도절단(censoring이 결과와 독립)을 전제하는데, 환자가 나빠져서 추적을 놓친 경우라면 이 가정이 깨집니다. 이럴 때 경쟁위험 모형이나 역확률 중도절단 가중을 씁니다. 마지막으로 Kaplan-Meier와 Cox의 차이를 한 줄로 정리하고, Cox의 비례위험 가정을 Schoenfeld 잔차로 확인한다고 말합니다.",
      en: "Separate the two wrong handlings: counting censored subjects as events overstates risk, and dropping them systematically discards those with short follow-up, which biases the estimate. Then state the assumption — most methods assume non-informative censoring, which breaks when patients are lost because they deteriorated; there you use competing-risks models or inverse-probability-of-censoring weighting. Close by distinguishing Kaplan-Meier from Cox in one line, and say you check Cox's proportional-hazards assumption with Schoenfeld residuals.",
    },
  },
  {
    id: "st-05",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "베이지안과 빈도주의 중 어느 쪽을 쓰겠느냐는 질문을 받으면 어떻게 답하나요?",
      en: "If someone asks whether you are Bayesian or frequentist, how do you answer?",
    },
    asks: {
      ko: "진영 싸움을 하는지, 문제에 따라 고르는지. 그리고 실제로 두 틀의 차이를 아는지.",
      en: "Whether you pick a camp or pick per problem — and whether you actually know the difference.",
    },
    frame: {
      ko: "고를 때 보는 것을 댑니다. 사전 정보가 실제로 있고 그것을 정당화할 수 있는가(과거 시험 데이터, 생리학적 제약), 표본이 작아 정칙화가 필요한가, 불확실성을 의사결정에 직접 넣어야 하는가(적응적 임상시험), 아니면 규제 기관이 요구하는 절차가 정해져 있는가. 실무적 사실도 말합니다. 대부분의 계층 모형은 베이지안으로 쓰는 게 훨씬 자연스럽고, 많은 빈도주의 절차는 특정 사전분포 아래 베이지안 절차와 수치적으로 가깝습니다. 한쪽을 종교처럼 말하지 않는 게 답의 핵심입니다.",
      en: "Name what you look at when choosing: is there genuine prior information you can defend (historical trial data, physiological constraints), is the sample small enough that shrinkage matters, does uncertainty have to enter a decision directly (adaptive trials), or is the procedure fixed by a regulator. Add the practical facts: hierarchical models are far more natural written Bayesian, and many frequentist procedures sit numerically close to a Bayesian one under some prior. Not treating either as a creed is the answer.",
    },
  },
  {
    id: "st-06",
    track: ["job"],
    region: ["us", "kr"],
    field: ["stats", "ds"],
    cat: "craft",
    diff: 1,
    q: {
      ko: "A/B 테스트 결과가 유의하지 않게 나왔습니다. 제품팀에 뭐라고 말하나요?",
      en: "An A/B test comes back not significant. What do you tell the product team?",
    },
    asks: {
      ko: "통계를 의사결정 언어로 번역할 수 있는지. 데이터 쪽 취업 면접에서 가장 자주 나오는 실무 질문입니다.",
      en: "Whether you can translate statistics into decision language. The most common applied question in data-side job interviews.",
    },
    frame: {
      ko: "세 문장으로 정리합니다. 첫째, 효과가 없다는 뜻이 아니라 이 표본으로는 구분할 수 없다는 뜻입니다. 둘째, 신뢰구간을 보여 주고 그 안에 실무적으로 의미 있는 효과가 들어가는지 말합니다. 구간이 ±0.1%면 '의미 있는 효과는 없다'고 결론 내릴 수 있고, ±5%면 아무것도 모르는 것입니다. 셋째, 그래서 다음 선택지를 제시합니다. 더 돌릴지(필요 표본 계산해서), 지표를 바꿀지, 아니면 효과가 작다는 걸 받아들이고 넘어갈지. 마지막으로 사전에 정한 분석 계획을 바꾸자는 요청은 거절해야 한다는 점을 부드럽게 지킵니다.",
      en: "Three sentences. One: not significant does not mean no effect, it means this sample cannot distinguish one. Two: show the interval and say whether a practically meaningful effect sits inside it — ±0.1% supports \"no meaningful effect,\" ±5% means you know nothing. Three: offer the next options — run longer (with the sample-size calculation), change the metric, or accept the effect is small and move on. And hold the line, gently, against requests to revise the pre-specified analysis.",
    },
    trap: {
      ko: "유의하지 않다는 결과를 '효과 없음'으로 보고하는 것. 검정력이 낮았다면 이건 그냥 틀린 보고입니다.",
      en: "Reporting a non-significant result as \"no effect.\" If power was low, that report is simply wrong.",
    },
  },
  {
    id: "st-07",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "혼합효과모형에서 무엇을 임의효과로 둘지 어떻게 정하나요?",
      en: "How do you decide what goes in as a random effect in a mixed model?",
    },
    asks: {
      ko: "데이터의 구조를 보고 모형을 세우는지. 피험자 반복측정이 있는 모든 분야에서 필요합니다.",
      en: "Whether the model comes from the data's structure. Needed anywhere subjects are measured repeatedly.",
    },
    frame: {
      ko: "기준을 두 개로 말합니다. 그 수준이 더 큰 모집단에서 뽑힌 표본인가(피험자, 병원, 배치), 그리고 그 수준에 대해 일반화하고 싶은가 아니면 그 수준 자체의 효과를 추정하고 싶은가. 후자가 목적이면 고정효과입니다. 그다음 실무를 말합니다. 설계가 허락하는 최대 구조로 시작하되 수렴하지 않으면 기울기부터 줄인다, 수준의 개체 수가 적으면(5개 미만 같은) 임의효과 분산을 제대로 추정 못 한다, 그리고 중첩과 교차 구조를 혼동하지 않습니다. 수축(shrinkage)이 왜 생기는지 한 줄로 설명할 수 있으면 확실합니다.",
      en: "Two tests: is that level a sample from a larger population (subjects, hospitals, batches), and do you want to generalise over the level or estimate its own effect — the latter means fixed. Then the practicalities: start with the maximal structure the design justifies and drop slopes first when it will not converge; with few units at a level (fewer than about five) the variance component is not really estimable; and do not confuse nested with crossed structure. Being able to explain shrinkage in one line settles it.",
    },
  },
  {
    id: "st-08",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats", "medai"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "결측치를 어떻게 처리하나요?",
      en: "How do you handle missing data?",
    },
    asks: {
      ko: "기전을 먼저 묻는지. 임상 데이터에서 결측은 거의 항상 무작위가 아닙니다.",
      en: "Whether you ask about the mechanism first. In clinical data, missingness is almost never random.",
    },
    frame: {
      ko: "기전 세 가지를 구분하고 각각 무엇이 가능한지 말합니다. MCAR이면 완전사례분석도 편향은 없고 효율만 잃습니다. MAR이면 다중대체나 최대우도로 복구할 수 있습니다. MNAR이면 데이터만으로는 복구 불가능하고, 가정을 명시한 민감도 분석(패턴 혼합 모형, 델타 조정)이 유일한 정직한 대응입니다. 그리고 실무 규칙을 덧붙입니다. 평균 대체는 분산을 줄여 신뢰구간을 좁게 만들므로 추론에는 쓰지 않는다, 대체 모형에는 결과변수도 포함해야 한다, 결측 자체를 지표로 넣으면 그 지표가 무엇을 대리하는지 생각해야 합니다.",
      en: "Separate the three mechanisms and say what each permits. Under MCAR, complete-case analysis is unbiased and merely inefficient. Under MAR, multiple imputation or full-information likelihood recovers it. Under MNAR nothing in the data recovers it, and the only honest response is an explicit sensitivity analysis — pattern-mixture models, delta adjustment. Add the working rules: never mean-impute for inference, since it shrinks variance and narrows intervals; include the outcome in the imputation model; and if you add a missingness indicator, know what it is proxying for.",
    },
  },
  {
    id: "st-09",
    track: ["phd"],
    region: ["us"],
    field: ["stats"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "재현성 위기에서 통계학자의 책임은 어디까지라고 보나요?",
      en: "How much of the replication crisis is the statistician's responsibility?",
    },
    asks: {
      ko: "분야를 메타적으로 보는 능력. 그리고 자기 작업에 그 기준을 적용하는지.",
      en: "Whether you can see the field from above — and whether you apply that standard to your own work.",
    },
    frame: {
      ko: "원인을 층으로 나눕니다. 유인 구조(유의한 결과만 실림), 방법론 교육(p-값 해석, 검정력 계산 생략), 분석 자유도(사후에 정해지는 선택들), 그리고 도구(복사해 붙이는 분석 코드). 통계학자가 책임질 수 있는 층과 못 하는 층을 구분한 다음, 본인이 실제로 하는 것을 말합니다. 사전등록, 분석 계획 고정, 코드와 데이터 공개, 효과 크기 중심 보고. 자기 논문 중에 지금 기준으로 다시 쓰고 싶은 게 있다고 말하면 신뢰가 크게 올라갑니다.",
      en: "Separate the layers: incentives (only significant results publish), methods training (p-value interpretation, skipped power calculations), analytic degrees of freedom (choices made after seeing the data), and tooling (analysis code copied forward). Say which layers a statistician can own and which they cannot, then what you personally do — preregistration, a frozen analysis plan, code and data release, effect-size-first reporting. Naming one of your own papers you would now write differently raises your credibility sharply.",
    },
  },
  {
    id: "st-10",
    track: ["job"],
    region: ["us", "kr"],
    field: ["stats", "ds"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "표본 크기를 어떻게 계산하는지, 숫자 하나를 어떻게 정당화하는지 말해 주세요.",
      en: "Walk me through a sample-size calculation and how you justify the numbers in it.",
    },
    asks: {
      ko: "검정력 계산을 공식으로만 아는지, 가정을 협상해 본 적이 있는지.",
      en: "Whether power calculation is a formula to you, or something you have negotiated.",
    },
    frame: {
      ko: "입력 네 개를 명시합니다. 유의수준, 목표 검정력, 최소 의미 있는 효과 크기, 그리고 결과변수의 분산(또는 기저 전환율). 이 중 정당화가 필요한 건 셋째와 넷째입니다. 효과 크기는 '검출하고 싶은 가장 작은 값'이지 '기대하는 값'이 아니라는 점을 분명히 합니다. 분산은 과거 데이터나 파일럿에서 가져오고 불확실하면 보수적으로 잡습니다. 마지막에 현실을 말합니다. 계산 결과가 가능한 표본보다 크면, 효과 크기를 올려 잡지 말고 설계를 바꿉니다. 쌍체 설계, 공변량 조정, 더 민감한 지표, 또는 연구 질문 자체를 좁히기.",
      en: "Name the four inputs: alpha, target power, the minimum meaningful effect, and the outcome's variance (or baseline rate). Only the last two need defending. Be explicit that the effect size is the smallest effect worth detecting, not the one you hope for. Take the variance from historical or pilot data and be conservative when it is uncertain. Then the reality: if the answer exceeds the sample you can get, do not inflate the effect size — change the design. Paired structure, covariate adjustment, a more sensitive endpoint, or a narrower question.",
    },
  },
  {
    id: "st-11",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["stats", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "예측 모형의 보정(calibration)과 변별력(discrimination)은 어떻게 다르고, 왜 둘 다 봐야 하나요?",
      en: "How do calibration and discrimination differ, and why do you need both?",
    },
    asks: {
      ko: "AUC 하나로 모형을 판단하지 않는지. 의료·금융처럼 확률 자체를 쓰는 곳에서는 결정적입니다.",
      en: "Whether you judge a model by AUC alone. Decisive wherever the probability itself is used.",
    },
    frame: {
      ko: "정의를 분리합니다. 변별력은 양성과 음성의 순서를 잘 매기는가, 보정은 0.7이라고 말한 것들 중 실제로 70%가 양성인가. 순서만 맞아도 AUC는 완벽할 수 있지만 확률은 전부 틀릴 수 있다는 점을 예로 듭니다. 보정을 어떻게 보는지도 말합니다. 보정 곡선, Brier 점수와 그 분해, 그리고 임상에서 쓰는 결정 곡선 분석. 마지막으로 보정이 깨지는 흔한 원인 — 유병률이 다른 집단에 그대로 적용, 클래스 가중이나 리샘플링을 쓴 뒤 보정하지 않음 — 과 사후 보정(Platt, isotonic)을 짝지어 말합니다.",
      en: "Split the definitions. Discrimination: does it rank positives above negatives. Calibration: among cases it called 0.7, are 70% actually positive. Give the example that ranking alone can make AUC perfect while every probability is wrong. Say how you inspect calibration — the calibration curve, the Brier score and its decomposition, decision-curve analysis in clinical settings. Close with the common causes of broken calibration (deployed into a population with a different prevalence, class weighting or resampling without recalibrating) and pair them with Platt or isotonic recalibration.",
    },
  },
  {
    id: "st-12",
    track: ["phd", "job"],
    region: ["kr"],
    field: ["stats"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "중심극한정리를 어디까지 믿을 수 있나요?",
      en: "How far can you trust the central limit theorem?",
    },
    asks: {
      ko: "국내 대학원 면접에서 기초를 확인하는 전형적인 방식. 정리를 외웠는지가 아니라 조건을 아는지를 봅니다.",
      en: "A standard way Korean graduate interviews probe fundamentals — the conditions, not the statement.",
    },
    frame: {
      ko: "조건과 수렴 속도를 나눠 말합니다. 독립이고 분산이 유한하면 표본평균의 분포는 정규로 수렴하지만, 수렴 속도는 분포의 비대칭도와 꼬리에 달려 있습니다. 그래서 치우친 분포나 꼬리가 두꺼운 분포에서는 n이 30이어도 부족합니다. 분산이 무한하면(코시 같은) 아예 적용되지 않습니다. 그다음 실무 대응을 붙입니다. 부트스트랩으로 표본분포를 직접 보거나, 변환하거나, 순열검정 같은 분포 가정이 약한 방법으로 갑니다. 'n이 30이면 된다'는 통념이 왜 위험한지 한 문장으로 정리하면 좋습니다.",
      en: "Separate the conditions from the rate. With independence and finite variance the sample mean converges to normal, but how fast depends on skewness and tails, so for skewed or heavy-tailed data n = 30 is not enough. With infinite variance — Cauchy — it does not apply at all. Then the practical response: inspect the sampling distribution directly with a bootstrap, transform, or move to permutation tests and other weak-assumption methods. One sentence on why the \"n = 30 rule\" is dangerous lands well.",
    },
  },
  {
    id: "st-13",
    track: ["phd"],
    region: ["us"],
    field: ["stats"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "응용 협업과 방법론 개발 중 어디에 더 시간을 쓰고 싶나요?",
      en: "Would you rather spend your time on applied collaboration or on methods development?",
    },
    asks: {
      ko: "통계 박사과정의 두 갈래 중 어디에 맞는지. 학과와 지도교수마다 비중이 완전히 다릅니다.",
      en: "Which of the two tracks of a statistics PhD fits you. The balance differs sharply by department and advisor.",
    },
    frame: {
      ko: "둘 중 하나로 단정하지 말되 비중과 이유를 말합니다. 응용 쪽이라면 어떤 영역의 문제에 끌리는지, 그리고 협업에서 통계학자의 역할을 어떻게 보는지(분석 대행이 아니라 설계 단계부터 들어가는 것). 방법론 쪽이라면 어떤 문제에서 기존 도구가 부족하다고 느꼈는지 구체적인 경험에서 출발합니다. 좋은 답은 대개 \"응용에서 막힌 지점이 방법론 질문이 됐다\"는 경로를 가진 답입니다. 그 경로가 실제로 있으면 그걸 말합니다.",
      en: "Do not force a single answer, but give a weighting and a reason. On the applied side: which domains pull at you, and how you see the statistician's role in collaboration — entering at design, not taking analysis orders. On the methods side: start from a concrete case where the existing tools felt insufficient. The strongest answers usually trace a path: a blockage in an applied project became a methods question. If you have that path, tell it.",
    },
  },
  {
    id: "st-14",
    track: ["job"],
    region: ["us", "kr"],
    field: ["stats", "ds"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "의뢰인이 원하는 결론이 데이터에서 나오지 않을 때 어떻게 하나요?",
      en: "What do you do when the data does not support the conclusion your stakeholder wants?",
    },
    asks: {
      ko: "압력 아래에서 분석의 무결성을 지킬 수 있는지. 통계 직군에서는 역량보다 이걸 먼저 봅니다.",
      en: "Whether you hold analytic integrity under pressure. In statistical roles this is checked before competence.",
    },
    frame: {
      ko: "실제 사례로 갑니다. 먼저 상대의 목표를 다시 확인합니다. 원하는 결론 뒤에 있는 의사결정이 무엇인지 알면, 다른 증거로 그 결정을 도울 수 있는 경우가 많습니다. 그다음 결과를 숨기지 않고 보여 주되, 무엇을 말할 수 있고 무엇을 말할 수 없는지 선을 분명히 긋습니다. 그리고 선을 넘는 요청 — 유의할 때까지 하위집단을 쪼개 보자는 식 — 은 왜 안 되는지 결과로 설명합니다. 나중에 틀린 것으로 드러났을 때 누가 책임지게 되는지까지. 끝으로 그래서 실제로 어떻게 합의됐는지 결말을 말합니다.",
      en: "Go to a real case. First re-check their goal: knowing the decision behind the wanted conclusion often lets you support that decision with other evidence. Then show the result without softening it, but draw the line clearly between what can and cannot be claimed. And when a request crosses the line — slicing subgroups until something is significant — explain the refusal by consequence, including who carries it when the claim fails later. Finish with how it actually resolved.",
    },
  },
];
