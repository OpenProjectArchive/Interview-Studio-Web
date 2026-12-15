import type { Question } from "../types";

/** 데이터 사이언스 · 분석. 모델보다 지표 정의와 의사결정 번역을 더 많이 묻는다. */
export const DS_QUESTIONS: Question[] = [
  {
    id: "ds-01",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "craft",
    diff: 1,
    q: {
      ko: "핵심 지표가 어제부터 8% 떨어졌습니다. 어떻게 접근하나요?",
      en: "A key metric dropped 8% since yesterday. How do you work it?",
    },
    asks: {
      ko: "분석 순서를 갖고 있는지. 데이터 사이언스 면접에서 가장 자주 나오는 케이스 문제이고, 답의 구조가 전부입니다.",
      en: "Whether you have an order of operations. The most common case question in data-science interviews, and the structure is the whole answer.",
    },
    frame: {
      ko: "먼저 측정을 의심합니다. 로깅이 바뀌었는지, 배포가 있었는지, 파이프라인이 늦게 들어왔는지, 봇 트래픽 필터가 바뀌었는지. 데이터 문제가 실제 원인인 경우가 절반입니다. 아니면 분해로 갑니다. 지표를 곱셈 구조로 쪼개고(방문자 × 전환율 × 객단가), 축별로 자릅니다(플랫폼, 지역, 신규·기존, 채널, 앱 버전). 떨어진 것이 전 구간인지 한 구간인지가 가설을 거의 결정합니다. 그다음 외부 요인(경쟁사 프로모션, 계절, 명절, 장애)을 확인하고, 마지막으로 가설 하나에 검증 방법을 붙입니다. 중요한 건 '무엇을 보고 이 가설을 버릴지'를 말하는 것입니다.",
      en: "Suspect measurement first: did logging change, was there a release, did the pipeline land late, did the bot filter change? Half the time the data is the cause. Otherwise decompose: factor the metric multiplicatively (visitors × conversion × order value) and cut it by axis (platform, region, new versus returning, channel, app version). Whether the drop is everywhere or in one slice nearly determines the hypothesis. Then check external factors (a competitor promotion, seasonality, a holiday, an outage), and finally attach a test to one hypothesis. What matters is saying what would make you drop it.",
    },
    trap: {
      ko: "바로 모델이나 고급 기법으로 뛰는 것. 실제 현장에서 이런 문제의 대부분은 계측 오류나 한 축의 문제입니다.",
      en: "Jumping straight to modelling. In practice most of these are instrumentation errors or a single slice.",
    },
    probes: [
      { ko: "데이터 문제인지 실제 문제인지 어떻게 빨리 구분하나요?", en: "How do you quickly tell a data problem from a real one?" },
    ],
  },
  {
    id: "ds-02",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "craft",
    diff: 1,
    q: {
      ko: "새 기능의 성공을 측정할 지표를 하나 정해야 합니다. 어떻게 고르나요?",
      en: "You must pick one metric for a new feature's success. How do you choose?",
    },
    asks: {
      ko: "지표 설계 능력. 제품 데이터 직군에서 가장 중요한 역량입니다.",
      en: "Metric design — the central skill in product data roles.",
    },
    frame: {
      ko: "순서를 보여 줍니다. 기능이 바꾸려는 사용자 행동을 먼저 문장으로 쓰고, 그 행동에 가장 가까운 지표를 고릅니다. 그다음 세 가지를 점검합니다. 조작 가능한가(팀이 지표만 올리는 방법이 있는가), 측정 지연이 의사결정 주기 안에 들어오는가, 그리고 분산이 커서 검정력이 안 나오지는 않는가. 그래서 보통 한 개가 아니라 세트로 갑니다. 주 지표 하나, 그 지표를 올리느라 망가질 수 있는 가드레일 지표(이탈, 지연, 고객문의), 그리고 진단용 보조 지표. 마지막으로 장기 지표와 단기 지표가 어긋날 때의 처리를 말합니다.",
      en: "Show the order. Write down, as a sentence, the user behaviour the feature is meant to change, then pick the metric closest to that behaviour. Check three things: is it gameable (is there a way to move it without the behaviour), does it read out inside the decision cycle, and is its variance low enough to have power. Which is why it is usually a set, not one: a primary metric, guardrails that moving it could break (churn, latency, support contacts), and diagnostic secondaries. Close with how you handle short-term and long-term metrics disagreeing.",
    },
  },
  {
    id: "ds-03",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "리텐션을 어떻게 측정하나요? 어떤 정의를 쓰는지 말해 주세요.",
      en: "How do you measure retention? Tell me which definition you use.",
    },
    asks: {
      ko: "정의가 결론을 만든다는 걸 아는지. 리텐션은 정의 하나로 그래프 모양이 완전히 달라집니다.",
      en: "Whether you know the definition makes the conclusion. One choice changes the whole shape of the curve.",
    },
    frame: {
      ko: "정의의 종류를 먼저 구분합니다. N일차 리텐션(그날 정확히 돌아왔는가), 구간 리텐션(그 주 안에 한 번이라도), 그리고 롤링 리텐션(그날 이후 언젠가 돌아왔는가). 제품의 자연스러운 사용 주기에 따라 골라야 하고, 주간 사용 제품에 일간 리텐션을 쓰면 멀쩡한 제품이 망한 것처럼 보입니다. 그다음 코호트로 봐야 하는 이유를 말합니다. 전체 비율은 신규 유입량에 따라 흔들리므로 가입 시점별로 나눠야 제품 개선이 보입니다. 마지막으로 곡선이 평평해지는 지점이 있는지를 봅니다. 평평해지지 않으면 결국 모든 사용자가 떠난다는 뜻이고, 그게 유일하게 중요한 질문입니다.",
      en: "Separate the definitions first: day-N retention (did they return on exactly that day), bracket retention (at all within that week), and rolling retention (did they ever return after that day). The product's natural usage cycle dictates the choice — applying daily retention to a weekly product makes a healthy product look dead. Then say why it must be read by cohort: the overall rate moves with acquisition volume, so you split by signup period to see product change. Finally, look for whether the curve flattens. If it never does, every user eventually leaves — and that is the only question that matters.",
    },
    trap: {
      ko: "활성 사용자 수가 올랐다는 사실로 리텐션이 좋아졌다고 말하는 것. 유입을 늘려도 같은 그래프가 나옵니다.",
      en: "Reading a rise in active users as improved retention. More acquisition produces the same chart.",
    },
    probes: [
      { ko: "리텐션이 좋아졌는지 어떻게 증명하나요?", en: "How do you prove retention actually improved?" },
    ],
  },
  {
    id: "ds-04",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "SQL로 풀기 어려웠던 문제를 하나 말해 주세요.",
      en: "Tell me about a query problem that was genuinely hard.",
    },
    asks: {
      ko: "SQL을 문법으로 아는지, 데이터 모델을 이해하는지. 어려웠던 지점이 어디냐가 수준을 드러냅니다.",
      en: "Whether SQL is syntax to you or data modelling. Where it was hard reveals the level.",
    },
    frame: {
      ko: "문법 자랑이 아니라 구조 문제로 갑니다. 좋은 사례는 보통 이런 것들입니다. 이벤트 로그에서 세션을 복원하는 문제(윈도우 함수로 간격 기준 분할), 느리게 변하는 차원 때문에 과거 시점 기준으로 조인해야 하는 문제, 중복 이벤트 제거와 멱등성, 또는 쿼리가 맞는데 느려서 파티션·클러스터링을 다시 잡은 경우. 결과를 어떻게 검증했는지 꼭 말합니다. 행 수를 세어 봤다, 알려진 값과 대조했다, 조인 후 카디널리티가 변하지 않았는지 확인했습니다.",
      en: "Go for a structural problem, not a syntax trophy. Good cases: reconstructing sessions from an event log (window functions, gap-based splitting), joining against a slowly changing dimension as of a past date, deduplicating events and making the pipeline idempotent, or a query that was correct but slow until you redid partitioning and clustering. Always say how you validated the result: counted rows, reconciled against a known figure, checked that cardinality did not change after the join.",
    },
  },
  {
    id: "ds-05",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds", "stats"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "실험을 돌릴 수 없는 변화의 효과를 어떻게 추정하나요?",
      en: "How do you estimate the effect of a change you cannot randomise?",
    },
    asks: {
      ko: "준실험 설계를 아는지. 가격, 정책, 전사 배포처럼 A/B가 불가능한 결정이 실제로는 더 중요합니다.",
      en: "Whether you know quasi-experimental design. The decisions you cannot randomise — pricing, policy, full rollouts — tend to matter more.",
    },
    frame: {
      ko: "설계 선택지를 조건과 함께 댑니다. 시점만 다른 경우 이중차분(비교군이 있고 평행추세 가정이 검토 가능할 때), 경계가 있는 규칙이면 회귀불연속, 지역 단위로 순차 출시하면 단계적 도입 설계나 합성대조군, 사용자가 자발적으로 택한 경우 성향점수나 도구변수. 각 설계마다 '무엇을 믿어야 하는가'를 한 줄로 말하는 게 핵심입니다. 평행추세, 경계 근처에서의 유사성, 처치 시점의 외생성. 그리고 가짜 결과를 잡기 위한 위약 검정(처치 전 기간에 같은 분석을 돌려 보기)을 덧붙입니다.",
      en: "Name the designs with their conditions: difference-in-differences when there is a comparison group and parallel trends can be inspected; regression discontinuity when a rule has a cutoff; staggered rollout or synthetic control when launch is geographic; propensity scores or an instrument when users self-select. The key is one line per design on what you must believe — parallel trends, comparability near the cutoff, exogenous timing. Then add a placebo test: run the same analysis on a pre-treatment period and show it finds nothing.",
    },
  },
  {
    id: "ds-06",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "collab",
    diff: 1,
    q: {
      ko: "분석 결과를 임원에게 5분 안에 보고해야 합니다. 어떻게 구성하나요?",
      en: "You have five minutes to present an analysis to an executive. How do you structure it?",
    },
    asks: {
      ko: "전달력. 분석을 잘해도 여기서 막히면 데이터 직군에서는 성장이 멈춥니다.",
      en: "Communication. Strong analysis that stalls here stalls the career.",
    },
    frame: {
      ko: "결론부터 갑니다. 한 문장으로 답, 그다음 그 답이 의미하는 결정, 그다음 근거 두세 개, 마지막으로 확신의 정도와 그것을 바꿀 수 있는 것. 방법론은 묻기 전까지 말하지 않되 뒷장에 준비해 둡니다. 숫자는 세 개 이하로 줄이고 각각 비교 기준을 붙입니다. '전환율 3.2%'가 아니라 '전환율 3.2%, 지난 분기 2.7%'. 그리고 모르는 것을 모른다고 말하는 문장을 미리 준비합니다. 이게 신뢰를 만듭니다.",
      en: "Lead with the conclusion: the answer in one sentence, then the decision it implies, then two or three supports, then your confidence and what would change it. Keep the methodology off the main slides but ready behind them. Cut to three numbers or fewer and attach a comparison to each — not \"conversion is 3.2%\" but \"3.2%, against 2.7% last quarter.\" And prepare the sentence in which you say what you do not know. That sentence is what builds trust.",
    },
  },
  {
    id: "ds-07",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "이 문제를 머신러닝으로 풀지, 규칙으로 풀지 어떻게 정하나요?",
      en: "How do you decide whether a problem needs machine learning or a rule?",
    },
    asks: {
      ko: "복잡도를 자기 손으로 올리는 사람인지, 필요할 때만 올리는 사람인지.",
      en: "Whether you add complexity by reflex or only when it is earned.",
    },
    frame: {
      ko: "기준을 댑니다. 규칙을 사람이 쓸 수 있을 만큼 패턴이 명확한가, 패턴이 자주 바뀌는가(바뀌면 규칙 유지비가 폭증), 틀렸을 때의 비용이 비대칭인가, 라벨이 자연스럽게 생기는가, 그리고 예측이 실제 결정으로 이어지는가. 그다음 현실적인 순서를 말합니다. 거의 항상 규칙이나 단순 기준선을 먼저 내보내고, 그 성능과 운영 비용을 측정한 뒤에 모델이 그 차이를 메울 만한지 봅니다. 모델을 넣으면 생기는 비용 — 학습 파이프라인, 모니터링, 재학습, 디버깅 난이도 — 을 명시하는 답이 강합니다.",
      en: "Name the tests: is the pattern clear enough for a person to write the rule, does it change often (changing patterns make rule maintenance explode), is the cost of error asymmetric, do labels arise naturally, and does the prediction lead to an actual decision. Then the practical order: ship a rule or simple baseline almost always first, measure its performance and operating cost, and only then ask whether a model closes the gap by enough. The strong answer names the costs a model adds — training pipeline, monitoring, retraining, harder debugging.",
    },
  },
  {
    id: "ds-08",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "대시보드를 만들어 달라는 요청을 받았습니다. 바로 만드나요?",
      en: "Someone asks you to build a dashboard. Do you just build it?",
    },
    asks: {
      ko: "요청을 그대로 수행하는지, 뒤에 있는 질문을 찾는지. 시니어와 주니어를 가르는 지점입니다.",
      en: "Whether you execute the request or find the question behind it. This separates senior from junior.",
    },
    frame: {
      ko: "먼저 묻는 것을 보여 줍니다. 이걸 보고 어떤 결정을 하려는지, 얼마나 자주 볼지, 지금은 어떻게 하고 있는지, 그리고 숫자가 특정 값이면 무엇을 바꿀 것인지. 마지막 질문이 핵심입니다. 답이 '아무것도'면 대시보드가 아니라 일회성 분석으로 끝내는 게 맞습니다. 그다음 만들기로 했다면 설계 원칙을 말합니다. 지표 정의를 한곳에 두고 쿼리를 복제하지 않기, 자동 갱신과 신선도 표시, 그리고 아무도 안 보는 대시보드를 주기적으로 걷어내는 것. 요청을 거절하는 게 아니라 더 싼 답을 제안하는 톤을 유지합니다.",
      en: "Show the questions first: what decision this supports, how often they will look, what they do today, and what they would change if the number hit some value. That last one is the key — if the answer is \"nothing,\" a one-off analysis is the right deliverable, not a dashboard. If you do build it, state the principles: one place for metric definitions rather than copied queries, automated refresh with a freshness indicator, and periodically retiring dashboards nobody opens. Keep the tone of offering something cheaper, not of refusing.",
    },
  },
  {
    id: "ds-09",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "분석을 끝내고 나서 결론이 틀렸다는 걸 알게 된 적이 있나요?",
      en: "Have you ever found out your analysis was wrong after you delivered it?",
    },
    asks: {
      ko: "실수를 어떻게 처리하는지. 데이터 직군에서는 틀린 숫자가 의사결정으로 번지기 때문에 특히 중요합니다.",
      en: "How you handle being wrong. In data roles a wrong number propagates into decisions.",
    },
    frame: {
      ko: "숨기지 않은 사례를 고릅니다. 무엇이 틀렸는지(조인에서 행이 늘어났다, 필터가 특정 집단을 날렸다, 시간대 처리가 어긋났습니다), 어떻게 발견했는지, 발견하고 몇 시간 안에 누구에게 어떻게 알렸는지, 그리고 그 결정이 이미 실행됐다면 되돌리기 위해 무엇을 했는지. 마지막으로 재발 방지를 구체적으로 말합니다. 쿼리 결과에 행 수 검증을 붙였다, 핵심 분석은 다른 사람이 독립적으로 재현하게 했다, 지표 정의를 코드로 옮겼습니다. 반성만 있고 조치가 없으면 약한 답입니다.",
      en: "Pick a case you did not hide. What was wrong (a join that multiplied rows, a filter that dropped a group, a timezone mismatch), how you found it, who you told and how fast, and — if the decision had already shipped — what you did to unwind it. Then be concrete about prevention: row-count assertions on the query, having someone reproduce key analyses independently, moving metric definitions into code. Remorse without a change is the weak version.",
    },
  },
  {
    id: "ds-10",
    track: ["job"],
    region: ["kr"],
    field: ["ds"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "데이터가 정리되어 있지 않은 조직에 들어갔습니다. 첫 달에 무엇을 하겠습니까?",
      en: "You join an organisation with no data hygiene. What do you do in the first month?",
    },
    asks: {
      ko: "국내 기업 면접에서 자주 나오는 현실 질문. 이상적인 환경을 전제하는 사람인지 봅니다.",
      en: "A common Korean-market reality question: whether you assume an ideal environment.",
    },
    frame: {
      ko: "전면 재설계를 말하지 않습니다. 순서를 말합니다. 첫째, 지금 회사가 실제로 쓰는 숫자 세 개를 찾아 그 계산 경로를 끝까지 추적합니다. 대개 여기서 정의 불일치가 드러납니다. 둘째, 가장 자주 묻는 질문 하나를 골라 그것만 신뢰할 수 있게 만듭니다. 셋째, 그 과정에서 만든 정의를 문서가 아니라 쿼리나 테이블로 고정합니다. 넷째, 계측이 빠진 지점을 목록화해서 제품팀과 우선순위를 합의합니다. 핵심은 신뢰를 먼저 쌓아야 인프라 투자를 승인받을 수 있다는 점이고, 그걸 말로 짚으면 조직 감각이 있는 것으로 읽힙니다.",
      en: "Do not propose a rebuild. Propose an order. One: find the three numbers the company actually uses and trace each calculation to its source — definition mismatches surface here. Two: pick the single most frequently asked question and make just that one trustworthy. Three: freeze the definitions you produced as a query or table, not a document. Four: list the missing instrumentation and agree priorities with the product team. The point is that credibility has to come before anyone funds infrastructure, and saying so reads as organisational sense.",
    },
  },
  {
    id: "ds-11",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds", "stats"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "이탈을 예측하는 모델을 만들었습니다. 이걸로 무엇을 하나요?",
      en: "You built a churn model. What do you do with it?",
    },
    asks: {
      ko: "예측과 개입을 구분하는지. 이탈 예측은 거의 항상 인과 질문으로 바뀌어야 합니다.",
      en: "Whether you separate prediction from intervention. Churn prediction almost always has to become a causal question.",
    },
    frame: {
      ko: "핵심 반전을 짚습니다. 이탈 확률이 높은 사람에게 쿠폰을 주는 것이 최선이 아닐 수 있습니다. 어차피 나갈 사람과 개입으로 잡히는 사람은 다르기 때문입니다. 그래서 필요한 것은 이탈 확률이 아니라 개입의 효과(uplift)이고, 그걸 알려면 무작위 실험이 필요합니다. 그다음 실무를 말합니다. 모델은 대상을 좁히는 데 쓰고, 효과는 실험으로 측정하며, 예산 제약 아래서는 개입 효과가 큰 구간부터 집행합니다. 마지막으로 이탈 정의 자체(며칠 무활동인지)가 모든 결론을 좌우한다는 점을 덧붙입니다.",
      en: "Name the twist: giving the highest-risk users a coupon may not be optimal, because those who will leave regardless are not the same people as those an intervention saves. What you need is the uplift of the intervention, not the churn probability — and that requires randomisation. Then the practice: use the model to narrow the audience, measure the effect with an experiment, and under a budget spend on the segments with the largest uplift. Close by noting that the definition of churn itself — how many days of inactivity — drives every conclusion.",
    },
  },
  {
    id: "ds-12",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "심슨의 역설이 실제 분석에서 나타났던 상황을 설명해 주세요.",
      en: "Describe a situation where Simpson's paradox showed up in a real analysis.",
    },
    asks: {
      ko: "집계의 함정을 경험으로 아는지. 개념만 아는 사람과 데이터에서 당해 본 사람이 다르게 답합니다.",
      en: "Whether aggregation traps are experience or trivia. People who have been bitten answer differently.",
    },
    frame: {
      ko: "구조를 먼저 말합니다. 집단별로는 한 방향인데 합치면 반대로 보이는 것은 집단 간 비중이 처치와 상관될 때 생깁니다. 전형적인 예를 듭니다. 신규 사용자 비중이 높은 실험군은 전체 전환율이 낮게 나오지만 신규·기존 각각에서는 더 높을 수 있습니다. 그다음 실무 대응을 말합니다. 결과를 항상 핵심 축으로 쪼개 보기, 배정 불균형 검사, 사전에 정한 공변량으로 층화 또는 조정하기. 마지막이 중요합니다. 쪼갰을 때 어느 쪽을 믿을지는 통계가 아니라 인과 구조가 정합니다. 집단이 처치 이후에 결정된 변수라면 그걸로 쪼개면 안 됩니다.",
      en: "Give the structure first: group-level and pooled results reverse when group composition correlates with treatment. Then the canonical case — an arm skewed toward new users shows lower overall conversion while being higher within both new and returning. Then the practice: always cut results by the key axes, check assignment balance, and stratify or adjust on pre-specified covariates. The last point matters most: which level to believe is decided by causal structure, not statistics — if the grouping variable is determined after treatment, you must not condition on it.",
    },
  },
  {
    id: "ds-13",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "요청이 한꺼번에 들어옵니다. 우선순위를 어떻게 정하나요?",
      en: "Requests pile up. How do you prioritise?",
    },
    asks: {
      ko: "데이터 직군 특유의 문제. 모든 팀이 분석을 요청하고, 거절하지 못하면 아무것도 깊게 못 합니다.",
      en: "A problem specific to data roles: every team asks, and someone who cannot say no never goes deep on anything.",
    },
    frame: {
      ko: "기준을 두 축으로 둡니다. 이 분석이 바꿀 수 있는 결정의 크기와 되돌릴 수 없는 정도, 그리고 드는 시간. 그다음 실제 운영 방식을 말합니다. 요청을 받을 때 '이 숫자를 보고 무엇을 결정하는지'와 '언제까지 필요한지'를 묻는 양식, 반복 요청은 한 번 제대로 만들어 셀프서브로 넘기기, 10분이면 되는 것은 즉시 처리해서 신뢰를 쌓기, 그리고 큰 분석은 주 단위로 공개된 목록에 올려 우선순위 논쟁을 요청자들 사이에서 일어나게 하기. 마지막 장치가 있으면 조직을 운영해 본 사람으로 읽힙니다.",
      en: "Use two axes: the size and irreversibility of the decision the analysis could change, and the time it costs. Then describe the actual operating model: an intake that asks what decision the number feeds and by when; building repeat requests properly once and handing them over as self-serve; doing the ten-minute ones immediately to bank credibility; and putting the large ones on a visible weekly list so prioritisation arguments happen between requesters rather than with you. Having that last mechanism reads as someone who has run a function.",
    },
  },
  {
    id: "ds-14",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["ds"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "분석 결과를 다른 사람이 재현할 수 있게 만드는 본인의 방식은 무엇인가요?",
      en: "What is your own practice for making an analysis reproducible?",
    },
    asks: {
      ko: "작업 습관. 노트북 하나에 다 때려 넣는 사람인지, 쓰고 나서 남는 걸 만드는 사람인지.",
      en: "Working habits: everything in one notebook, or work that survives you.",
    },
    frame: {
      ko: "구체적인 장치를 댑니다. 원본 데이터를 건드리지 않고 추출 쿼리를 버전 관리에 두기, 노트북은 탐색용이고 결론에 쓰인 계산은 스크립트나 파이프라인으로 옮기기, 난수 시드와 데이터 스냅샷 시점을 기록하기, 중간 산출물에 행 수와 키 유일성 검증을 넣기, 그리고 결과 숫자와 그것을 만든 코드 경로를 문서에 함께 적기. 왜 이렇게 하는지 이유를 한 줄 붙입니다. 석 달 뒤에 같은 질문이 다시 들어오고, 그때 답이 달라지면 숫자가 아니라 사람을 못 믿게 됩니다.",
      en: "Name the mechanisms: never touch the source data and keep extraction queries in version control; treat notebooks as exploration and move anything a conclusion rests on into a script or pipeline; record the random seed and the snapshot date; assert row counts and key uniqueness on intermediate outputs; and write the result numbers next to the code path that produced them. Add one line of reasoning: the same question returns in three months, and if the answer differs then, what people stop trusting is not the number but you.",
    },
  },
];
