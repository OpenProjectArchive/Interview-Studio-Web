import type { Question } from "../types";

/** 행동·협업·실무 2차분. 미국 기업 면접의 행동 라운드는 거의 이 범위 안에서 돈다. */
export const PEOPLE2_QUESTIONS: Question[] = [
  {
    id: "p2-01",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "본인이 주도해서 시작한 일 중 가장 큰 것은 무엇이었나요?",
      en: "What is the biggest thing you started on your own initiative?",
    },
    asks: {
      ko: "시키는 일만 하는 사람인지. 시니어 자리일수록 이 질문의 비중이 커집니다.",
      en: "Whether you only do what you are told. The more senior the role, the more weight this carries.",
    },
    frame: {
      ko: "문제를 내가 발견한 경위 → 아무도 시키지 않았는데 시작한 이유 → 다른 사람을 어떻게 설득했는지 → 결과. 설득 단계를 꼭 넣습니다. 혼자 만든 것은 주도성이지만, 남을 움직인 것은 영향력입니다.",
      en: "How you found the problem, why you started with nobody asking, how you brought others along, and the outcome. Keep the persuasion step: building it alone is initiative, moving other people is influence.",
    },
    probes: [{ ko: "반대한 사람은 없었나요?", en: "Did anyone push back?" }],
  },
  {
    id: "p2-02",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "범위를 줄여야 했던 경험을 말해 주세요. 무엇을 버렸나요?",
      en: "Tell me about a time you had to cut scope. What did you drop?",
    },
    asks: {
      ko: "우선순위를 실제로 매겨 본 적이 있는지. 무엇을 버렸는지 구체적으로 말하지 못하면 안 해 본 것입니다.",
      en: "Whether you have really prioritised. If you cannot name what you dropped, you have not done it.",
    },
    frame: {
      ko: "원래 범위 → 제약이 생긴 시점 → 버린 것과 남긴 것, 그리고 그 기준 → 버린 것이 나중에 문제가 됐는지. 마지막 항목이 솔직하면 신뢰가 갑니다. 기준은 보통 '사용자가 바로 체감하는가'와 '나중에 되돌릴 수 있는가'입니다.",
      en: "The original scope, when the constraint appeared, what you cut and kept and on what rule, and whether the cut came back to bite you. Honesty on the last part buys trust. The rule is usually: does a user feel it now, and can it be added back later.",
    },
  },
  {
    id: "p2-03",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "데이터가 본인 직관과 반대였던 적이 있나요?",
      en: "Tell me about a time the data contradicted your intuition.",
    },
    asks: {
      ko: "데이터를 실제로 보는 사람인지, 아니면 결론을 정해 놓고 숫자를 찾는 사람인지.",
      en: "Whether you actually look at data, or decide first and then go looking for numbers.",
    },
    frame: {
      ko: "직관이 무엇이었고 왜 그렇게 믿었는지 먼저 말합니다(근거 없는 직관은 직관이 아닙니다). 데이터가 무엇을 보여 줬는지 → 데이터 자체를 먼저 의심해서 검증한 과정 → 그래도 맞았을 때 무엇을 바꿨는지.",
      en: "Say what the intuition was and why you held it; an intuition without a basis is not one. Then what the data showed, how you checked the data itself first, and what you changed when it held up.",
    },
  },
  {
    id: "p2-04",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "누군가를 설득하지 못했던 경험을 말해 주세요.",
      en: "Tell me about a time you failed to convince someone.",
    },
    asks: {
      ko: "실패한 설득을 분석할 수 있는지. 성공담만 준비해 온 지원자를 걸러내는 질문입니다.",
      en: "Whether you can analyse a failed persuasion. It filters candidates who only prepared wins.",
    },
    frame: {
      ko: "쟁점 → 내가 쓴 논거 → 상대가 실제로 신경 쓰던 것(보통 내 논거와 다른 축) → 그래서 무엇을 배웠는지. '내가 기술적 정확성으로 설득하려 했는데 상대의 문제는 일정이었다' 같은 구조가 가장 좋습니다.",
      en: "The issue, the argument you used, what they actually cared about (usually a different axis), and what you learned. The strongest shape is: I argued on technical correctness and their problem was the schedule.",
    },
  },
  {
    id: "p2-05",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "품질과 속도 사이에서 속도를 택했던 경험과, 반대로 품질을 택했던 경험을 각각 말해 주세요.",
      en: "Give me one time you chose speed over quality, and one time you chose quality over speed.",
    },
    asks: {
      ko: "둘 다 할 수 있는 사람인지. 한쪽만 답하면 그쪽으로 치우친 사람으로 분류됩니다.",
      en: "Whether you can do both. Answering only one side files you on that side.",
    },
    frame: {
      ko: "각 사례에 판단 근거를 붙입니다. 속도를 택한 쪽: 되돌릴 수 있었고, 빨리 배우는 게 더 중요했습니다. 품질을 택한 쪽: 되돌리기 어려웠고, 틀렸을 때 비용이 컸습니다. 같은 기준(가역성과 비용)으로 두 사례를 설명하면 일관된 사람으로 보입니다.",
      en: "Attach the reasoning to each. Speed: it was reversible and learning fast mattered more. Quality: it was hard to undo and the cost of being wrong was high. Explaining both with the same rule, reversibility and cost, makes you look consistent.",
    },
  },
  {
    id: "p2-06",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "본인이 받은 피드백 중 가장 아팠던 것은 무엇이었나요?",
      en: "What is the hardest piece of feedback you have received?",
    },
    asks: {
      ko: "피드백을 받아들이는 방식. 그리고 실제로 행동이 바뀌었는지.",
      en: "How you take feedback, and whether behaviour actually changed.",
    },
    frame: {
      ko: "피드백을 거의 원문 그대로 인용합니다. 포장하면 힘이 빠집니다. 처음에 어떻게 반응했는지 솔직히 말하고(방어적이었다면 그렇게), 며칠 뒤에 무엇을 인정했는지, 그래서 지금 무엇이 달라졌는지. 바뀐 행동이 구체적이어야 합니다.",
      en: "Quote the feedback nearly verbatim; softening it drains the story. Say honestly how you first reacted, even if defensively, what you came to accept days later, and what is concretely different now.",
    },
    trap: {
      ko: "사실상 칭찬인 피드백을 고르는 것. 그리고 '받아들이고 고쳤다'로만 끝내는 것.",
      en: "Choosing feedback that is secretly a compliment, or ending at I took it on board and fixed it.",
    },
  },
  {
    id: "p2-07",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 3,
    q: {
      ko: "윤리적으로 불편한 요청을 받았다면 어떻게 하겠습니까?",
      en: "What would you do if you were asked to do something you thought was wrong?",
    },
    asks: {
      ko: "판단 기준과 절차가 있는지. 특히 데이터와 모델을 다루는 직무에서는 실제로 일어나는 상황입니다.",
      en: "Whether you have criteria and a procedure. In data and model roles this actually happens.",
    },
    frame: {
      ko: "먼저 사실 확인(내가 맥락을 놓쳤을 가능성) → 우려를 구체적으로, 가능하면 문서로 전달 → 대안 제시 → 그래도 진행되면 어디까지 참여할지 선을 긋습니다. 추상적인 원칙보다 '내가 실제로 한 일' 또는 '내가 어디서 멈출지'를 말하는 편이 설득력 있습니다.",
      en: "Check the facts first, in case you are missing context; raise the concern specifically and in writing if you can; offer an alternative; and if it proceeds, draw the line on how far you will take part. Saying what you actually did, or where you would stop, beats stating a principle.",
    },
  },
  {
    id: "p2-08",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "맡은 일의 범위를 넘어서 도운 적이 있나요?",
      en: "Tell me about a time you helped outside your own scope.",
    },
    asks: {
      ko: "팀 단위로 생각하는지. 다만 자기 일을 미뤄 두고 남을 도운 이야기는 역효과가 납니다.",
      en: "Whether you think in terms of the team. A story where you dropped your own work to help backfires, though.",
    },
    frame: {
      ko: "왜 그게 팀 전체의 병목이었는지 설명한다 → 내가 한 일 → 내 일에는 영향이 없었거나, 있었다면 어떻게 조정했는지. 마지막 항목을 빼면 우선순위 감각이 없는 사람으로 읽힙니다.",
      en: "Explain why it was the team's bottleneck, what you did, and either that your own work was unaffected or how you adjusted. Leaving out the last part reads as no sense of priority.",
    },
  },
  {
    id: "p2-09",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "비전문가 이해관계자에게 기술적 제약을 설명해야 했던 경험을 말해 주세요.",
      en: "Tell me about explaining a technical constraint to a non-technical stakeholder.",
    },
    asks: {
      ko: "번역 능력. 연구 배경 지원자에게 특히 많이 묻고, 여기서 막히면 '혼자 일하는 사람'으로 분류됩니다.",
      en: "Translation. Candidates with research backgrounds get this often, and stumbling files you as someone who works alone.",
    },
    frame: {
      ko: "상대가 원하던 것 → 왜 안 되는지를 기술 용어 없이 설명한 방식(비유, 숫자, 그림) → 대안 제시 → 결론. '안 됩니다'로 끝내지 않고 '이 범위까지는 됩니다'로 바꿔서 말한 경험이면 가장 좋습니다.",
      en: "What they wanted, how you explained the constraint without jargon (an analogy, a number, a sketch), the alternative you offered, and how it ended. The best version is one where you turned no into here is the part that is possible.",
    },
  },
  {
    id: "p2-10",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "새로 온 사람을 온보딩시켜 본 경험이 있나요?",
      en: "Have you onboarded someone new? How did you do it?",
    },
    asks: {
      ko: "지식을 남기는 사람인지. 시니어 평가에서 조용히 큰 비중을 차지합니다.",
      en: "Whether you leave knowledge behind. It carries quiet weight in senior assessments.",
    },
    frame: {
      ko: "첫 주에 무엇을 하게 했는지 구체적으로. 좋은 답은 보통 '작지만 끝까지 가는 과제 하나'를 준 경우입니다. 그리고 내가 설명하는 대신 문서로 남긴 것, 그 사람이 언제부터 혼자 일하게 됐는지 기간을 숫자로.",
      en: "Be concrete about the first week. The good answers usually gave them one small task that goes end to end. Add what you wrote down instead of explaining, and how many weeks until they worked independently.",
    },
  },
  {
    id: "p2-11",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "collab",
    diff: 3,
    q: {
      ko: "두 팀이 서로 다른 것을 옳다고 주장할 때 중간에서 어떻게 하겠습니까?",
      en: "Two teams each insist their approach is right. What do you do in the middle?",
    },
    asks: {
      ko: "갈등을 기술 문제로 환원할 수 있는지. 실제로는 대부분 목표가 다른 것이지 기술이 다른 게 아닙니다.",
      en: "Whether you can reduce a conflict to a technical question. Usually the goals differ, not the technology.",
    },
    frame: {
      ko: "먼저 양쪽이 최적화하려는 지표가 다른 것은 아닌지 확인한다 → 같은 지표로 환산해서 비교 가능하게 만든다 → 그래도 안 갈리면 되돌릴 수 있는 쪽을 먼저 해 보고 기한을 정한다 → 기록을 남깁니다. 중재자의 일은 이기는 쪽을 고르는 게 아니라 결정 가능한 형태로 만드는 것이라고 말하면 좋습니다.",
      en: "First check whether the two are optimising different metrics; convert them to a common one so they can be compared; if it still will not resolve, run the reversible option first with a deadline; and write it down. Saying that the mediator's job is to make the decision decidable, not to pick a winner, lands well.",
    },
  },
  {
    id: "p2-12",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "원격이나 시차가 있는 팀과 일해 본 경험이 있나요? 무엇이 어려웠나요?",
      en: "Have you worked across time zones? What was hard about it?",
    },
    asks: {
      ko: "비동기로 일할 줄 아는지. 한국에서 미국 팀에 합류하거나 그 반대인 경우 거의 반드시 묻습니다.",
      en: "Whether you can work asynchronously. Nearly guaranteed when you are joining a team on the other side of the world.",
    },
    frame: {
      ko: "구체적인 장치를 댑니다. 결정은 문서로 남기고 비동기로 의견을 받는 것, 질문을 던질 때 맥락과 내가 시도한 것을 함께 써서 한 번의 왕복으로 끝내는 것, 겹치는 2시간을 회의가 아니라 막힌 것 푸는 데 쓰는 것. 하루에 왕복이 한 번뿐이라는 제약을 이해한다는 걸 보여 줍니다.",
      en: "Name the mechanisms: decisions written down with asynchronous comment, questions that carry the context and what you already tried so one round trip settles them, and the two overlapping hours spent unblocking rather than meeting. Show that you understand you get one round trip a day.",
    },
  },
  {
    id: "p2-13",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml", "cs"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "데이터 파이프라인에서 품질 문제를 어떻게 잡나요?",
      en: "How do you catch data quality problems in a pipeline?",
    },
    asks: {
      ko: "모델보다 데이터를 먼저 보는 사람인지. 실무 문제의 대부분은 데이터에서 나옵니다.",
      en: "Whether you look at the data before the model. Most production problems start there.",
    },
    frame: {
      ko: "층을 나눕니다. 수집 단계의 스키마 검증과 필수 필드, 적재 단계의 행 수와 중복과 결측 추이, 피처 단계의 분포 경보와 범위 검사, 라벨 단계의 일치도와 지연. 그리고 '조용히 틀리는 것'을 가장 경계한다고 말합니다. 터지는 버그보다 평균만 살짝 바꾸는 버그가 훨씬 비쌉니다.",
      en: "Separate the layers: schema and required fields at ingestion, row counts, duplicates and missingness at load, distribution alarms and range checks at the feature stage, agreement and lag on labels. Then say that what you fear most is failing quietly: a bug that shifts a mean slightly costs far more than one that crashes.",
    },
    probes: [{ ko: "조용히 틀린 걸 발견한 적이 있나요?", en: "Have you ever caught one of those?" }],
  },
  {
    id: "p2-14",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml", "ds", "stats"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "A/B 테스트를 설계해 보세요. 무엇부터 정하나요?",
      en: "Design an A/B test for me. What do you decide first?",
    },
    asks: {
      ko: "실험 설계를 제품 맥락에서 할 수 있는지. 통계 지식보다 '무엇을 먼저 정하는가'의 순서를 봅니다.",
      en: "Whether you can design an experiment in a product context. The order you decide things matters more than the statistics.",
    },
    frame: {
      ko: "순서가 답입니다. ① 결정 규칙을 먼저 정한다(어떤 결과면 출시하고 어떤 결과면 접는지) ② 주 지표 하나와 가드레일 지표 몇 개 ③ 검출하고 싶은 최소 효과 크기 ④ 거기서 역산한 표본과 기간 ⑤ 무작위 배정 단위(사용자인지 세션인지, 간섭이 있는지) ⑥ 중간에 들여다보는 규칙. 마지막 두 개를 말하는 지원자가 드뭅니다.",
      en: "The order is the answer: fix the decision rule first (what result ships, what result kills it), then one primary metric and a few guardrails, then the smallest effect worth detecting, then the sample and duration implied by it, then the randomisation unit (user or session, and whether there is interference), then the rule for peeking. Few candidates mention the last two.",
    },
  },
  {
    id: "p2-15",
    track: ["job"],
    region: ["us"],
    field: ["ml", "cs"],
    cat: "craft",
    diff: 3,
    q: {
      ko: "본인이 만든 시스템이 새벽에 장애를 냈습니다. 그다음 날 무엇을 하나요?",
      en: "Your system took down production at 3am. What do you do the next day?",
    },
    asks: {
      ko: "사후 분석 문화를 아는지. 개인을 탓하는지 시스템을 고치는지.",
      en: "Whether you know how a postmortem works: blaming a person or fixing a system.",
    },
    frame: {
      ko: "타임라인을 사실만으로 복원 → 왜 탐지가 늦었는지(모니터링 공백) → 왜 영향이 컸는지(격리 실패) → 왜 복구가 느렸는지(롤백 경로) 세 축으로 나눕니다. 그리고 각 축마다 구체적 조치와 담당자, 기한. 사람 이름을 원인에 넣지 않는다는 원칙을 말하면 좋습니다.",
      en: "Rebuild the timeline from facts only, then split the analysis three ways: why detection was slow (a monitoring gap), why the blast radius was large (isolation failed), why recovery was slow (the rollback path). Each gets a concrete action, an owner and a date. Saying that no person's name goes in the cause column lands well.",
    },
  },
  {
    id: "p2-16",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "모델을 언제 다시 학습시켜야 한다고 판단하나요?",
      en: "How do you decide when to retrain a model?",
    },
    asks: {
      ko: "운영 감각. 정해진 주기로만 답하면 실제로 운영해 본 적이 없는 것입니다.",
      en: "Operational sense. Answering only with a fixed schedule means you have not run one.",
    },
    frame: {
      ko: "세 가지 신호를 댑니다. 시간 기반(데이터가 쌓이는 속도), 성능 기반(지연 라벨로 계산한 지표가 임계 아래로), 분포 기반(입력 분포 경보). 그리고 재학습의 비용도 말합니다. 검증 시간, 롤백 위험, 재현성 관리. 마지막에 '재학습이 답이 아닌 경우'를 하나 듭니다. 라벨 정의가 바뀐 경우는 재학습으로 안 고쳐집니다.",
      en: "Give three signals: time-based (how fast data accumulates), performance-based (the delayed-label metric crossing a threshold), and distribution-based (an input alarm). Then the cost: validation time, rollback risk, reproducibility. Finish with a case where retraining is not the answer, such as the label definition having changed.",
    },
  },
  {
    id: "p2-17",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs", "ml"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "기술 부채를 어떻게 다루나요? 언제 갚고 언제 두나요?",
      en: "How do you handle technical debt? When do you pay it down and when do you leave it?",
    },
    asks: {
      ko: "완벽주의와 방치 사이에서 판단할 수 있는지. 연구 코드 출신에게 특히 많이 묻습니다.",
      en: "Whether you can judge between perfectionism and neglect. People from a research-code background get this often.",
    },
    frame: {
      ko: "기준을 세웁니다. 이 코드가 앞으로 얼마나 자주 바뀌는가, 틀렸을 때 비용이 얼마인가, 지금 고치는 비용이 얼마인가. 자주 안 바뀌고 틀려도 싼 코드는 그냥 둡니다. 그리고 갚을 때는 기능 작업에 묶어서 조금씩 갚는다는 실무 방식을 말합니다.",
      en: "Set the criteria: how often this code will change, what it costs when it is wrong, what it costs to fix now. Code that rarely changes and is cheap when wrong stays. Then the practical method: pay it down in slices attached to feature work.",
    },
  },
  {
    id: "p2-18",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "어떤 환경에서 가장 일을 잘하나요?",
      en: "What kind of environment do you do your best work in?",
    },
    asks: {
      ko: "자기 조건을 알고 있는지, 그리고 그게 이 팀과 맞는지. 솔직한 답이 양쪽에 이롭습니다.",
      en: "Whether you know your own conditions and whether they match this team. Honesty serves both sides.",
    },
    frame: {
      ko: "구체적인 조건 두세 개를 댑니다. 긴 집중 시간이 확보되는지, 목표가 명확한지, 피드백 주기가 짧은지. 각각에 그렇게 일했을 때의 결과를 한 줄씩 붙입니다. 그리고 '이 팀은 어떤 편인가요'로 되묻습니다.",
      en: "Name two or three concrete conditions: long uninterrupted blocks, clear goals, short feedback cycles. Attach one line of evidence to each. Then ask them which way this team runs.",
    },
  },
  {
    id: "p2-19",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "연구직과 엔지니어링직 중 어느 쪽에 더 가깝다고 생각하나요?",
      en: "Do you see yourself as closer to research or to engineering?",
    },
    asks: {
      ko: "자기 위치를 아는지. 그리고 그 자리의 실제 업무 비중을 조사했는지.",
      en: "Whether you know where you sit, and whether you checked what this role actually spends its time on.",
    },
    frame: {
      ko: "비율로 답합니다. '7대 3으로 연구 쪽이지만, 제 결과가 쓰이려면 나머지 3이 필요하다고 생각해서 그 부분도 직접 해 왔습니다.' 그리고 실제 증거를 하나 댑니다. 마지막에 이 자리의 비중을 되묻습니다. 어느 한쪽을 완전히 못 한다고 말하는 것은 피합니다.",
      en: "Answer with a ratio: seventy-thirty towards research, but my results only get used if I do the other thirty, so I have done it. Attach one piece of evidence, then ask what the split is in this role. Avoid saying you cannot do one side at all.",
    },
  },
  {
    id: "p2-20",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "최근에 스스로 공부한 것이 있나요? 왜 그걸 골랐나요?",
      en: "What have you taught yourself recently, and why that?",
    },
    asks: {
      ko: "학습이 습관인지, 필요할 때만 하는 것인지. 그리고 무엇을 골랐는지로 판단력을 봅니다.",
      en: "Whether learning is a habit or something you do under duress, and what your choice says about your judgment.",
    },
    frame: {
      ko: "무엇을 왜 골랐는지(필요가 먼저였는지 호기심이 먼저였는지 솔직하게) → 어떻게 배웠는지 → 배운 것을 어디에 써 봤는지. 마지막이 없으면 읽기만 한 것으로 들립니다. 작아도 직접 만든 결과물 하나를 대는 게 가장 강합니다.",
      en: "What you picked and why, honestly whether need or curiosity came first; how you learned it; and where you used it. Without the last part it sounds like reading. One small thing you actually built is the strongest version.",
    },
  },
  {
    id: "p2-21",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "지금 모른다고 답해야 하는 질문을 받으면 어떻게 하나요?",
      en: "What do you do when you are asked something you do not know?",
    },
    asks: {
      ko: "모른다고 말할 수 있는지. 면접에서 가장 많이 감점되는 지점은 틀린 답이 아니라 아는 척입니다.",
      en: "Whether you can say you do not know. More points are lost to bluffing than to wrong answers.",
    },
    frame: {
      ko: "'모르겠습니다'로 끝내지 않는 법을 보여 줍니다. 아는 범위까지 긋고 → 그다음부터 모른다고 명시하고 → 어떻게 알아낼지 말하고 → 추측을 해 본다면 추측이라고 표시합니다. 이 네 단계가 실제로 면접에서 가장 좋은 인상을 남기는 패턴입니다.",
      en: "Show how not to stop at I do not know: mark the edge of what you do know, say plainly that past it you do not, say how you would find out, and if you guess, label it as a guess. Those four steps leave the best impression in a real interview.",
    },
  },
  {
    id: "p2-22",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "본인을 뽑아야 하는 이유를 1분 안에 말해 주세요.",
      en: "In one minute, tell me why we should hire you.",
    },
    asks: {
      ko: "자기 강점을 직무 요구와 연결해서 압축할 수 있는지. 국내 면접의 마무리에 자주 나옵니다.",
      en: "Whether you can compress your strengths into what the role needs. Common at the close of Korean interviews.",
    },
    frame: {
      ko: "세 덩어리로 짭니다. 이 자리가 필요로 하는 것 한 문장(조사했다는 증거) + 내가 가진 것 두 개와 각각의 증거 + 합류 후 첫 6개월에 하겠다는 일 한 가지. 마지막 항목이 있으면 자기소개가 아니라 제안이 됩니다.",
      en: "Three blocks: one sentence on what the role needs (evidence that you read it), two things you have with proof for each, and one thing you would do in the first six months. The last block turns a self-introduction into a proposal.",
    },
    trap: {
      ko: "성격 형용사를 나열하는 것. '성실하고 책임감 있고 소통을 잘한다'는 아무 정보가 없습니다.",
      en: "Listing personality adjectives. Diligent, responsible and communicative carries no information.",
    },
  },
  {
    id: "p2-23",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "실패했거나 성과가 나지 않았던 프로젝트를 말해 주세요.",
      en: "Tell me about a project that did not produce results.",
    },
    asks: {
      ko: "실패를 말할 수 있는지. 국내 면접에서는 특히 이 질문에 성공담을 포장해서 가져오는 경우가 많아, 솔직하면 눈에 띕니다.",
      en: "Whether you can discuss failure. In Korean interviews candidates often bring a dressed-up success, so honesty stands out.",
    },
    frame: {
      ko: "진짜 실패를 고르되, 책임 범위 안의 것을 고릅니다. 원인을 외부 요인과 내 몫으로 나누고, 내 몫에 시간을 더 씁니다. 그리고 그 이후 바뀐 구체적 습관 하나. 결과를 미화하지 않는 것이 핵심입니다.",
      en: "Pick a real one, inside your own responsibility. Split the cause into external factors and your share, and spend more time on your share. Then one concrete habit that changed. Not dressing up the outcome is the point.",
    },
  },
  {
    id: "p2-24",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "협업 과정에서 본인의 역할은 주로 어느 쪽이었나요?",
      en: "What role do you usually take on a team?",
    },
    asks: {
      ko: "자기 역할을 관찰해 본 적 있는지. 그리고 팀에서 빈자리를 메우는 사람인지.",
      en: "Whether you have observed your own role, and whether you fill whatever gap the team has.",
    },
    frame: {
      ko: "고정된 역할 하나로 답하지 말고 '팀에 없는 역할을 맡는 편'이라고 말한 뒤 서로 다른 두 사례를 듭니다. 한 번은 정리하고 조율하는 쪽, 한 번은 깊이 파고드는 쪽. 각각 무엇을 보고 그 역할이 비어 있다고 판단했는지 덧붙입니다.",
      en: "Do not name one fixed role. Say you take the role the team is missing, then give two different cases: once organising and coordinating, once going deep. Add how you noticed which role was vacant.",
    },
  },
  {
    id: "p2-25",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "10년 후 본인의 모습은 어떨 것 같나요?",
      en: "Where do you see yourself in ten years?",
    },
    asks: {
      ko: "장기 관점이 있는지. 답 자체보다 그 답이 지금 지원한 자리와 이어지는지를 봅니다.",
      en: "Whether you have a long view, and whether it connects to the role you are applying for.",
    },
    frame: {
      ko: "직함이 아니라 능력으로 말합니다. '10년 뒤에는 ○○ 문제를 혼자 끝까지 끌고 갈 수 있는 사람이고 싶다.' 그리고 그 능력을 쌓는 첫 단계가 이 자리인 이유를 한 줄로 잇습니다. 직함으로 답하면 조직도를 모른다는 인상을 줄 위험이 있습니다.",
      en: "Answer in capabilities, not titles: in ten years I want to be someone who can carry an X problem end to end. Then one line connecting this role as the first step. Answering with a title risks showing you do not know how the organisation works.",
    },
  },
  {
    id: "p2-26",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "다른 회사에도 지원했나요? 어디까지 진행됐나요?",
      en: "Are you interviewing elsewhere? How far along are you?",
    },
    asks: {
      ko: "솔직함과 일정 조율. 거짓말이 가장 쉽게 들키는 질문 중 하나이기도 합니다.",
      en: "Honesty and scheduling. It is also one of the easiest questions to get caught lying on.",
    },
    frame: {
      ko: "사실대로, 짧게. 회사 이름을 다 댈 필요는 없고 '몇 군데 진행 중이고 그중 한 곳은 최종 단계'처럼 단계만 말하면 충분합니다. 그리고 여기를 어떤 기준으로 비교하고 있는지 한 줄 덧붙이면 오히려 진지하게 들립니다.",
      en: "Truthfully and briefly. You do not need to name companies; a few are in progress and one is at the final stage is enough. Adding one line on the criteria you are comparing by makes you sound serious rather than evasive.",
    },
    trap: {
      ko: "'여기만 지원했습니다'. 거의 믿지 않고, 믿더라도 시장에서 평가받지 않는 사람으로 보일 수 있습니다.",
      en: "This is the only place I applied. It is rarely believed, and if believed, suggests nobody else is evaluating you.",
    },
  },
];
