import type { Question } from "../types";

/** HCI · 사용자 연구. 방법을 고르는 근거와 주장의 범위를 가장 집요하게 묻는 분야. */
export const HCI_QUESTIONS: Question[] = [
  {
    id: "hc-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hci"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "이 질문에 어떤 연구 방법을 쓸지 어떻게 정하나요?",
      en: "How do you choose a method for a given research question?",
    },
    asks: {
      ko: "방법을 손에 익은 것으로 고르는지, 질문의 성격에서 끌어내는지. HCI 면접의 기본 축입니다.",
      en: "Whether you pick the method you know or derive it from the question. The basic axis of HCI interviews.",
    },
    frame: {
      ko: "질문의 유형부터 분류합니다. 무엇이 일어나는지 모르는 단계면 관찰과 인터뷰, 다이어리 연구. 왜 그런지가 궁금하면 맥락적 질의와 사고구술. 어느 쪽이 나은지를 알고 싶으면 통제 실험. 얼마나 흔한지를 알고 싶으면 설문이나 로그 분석. 그다음 각 방법이 주장할 수 있는 것의 범위를 말합니다. 인터뷰 8명으로 빈도를 말할 수 없고, 로그로 이유를 말할 수 없습니다. 좋은 답은 대개 혼합 설계이고, 무엇을 무엇으로 삼각측량하는지까지 말합니다.",
      en: "Classify the question first. If you do not yet know what happens: observation, interviews, diary studies. If you want to know why: contextual inquiry, think-aloud. If you want to know which is better: a controlled experiment. If you want to know how common it is: a survey or log analysis. Then state what each method may claim — eight interviews cannot speak to frequency, and logs cannot speak to reasons. The strong answer is usually a mixed design, naming what triangulates what.",
    },
    probes: [
      { ko: "표본 수는 어떻게 정하나요?", en: "How do you decide how many participants?" },
    ],
  },
  {
    id: "hc-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hci"],
    cat: "craft",
    diff: 1,
    q: {
      ko: "사용자 인터뷰에서 유도질문을 피하는 본인의 방법은 무엇인가요?",
      en: "How do you keep yourself from asking leading questions in an interview?",
    },
    asks: {
      ko: "인터뷰를 실제로 해 봤는지. 해 본 사람은 구체적인 습관을 말하고, 아닌 사람은 원칙만 말합니다.",
      en: "Whether you have really run interviews. People who have name habits; people who have not name principles.",
    },
    frame: {
      ko: "실제 기술을 댑니다. 의견이 아니라 과거 행동을 묻는다(이게 좋으세요가 아니라 마지막으로 이걸 쓰신 게 언제인가요), 가설을 질문에 넣지 않는다, 침묵을 참는다, 상대의 단어를 그대로 돌려준다, 그리고 '왜'를 연달아 쓰는 대신 그 장면을 다시 묘사하게 합니다. 준비 쪽도 말합니다. 질문지를 소리 내어 읽어 보며 전제를 찾아내기, 동료에게 파일럿을 돌리기, 그리고 인터뷰 후 전사에서 자기 발화 비율을 세어 보기. 마지막 장치가 있으면 확실히 다르게 들립니다.",
      en: "Name real techniques: ask about past behaviour rather than opinion (not \"would you like this\" but \"when did you last do this\"), keep the hypothesis out of the question, tolerate silence, reflect the participant's own words back, and instead of stacking \"why\" ask them to describe the scene again. Cover preparation too: reading the guide aloud to catch presuppositions, piloting on a colleague, and counting your own share of the talking in the transcript afterwards. That last habit makes you sound different.",
    },
  },
  {
    id: "hc-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hci"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "사용자가 원한다고 말한 것과 실제 행동이 다를 때 무엇을 믿나요?",
      en: "When what users say they want differs from what they do, which do you trust?",
    },
    asks: {
      ko: "진술 데이터와 행동 데이터의 성질을 이해하는지. HCI와 제품 연구 모두에서 핵심입니다.",
      en: "Whether you understand the nature of stated versus revealed data. Central in both HCI and product research.",
    },
    frame: {
      ko: "둘 중 하나를 고르는 대신 각각이 무엇을 측정하는지 분리합니다. 진술은 선호의 표현이 아니라 사회적 맥락 속에서의 자기 설명이고, 행동은 선호가 아니라 제약 아래에서의 선택입니다. 그래서 불일치 자체가 데이터입니다. 불일치가 보이면 묻습니다. 지금 구조가 그 행동을 강제하고 있지는 않은가(기본값, 전환 비용), 말한 것이 열망인가 실제 요구인가, 측정 구간이 다르지는 않은가. 실무적으로는 행동을 기준으로 삼되 이유는 진술에서 찾고, 둘이 끝까지 어긋나면 작은 실험으로 가릅니다.",
      en: "Instead of choosing, separate what each measures. A statement is self-explanation within a social setting, not a preference; behaviour is choice under constraints, not a preference either. So the mismatch is itself data. When you see one, ask: is the current structure forcing that behaviour (defaults, switching costs), is the stated want aspiration or requirement, and are the two measured over different windows. In practice: anchor on behaviour, take the reasons from statements, and when they keep disagreeing, settle it with a small experiment.",
    },
  },
  {
    id: "hc-04",
    track: ["phd"],
    region: ["us"],
    field: ["hci"],
    cat: "critique",
    diff: 2,
    q: {
      ko: "참가자 12명으로 한 질적 연구에 대해 표본이 작다는 비판을 받으면 어떻게 답하나요?",
      en: "A reviewer says your qualitative study with twelve participants is underpowered. How do you respond?",
    },
    asks: {
      ko: "질적 연구의 타당성 기준을 설명할 수 있는지. 방어적으로 가면 지고, 기준을 제시하면 이깁니다.",
      en: "Whether you can articulate the validity criteria of qualitative work. Defensiveness loses; criteria win.",
    },
    frame: {
      ko: "주장의 종류가 다르다는 데서 출발합니다. 이 연구가 주장하는 것은 빈도나 일반화가 아니라 현상의 존재와 구조입니다. 그러므로 평가 기준도 다릅니다. 참가자 선정의 이론적 근거(최대 변량 표집인지 극단 사례인지), 포화에 도달했다는 증거, 코딩의 투명성과 다중 코더 신뢰도, 반례를 찾아 보고했는지, 그리고 연구자 자신의 위치성. 그다음 한계를 스스로 긋습니다. 이 결과로 얼마나 흔한지는 말할 수 없고, 그걸 알려면 다음 단계로 설문이나 로그 분석이 필요하다고. 한계를 먼저 그으면 비판이 갈 곳이 없어집니다.",
      en: "Start from the kind of claim. The study claims the existence and structure of a phenomenon, not its frequency or generality — so it is judged differently: the theoretical basis for sampling (maximum variation, extreme cases), evidence of saturation, transparency of coding and inter-coder agreement, whether you sought and reported disconfirming cases, and your own positionality. Then draw the limit yourself: this cannot say how common it is, and establishing that needs a survey or log analysis next. Drawing the limit first leaves the critique nowhere to land.",
    },
  },
  {
    id: "hc-05",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hci"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "연구 결과를 제품팀이 무시했습니다. 어떻게 하겠습니까?",
      en: "The product team ignored your research. What do you do?",
    },
    asks: {
      ko: "영향력을 어떻게 만드는지. UX 리서처 직군에서 가장 자주 나오는 실제 문제입니다.",
      en: "How you create influence. The most common real problem in UX research roles.",
    },
    frame: {
      ko: "원인을 먼저 나눠 봅니다. 결과가 결정 시점보다 늦게 나왔는지, 결론이 실행 가능한 형태가 아니었는지, 결과가 이미 정해진 방향과 충돌했는지, 아니면 애초에 아무도 그 질문에 투자하지 않았는지. 각각 처방이 다르다는 점을 보입니다. 타이밍 문제면 연구 주기를 로드맵에 맞추고, 실행 문제면 발견을 설계 선택지로 번역하고, 정치 문제면 이해관계자를 연구에 참여시켜 결과를 공동 소유하게 합니다. 마지막으로 실제 사례에서 어떻게 바꿨는지 말합니다. 관찰 세션에 엔지니어를 앉혀 두는 것만으로 논쟁이 끝난 경우가 많습니다.",
      en: "Separate the causes first: the findings landed after the decision point, the conclusion was not in an actionable form, it conflicted with a direction already chosen, or nobody was invested in the question to begin with. Show that each has a different prescription — align the research cycle with the roadmap for timing, translate findings into design options for actionability, bring stakeholders into the study so they co-own the result for politics. Then give a real case. Often simply putting an engineer in the observation room ends the argument.",
    },
  },
  {
    id: "hc-06",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hci", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "AI 기능의 사용자 경험을 설계할 때 일반 기능과 무엇이 다른가요?",
      en: "What is different about designing the experience of an AI feature?",
    },
    asks: {
      ko: "확률적으로 틀리는 시스템을 다룰 줄 아는지. 지금 HCI 채용에서 가장 수요가 큰 지점입니다.",
      en: "Whether you can design for a system that is probabilistically wrong. The most in-demand area in HCI hiring now.",
    },
    frame: {
      ko: "차이를 구조적으로 말합니다. 출력이 확정적이지 않고, 실패가 조용하며, 사용자가 시스템의 능력 경계를 추측해야 합니다. 그래서 설계 과제가 달라집니다. 기대 설정(무엇을 못 하는지 먼저 보여 주기), 실패의 비용에 맞춘 상호작용 형태(제안인지 자동 실행인지), 되돌리기와 수정의 비용을 낮추기, 불확실성을 숫자가 아닌 형태로 전달하기, 그리고 사용자 교정이 시스템에 반영되는 경로. 평가 쪽도 짚습니다. 정확도가 아니라 과제 완료 시간, 수정 횟수, 그리고 과신 여부를 측정해야 합니다.",
      en: "State the differences structurally: output is non-deterministic, failures are quiet, and users must guess the capability boundary. So the design problems change — setting expectations (showing what it cannot do first), matching interaction form to the cost of error (suggest versus act), making undo and correction cheap, conveying uncertainty in a form that is not a number, and giving user corrections a path back into the system. Cover evaluation too: measure task completion time, number of corrections and over-reliance, not accuracy.",
    },
  },
  {
    id: "hc-07",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hci"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "접근성을 설계 단계에서 어떻게 다루나요?",
      en: "How do you handle accessibility at design time?",
    },
    asks: {
      ko: "접근성을 체크리스트로 보는지 설계 조건으로 보는지. HCI 쪽에서는 태도가 바로 드러납니다.",
      en: "Whether accessibility is a checklist or a design constraint. The attitude shows immediately.",
    },
    frame: {
      ko: "나중에 붙일 수 없는 것들부터 말합니다. 정보 구조와 읽기 순서, 의미 있는 마크업, 포커스 이동 경로, 색에만 의존하지 않는 상태 표현, 그리고 터치 목표 크기. 이것들은 구조이지 장식이 아니라서 나중에 고치려면 다시 만들어야 합니다. 그다음 실제 절차를 말합니다. 스크린리더로 직접 써 보기, 키보드만으로 전체 과제 수행해 보기, 대비 기준 확인, 그리고 장애 당사자를 참가자로 포함한 테스트. 마지막으로 범위를 넓힙니다. 일시적·상황적 제약(한 손, 밝은 햇빛, 소음)까지 포함하면 접근성 설계는 모두에게 이득이라는 근거가 생깁니다.",
      en: "Start with what cannot be bolted on later: information architecture and reading order, meaningful markup, focus order, state conveyed by more than colour, and touch-target size. These are structure, not decoration, so fixing them later means rebuilding. Then the procedure: using it with a screen reader yourself, completing the whole task keyboard-only, checking contrast, and testing with disabled participants. Finally widen the frame — including temporary and situational constraints (one hand, bright sun, noise) is what makes the case that this benefits everyone.",
    },
  },
  {
    id: "hc-08",
    track: ["phd"],
    region: ["us"],
    field: ["hci"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "HCI 연구가 산업계에 흡수되면서 학계가 할 일이 남아 있다고 보나요?",
      en: "As HCI research gets absorbed into industry, is there anything left for academia?",
    },
    asks: {
      ko: "분야의 위치를 스스로 설명할 수 있는지. 박사과정을 왜 하려는지와 직결됩니다.",
      en: "Whether you can account for the field's position — which is the same as why you want a PhD.",
    },
    frame: {
      ko: "산업계가 구조적으로 못 하는 것을 짚습니다. 시간 지평이 긴 연구(몇 년에 걸친 행동 변화), 회사의 이익과 어긋나는 질문(주목 경제의 해악, 다크 패턴, 플랫폼 노동), 제품이 없는 인구 집단, 그리고 방법론 자체의 개발. 그다음 본인이 하려는 것을 그중 하나에 놓습니다. 산업계를 깎아내리지 않는 게 좋습니다. 실제로 많은 평가 방법은 산업에서 더 빨리 발전하고 있고, 그걸 인정하면서 보완 관계로 말하는 쪽이 성숙하게 들립니다.",
      en: "Name what industry structurally cannot do: long-horizon work (behaviour change over years), questions that cut against the company's interest (attention harms, dark patterns, platform labour), populations with no product behind them, and the development of methods themselves. Then place your own intention in one of those. Do not disparage industry — many evaluation methods genuinely advance faster there, and granting that while framing the relationship as complementary sounds mature.",
    },
  },
  {
    id: "hc-09",
    track: ["job"],
    region: ["us", "kr"],
    field: ["hci", "ds"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "정성 연구와 정량 데이터가 반대 결론을 가리킵니다. 어떻게 정리하나요?",
      en: "Qualitative findings and quantitative data point opposite ways. How do you resolve it?",
    },
    asks: {
      ko: "혼합 방법을 실제로 다뤄 봤는지. 둘 중 하나를 버리는 사람인지 봅니다.",
      en: "Whether you have genuinely worked mixed methods, or simply discard one side.",
    },
    frame: {
      ko: "충돌이 아닌 경우를 먼저 배제합니다. 측정 대상이 같은지(정량은 전체 사용자, 정성은 신규 사용자만 봤을 수 있습니다), 시점이 같은지, 지표 정의가 같은지. 실제로 다른 것을 보고 있었던 경우가 많습니다. 진짜 충돌이면 각 증거의 강점을 적어 봅니다. 정량은 규모와 방향, 정성은 기전. 그다음 둘 다 설명하는 가설을 세웁니다. 예를 들어 전체 지표는 올랐는데 인터뷰에서 불만이 나오면, 특정 집단에서 비용이 발생하고 다수에서 작은 이득이 생긴 구조일 수 있습니다. 마지막으로 그 가설을 가를 수 있는 작은 추가 측정을 제안합니다.",
      en: "First rule out the non-conflicts: are they measuring the same population (the quant covers all users, the qual only new ones), the same period, the same definition? Often they were looking at different things. If the conflict is real, write down each side's strength — quant gives magnitude and direction, qual gives mechanism — then form a hypothesis that explains both. A metric rising while interviews surface complaints can mean a cost concentrated in one group and a small gain across the majority. Finish by proposing the small additional measurement that would separate the hypotheses.",
    },
  },
  {
    id: "hc-10",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hci"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "사용성 테스트에서 참가자가 과제를 못 끝냈습니다. 무엇을 기록하나요?",
      en: "A participant fails the task in a usability test. What do you record?",
    },
    asks: {
      ko: "관찰 데이터를 어떻게 남기는지. 실무에서 이 기록의 질이 결과물의 질을 결정합니다.",
      en: "How you capture observation. In practice the quality of these notes decides the quality of the finding.",
    },
    frame: {
      ko: "해석과 관찰을 분리해서 기록한다는 점을 먼저 말합니다. 관찰은 '세 번째 화면에서 12초 멈춤, 상단 메뉴를 두 번 열었다 닫음', 해석은 그 뒤에 따로. 그다음 기록할 항목을 댑니다. 막힌 지점과 복구 시도, 참가자의 발화 그대로, 어디서 도움을 요청했는지, 과제를 어떻게 재해석했는지, 그리고 진행자가 개입한 지점(이건 반드시 기록해야 이후 분석이 오염되지 않습니다). 마지막으로 실패를 심각도로 분류하는 기준을 말합니다. 빈도, 영향, 그리고 우회 가능성.",
      en: "Say first that you record observation and interpretation separately: the observation is \"paused 12 seconds on the third screen, opened and closed the top menu twice,\" the interpretation comes after. Then list what you capture: where they stalled and what recovery they attempted, their words verbatim, where they asked for help, how they reinterpreted the task, and every point at which the moderator intervened — recording that is what keeps the later analysis clean. Close with how you grade severity: frequency, impact, and whether a workaround exists.",
    },
  },
  {
    id: "hc-11",
    track: ["phd"],
    region: ["us"],
    field: ["hci", "neuro"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "생리 신호나 시선 데이터를 사용자 연구에 쓸 때 무엇을 조심해야 하나요?",
      en: "What do you watch out for when using physiological or eye-tracking data in user research?",
    },
    asks: {
      ko: "측정이 화려한 데이터를 과잉 해석하지 않는지. 신경생리 도구를 쓰는 HCI 연구의 단골 약점입니다.",
      en: "Whether impressive-looking data gets over-read. The standard weakness of neurophysiological HCI work.",
    },
    frame: {
      ko: "역추론 문제부터 말합니다. 동공이 커졌다는 사실에서 인지 부하를 결론으로 끌어내려면, 동공을 키우는 다른 원인(밝기, 각성, 놀람)이 통제되어야 합니다. 시선도 마찬가지로 주시가 주의를 뜻하지는 않습니다. 그다음 실무 항목을 댑니다. 조명과 화면 밝기 고정, 기준선 측정과 개인 내 정규화, 움직임 잡음, 참가자 간 편차가 커서 집단 평균이 아무도 대표하지 않는 문제, 그리고 표본 수 대비 분석 자유도. 마지막으로 가장 중요한 말을 합니다. 이런 신호는 행동 지표를 대체하는 게 아니라 행동으로 안 보이는 기전을 보완할 때만 가치가 있습니다.",
      en: "Start from reverse inference: concluding cognitive load from a dilated pupil requires controlling the other causes of dilation — luminance, arousal, surprise. Likewise, fixation is not attention. Then the practical list: fixed lighting and screen brightness, baseline measurement and within-subject normalisation, motion artefacts, between-subject variance so large that the group mean represents nobody, and analytic degrees of freedom against a small sample. Close with the important sentence: these signals earn their place by explaining a mechanism behaviour cannot show, not by replacing behavioural measures.",
    },
  },
  {
    id: "hc-12",
    track: ["job"],
    region: ["kr"],
    field: ["hci"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "디자이너·기획자·개발자 사이에서 리서처의 역할을 어떻게 정의하나요?",
      en: "How do you define the researcher's role among designers, PMs and engineers?",
    },
    asks: {
      ko: "국내 조직에서 리서처 자리가 모호한 경우가 많습니다. 스스로 역할을 정의할 수 있는 사람을 찾습니다.",
      en: "The researcher's seat is often undefined in Korean organisations; they want someone who can define it.",
    },
    frame: {
      ko: "역할을 산출물로 정의하지 않고 질문으로 정의합니다. 리서처는 '무엇을 만들까'를 정하는 사람이 아니라 '지금 우리가 모르는 것 중 가장 비싼 것이 무엇인가'를 정하고 그것을 줄이는 사람입니다. 그다음 실제 접점을 말합니다. 기획과는 문제 정의 단계에서, 디자인과는 선택지 비교 단계에서, 개발과는 실제 동작 제약과 계측 설계에서. 마지막으로 경계도 긋습니다. 모든 결정에 데이터가 필요한 것은 아니고, 되돌리기 쉬운 결정은 그냥 해 보는 게 싸다는 것을 리서처가 먼저 말할 수 있어야 신뢰를 얻습니다.",
      en: "Define the role by the question, not the deliverable: the researcher does not decide what to build, they decide which of our current unknowns is the most expensive and then reduce it. Then name the actual interfaces — with PMs at problem definition, with design when comparing options, with engineering on real constraints and instrumentation. Finally draw the boundary: not every decision needs data, and reversible decisions are cheaper to just try. A researcher who says that first is the one who earns trust.",
    },
  },
  {
    id: "hc-13",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["hci"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "프로토타입을 어느 수준까지 만들어서 테스트하나요?",
      en: "At what fidelity do you prototype before testing?",
    },
    asks: {
      ko: "비용과 학습의 교환을 아는지. 과하게 만들고 테스트하면 되돌릴 수 없습니다.",
      en: "Whether you trade cost against learning. Prototype too far and you cannot go back.",
    },
    frame: {
      ko: "질문에 따라 다르다고 말하고 기준을 줍니다. 개념이 이해되는지, 정보 구조가 맞는지를 보려면 종이나 와이어프레임으로 충분합니다. 상호작용 타이밍, 제스처, 애니메이션으로 생기는 이해가 쟁점이면 작동하는 프로토타입이 필요합니다. 그리고 충실도가 올라갈수록 참가자가 시각 디자인에 대해 말하기 시작해 원래 질문이 묻힌다는 점을 짚습니다. 실무 요령도 하나. 미완성으로 보이게 만들어야 비판을 받기 쉽습니다. 완성도가 높으면 사람들은 예의를 차립니다.",
      en: "Say it depends on the question, then give the criteria. To test whether the concept is understood or the information architecture holds, paper or wireframes suffice. When the issue is interaction timing, gesture, or understanding created by motion, you need something that runs. Note the cost of fidelity: the higher it goes, the more participants start commenting on visual design and bury the original question. One practical trick: make it look unfinished so criticism comes easily — polish makes people polite.",
    },
  },
  {
    id: "hc-14",
    track: ["phd"],
    region: ["us"],
    field: ["hci"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "시스템을 만드는 연구와 사람을 이해하는 연구 중 어느 쪽에 가깝나요?",
      en: "Are you closer to building systems or to understanding people?",
    },
    asks: {
      ko: "HCI 안의 두 문화 중 어디에 속하는지. 연구실마다 요구하는 기술이 완전히 다릅니다.",
      en: "Which of HCI's two cultures you belong to. The required skills differ completely by lab.",
    },
    frame: {
      ko: "한쪽을 고르되 다른 쪽을 존중하는 근거를 댑니다. 시스템 쪽이면 무엇을 만들어 봤는지 구체적으로 말하고, 그 시스템이 어떤 경험적 질문을 가능하게 했는지 연결합니다. 이해 쪽이면 어떤 방법에 숙련됐는지와 함께, 발견이 설계에 어떻게 들어갔는지 사례를 댑니다. 좋은 답은 자기 작업에서 두 축이 어떻게 맞물렸는지 보여 주는 답이고, 억지로 둘 다 잘한다고 말하는 답이 아닙니다. 지원하는 연구실이 어느 쪽인지 알고 말하는 것도 중요합니다.",
      en: "Pick a side, with reasons that respect the other. If systems: say concretely what you have built and connect it to the empirical question that system made askable. If understanding: name the methods you are skilled in and give a case where a finding entered a design. The strong answer shows how the two axes interlocked in your own work; the weak one claims both. Knowing which side the lab you are applying to sits on matters too.",
    },
  },
];
