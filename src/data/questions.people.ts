import type { Question } from "../types";

/** 행동 면접 · 협업 · 실무. 취업 면접의 중심이고, 박사 면접에서도 사람 보는 질문으로 나온다. */
export const PEOPLE_QUESTIONS: Question[] = [
  {
    id: "p-beh-01",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "중요한 판단에서 본인이 틀렸고, 방향을 바꿔야 했던 경험을 말해 주세요.",
      en: "Tell me about a time you were wrong about something important and had to change course.",
    },
    asks: {
      ko: "틀렸다는 걸 스스로 인정하고 행동으로 옮긴 적이 있는지. 미국 기업 면접의 핵심 항목이고, 이 질문 하나로 떨어지는 사람이 많습니다.",
      en: "Whether you have admitted being wrong and acted on it. It is a core item in US interviews and a common place to fail.",
    },
    frame: {
      ko: "STAR로 갑니다. 상황 20초, 내가 한 판단과 그 근거 20초, 틀렸음을 알게 된 계기(지표든 사람이든) 20초, 그다음 한 행동 40초, 결과와 그 뒤로 바꾼 습관 20초. '그래서 지금은 ○○을 먼저 확인한다'로 끝내면 완성됩니다.",
      en: "Use STAR. Twenty seconds of situation, twenty on the call you made and why, twenty on what told you it was wrong, forty on what you did next, twenty on the outcome and the habit you changed. Close with what you now check first.",
    },
    trap: {
      ko: "틀린 정도가 너무 작은 사례(변수명 선택 같은)를 고르는 것. 반대로 남이 틀렸고 내가 수습한 이야기로 바꿔치기하는 것. 질문은 '본인이 틀린' 경험입니다.",
      en: "Picking something too small to count, or quietly switching to a story where someone else was wrong and you cleaned it up. The question is about you being wrong.",
    },
    probes: [
      { ko: "더 일찍 알 수 있었을까요? 무엇을 보고 있었어야 했나요?", en: "Could you have known sooner? What should you have been watching?" },
    ],
  },
  {
    id: "p-beh-02",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "마감을 지키지 못했던 경험을 말해 주세요.",
      en: "Tell me about a deadline you missed.",
    },
    asks: {
      ko: "일정 감각과 커뮤니케이션 습관. 늦어진 사실보다 '언제 누구에게 알렸는가'를 봅니다.",
      en: "Scheduling sense and communication habits. They care less that it slipped than when and whom you told.",
    },
    frame: {
      ko: "왜 늦어졌는지보다 '늦어질 것을 안 시점'과 '그때 한 행동'에 시간을 씁니다. 범위를 줄였는지, 도움을 요청했는지, 이해관계자에게 새 날짜를 줬는지. 결과에 숫자를 넣고, 그 뒤로 추정치를 어떻게 잡게 됐는지로 끝냅니다.",
      en: "Spend the time not on why it slipped but on when you knew it would and what you did then: cut scope, asked for help, gave stakeholders a new date. Put a number in the outcome and end with how you estimate now.",
    },
    trap: {
      ko: "'한 번도 늦은 적 없습니다'. 믿지 않거나, 작은 일만 해 본 사람으로 봅니다. 그리고 전부 남 탓인 사례.",
      en: "I have never missed one. They either disbelieve it or conclude you have only done small things. Also: a story where it was entirely someone else's fault.",
    },
  },
  {
    id: "p-beh-03",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "데이터가 충분하지 않은 상태에서 결정을 내려야 했던 경험을 말해 주세요.",
      en: "Tell me about a time you had to make a decision without enough data.",
    },
    asks: {
      ko: "불확실성 아래에서의 판단력. 그리고 결정을 미루지 않는 사람인지.",
      en: "Judgment under uncertainty, and whether you are someone who decides rather than defers.",
    },
    frame: {
      ko: "무엇을 알았고 무엇을 몰랐는지 명확히 나눕니다. 그다음 '되돌릴 수 있는 결정인지'를 기준으로 삼았다고 말하면 강합니다. 되돌릴 수 있으면 빠르게 가고, 아니면 가장 싼 실험을 먼저 했다는 구조. 결과가 나빴어도 과정이 타당했으면 좋은 답입니다.",
      en: "Separate clearly what you knew from what you did not. Saying you sorted it by whether the decision was reversible is strong: if reversible, move fast; if not, run the cheapest experiment first. A bad outcome with sound process still answers this well.",
    },
    trap: {
      ko: "'직감으로 했다'로 끝내는 것. 그리고 결국 데이터를 더 모아서 해결했다는 이야기(질문의 전제를 피한 답).",
      en: "Ending at I went with my gut, or a story where you just gathered more data, which dodges the premise.",
    },
  },
  {
    id: "p-beh-04",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "본인이 만든 것 중 실패했거나 결국 폐기된 것을 말해 주세요.",
      en: "Tell me about something you built that failed or got deprecated.",
    },
    asks: {
      ko: "실패를 분석할 수 있는지. 그리고 자기 결과물에 감정적으로 매달리지 않는지.",
      en: "Whether you can analyse a failure, and whether you cling to your own output.",
    },
    frame: {
      ko: "무엇을 만들었고 왜 그게 좋은 아이디어로 보였는지 → 실제로 무엇이 안 맞았는지(기술 문제인지 수요 문제인지 분명히) → 폐기 결정을 누가 어떻게 내렸는지 → 거기서 건진 것. 마지막에 '지금이라면 이걸 3주 만에 검증했을 것'처럼 구체적인 교훈을 댑니다.",
      en: "What you built and why it looked right, what actually did not fit (be clear whether it was a technical or a demand problem), who decided to kill it and how, and what you salvaged. End with a concrete lesson, such as how you would now validate it in three weeks.",
    },
    trap: {
      ko: "실패 원인을 '회사 사정'으로만 돌리는 것. 그리고 그 프로젝트를 아직도 억울해하는 어조.",
      en: "Attributing it only to company circumstances, or still sounding aggrieved about it.",
    },
  },
  {
    id: "p-beh-05",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "새로운 분야를 빠르게 배워서 일을 진전시켜야 했던 경험을 말해 주세요.",
      en: "Tell me about a time you had to learn a new area fast to make progress.",
    },
    asks: {
      ko: "학습 방법이 있는지. 박사과정이든 실무든 모르는 것을 만나는 게 기본이라, 여기에 절차가 있는 사람은 위험이 낮습니다.",
      en: "Whether you have a method. Both research and engineering run on meeting things you do not know, so a procedure here lowers your risk score.",
    },
    frame: {
      ko: "무엇을 왜 배워야 했는지 → 어떤 순서로 접근했는지(서베이 논문 한 편, 코드 돌려 보기, 그 분야 사람 한 명에게 30분 묻기) → 얼마 만에 쓸 수 있게 됐는지 → 그 결과 무엇이 가능해졌는지. 기간을 숫자로 말하는 것이 중요합니다.",
      en: "What you had to learn and why, in what order you attacked it (one survey, running someone's code, thirty minutes with a person in that area), how long until you could use it, and what that unlocked. Put a number on the time.",
    },
    probes: [
      { ko: "지금 그 분야에서 본인이 아직 모르는 것은 무엇인가요?", en: "What do you still not know in that area?" },
    ],
  },
  {
    id: "p-beh-06",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "가장 힘들었던 경험과 그것을 극복한 과정을 말해 주세요.",
      en: "Tell me about the hardest thing you have been through and how you got past it.",
    },
    asks: {
      ko: "압박 상황에서의 지속력. 국내 면접의 정형 질문이라 거의 반드시 준비해야 합니다.",
      en: "Resilience under pressure. A stock Korean interview question you should simply have ready.",
    },
    frame: {
      ko: "업무나 학업 범위에서 고릅니다. 상황을 짧게 말하고, 그 안에서 내가 통제할 수 있었던 것과 없었던 것을 나눕니다. 통제 가능한 것에 무엇을 했는지가 답의 본체입니다. 결과는 성공이 아니어도 되지만, 그 경험 이후 바뀐 습관 하나는 반드시 있어야 합니다.",
      en: "Pick something from work or study. Set the situation briefly, then split what you could control from what you could not. What you did about the controllable part is the body of the answer. The outcome need not be a success, but there must be one habit that changed.",
    },
    trap: {
      ko: "지나치게 사적인 이야기(가족의 병환 등)를 길게 하는 것. 듣는 사람이 평가하기 어려워집니다. 그리고 '힘들었지만 열심히 해서 극복했다'로 끝나는 것.",
      en: "A long, very personal story, which leaves the interviewer nothing to assess. Or ending at it was hard but I worked through it.",
    },
  },
  {
    id: "p-beh-07",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "본인의 장점과 단점을 각각 하나씩 말해 주세요.",
      en: "Give me one strength and one weakness of yours.",
    },
    asks: {
      ko: "자기 인식과 증거 제시 능력. 국내 면접에서 가장 자주 나오지만 가장 성의 없게 답해지는 질문입니다.",
      en: "Self-awareness and the ability to back a claim. The most common Korean interview question and the one most often answered carelessly.",
    },
    frame: {
      ko: "장점은 직무와 연결된 것 하나 + 그것이 드러난 사건 하나. '꼼꼼하다' 같은 형용사가 아니라 '한 일'로 증명합니다. 단점은 실제로 손해를 본 적 있는 것 하나 + 지금 쓰는 장치. 장점과 단점이 같은 성향의 양면이면 답이 훨씬 단단해집니다.",
      en: "For the strength, one tied to the role plus one episode where it showed, proven by what you did rather than by an adjective. For the weakness, one that has actually cost you plus the mechanism you now use. If the two are two sides of the same trait, the answer gets much sturdier.",
    },
    trap: {
      ko: "장점에 형용사만 나열하는 것. 단점에 사실상 자랑을 넣는 것.",
      en: "Listing adjectives for the strength, and smuggling a boast into the weakness.",
    },
  },
  {
    id: "p-col-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "collab",
    diff: 1,
    q: {
      ko: "지도교수나 팀 리드와 방향에 대해 의견이 달랐던 경험을 말해 주세요.",
      en: "Tell me about a disagreement with your advisor or tech lead about the direction of a project.",
    },
    asks: {
      ko: "권위와 어떻게 일하는지. 무조건 따르는 사람도, 매번 받아치는 사람도 아닌 중간을 보고 싶어 합니다.",
      en: "How you work with authority. They are looking for the middle between always deferring and always pushing back.",
    },
    frame: {
      ko: "쟁점을 기술적으로 정확히 말합니다(감정이 아니라 선택지의 차이로). 그다음 내가 한 일: 근거를 모았는지, 작은 실험으로 가렸는지, 기한을 정해 놓고 상대 방식을 먼저 해 봤는지. 결론이 내 쪽이 아니었던 사례가 오히려 좋습니다. 받아들이고 끝까지 잘 해냈다는 걸 보여 줄 수 있으면.",
      en: "State the disagreement technically, as a difference between options rather than a clash. Then what you did: gathered evidence, settled it with a small experiment, or tried their way first with a deadline. A story where the decision went against you is often better, if you can show you then did it well anyway.",
    },
    trap: {
      ko: "'결국 제 말이 맞았습니다'로 끝나는 이야기만 준비하는 것. 그리고 상대를 깎아내리는 묘사.",
      en: "Preparing only stories that end with and I was right. Or describing the other person unkindly.",
    },
    probes: [
      { ko: "그분 입장에서는 왜 그렇게 생각했을까요?", en: "Why do you think they saw it the way they did?" },
    ],
  },
  {
    id: "p-col-02",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "어떤 방식의 지도를 선호하나요? 매주 미팅인가요, 한 달쯤 혼자 두는 쪽인가요?",
      en: "How do you like to be advised, weekly meetings or being left alone for a month?",
    },
    asks: {
      ko: "교수 본인의 스타일과 맞는지. 이건 평가라기보다 궁합 확인이라, 솔직하게 답하는 것이 양쪽에 이롭습니다.",
      en: "Whether you match their style. This is a compatibility check more than a test, so honesty serves both sides.",
    },
    frame: {
      ko: "선호를 말하되 근거를 경험에서 가져옵니다. '막혔을 때 빨리 말하는 편이 저한테 효과적이었습니다. 대신 미팅 전에 무엇을 시도했고 무엇이 안 됐는지 정리해서 갑니다' 처럼 내가 미팅에 무엇을 가져오는지까지 말하면 좋습니다. 그리고 상대 스타일을 되묻습니다.",
      en: "State a preference but ground it in experience: saying early when I am stuck has worked better for me, and I come to meetings with what I tried and what failed written down. Saying what you bring to the meeting is the good part. Then ask about their style.",
    },
    trap: {
      ko: "'어떤 방식이든 맞출 수 있습니다'. 성의 있게 들리지만 정보가 없고, 실제로는 1년 뒤에 문제가 됩니다.",
      en: "I can adapt to anything. It sounds agreeable, carries no information, and becomes a problem a year later.",
    },
  },
  {
    id: "p-col-03",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "결과물의 수준이 기준에 못 미치는 동료에게 어떻게 피드백을 주나요?",
      en: "How do you give feedback to someone whose work is not good enough?",
    },
    asks: {
      ko: "시니어로 일할 수 있는지. 기술 면접을 통과한 사람도 여기서 자주 막힙니다.",
      en: "Whether you can operate as a senior. People who sail through the technical rounds often stall here.",
    },
    frame: {
      ko: "원칙 한 줄(사람이 아니라 결과물에 대해, 공개 아닌 자리에서, 기준을 먼저 합의) + 실제 사례 하나. 사례에서는 내가 쓴 문장을 그대로 재현해 보는 게 가장 설득력 있습니다. 그리고 그 뒤에 상대가 실제로 어떻게 달라졌는지.",
      en: "One line of principle (about the work not the person, not in public, agree the bar first) plus one real episode. Quoting the sentence you actually used is the most convincing part, then what changed afterwards.",
    },
    trap: {
      ko: "'칭찬 샌드위치'만 말하는 것. 기법보다 '기준을 어떻게 세웠는가'가 핵심입니다.",
      en: "Only describing a praise sandwich. The technique matters less than how you set the bar.",
    },
  },
  {
    id: "p-col-04",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "상사의 지시가 틀렸다고 생각되면 어떻게 하겠습니까?",
      en: "What would you do if you thought your manager's instruction was wrong?",
    },
    asks: {
      ko: "조직 안에서 이견을 다루는 방식. 국내 면접에서는 '따르겠다'와 '말하겠다' 사이의 균형을 봅니다.",
      en: "How you handle dissent inside a hierarchy. Korean interviews look for the balance between complying and speaking up.",
    },
    frame: {
      ko: "순서를 말합니다. 먼저 내가 맥락을 놓친 것은 아닌지 확인 → 근거를 정리해서 1:1로 말함 → 그래도 결정이 유지되면 그 결정을 제대로 실행하고, 리스크는 기록으로 남김. 마지막 항목을 말하는 지원자가 드물고, 실무에서 가장 중요합니다.",
      en: "Give the order: first check whether I am missing context, then raise it one to one with the reasoning written down, and if the decision stands, execute it properly and record the risk. Few candidates mention that last step, and it matters most in practice.",
    },
    trap: {
      ko: "'일단 따르겠습니다'로만 답하는 것과 '잘못된 건 바로잡아야 합니다'로만 답하는 것. 둘 다 절반만 답한 것입니다.",
      en: "Only I would follow it, or only wrong things must be corrected. Each is half an answer.",
    },
  },
  {
    id: "p-col-05",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "collab",
    diff: 1,
    q: {
      ko: "팀 프로젝트에서 제 몫을 하지 않는 팀원이 있었을 때 어떻게 했나요?",
      en: "What did you do when a teammate was not pulling their weight?",
    },
    asks: {
      ko: "갈등을 피하지 않으면서도 관계를 깨지 않는지. 그리고 '내가 다 했다'로 해결하는 사람인지.",
      en: "Whether you face conflict without breaking the relationship, and whether your solution is just doing it all yourself.",
    },
    frame: {
      ko: "먼저 사실 확인(바빴는지, 막혔는지, 역할이 불명확했는지)을 했다는 점을 넣습니다. 그다음 조치: 역할을 쪼개 다시 배분했는지, 중간 점검 지점을 만들었는지. 결과와 함께 '그 사람과 관계가 어떻게 됐는지'까지 말하면 좋습니다.",
      en: "Include that you checked the facts first: overloaded, stuck, or an unclear role. Then the action: splitting and reassigning the work, adding checkpoints. Say what happened to the relationship afterwards, not just the outcome.",
    },
    trap: {
      ko: "'제가 밤새워서 다 했습니다'. 단기 해결이지만 팀으로 일할 줄 모른다는 신호입니다.",
      en: "I stayed up and did it all. It solves the week and signals you cannot run a team.",
    },
  },
  {
    id: "p-craft-01",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml", "cs"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "노트북에서 돌아가던 모델을 실제 트래픽을 받는 서비스로 만드는 과정을 설명해 주세요.",
      en: "Walk me through how you would take a model from a notebook to something that serves traffic.",
    },
    asks: {
      ko: "연구와 제품 사이의 거리를 아는지. 이 거리를 모르는 연구자를 뽑으면 1년이 날아가기 때문에 비중이 큽니다.",
      en: "Whether you know the distance between research and product. Hiring a researcher who does not costs a year, so it carries weight.",
    },
    frame: {
      ko: "단계로 말합니다. 입출력 계약 고정 → 전처리를 학습과 서빙에서 같은 코드로 → 재현 가능한 학습 파이프라인 → 오프라인 평가와 온라인 지표의 대응 관계 정의 → 섀도 배포나 소규모 A/B → 모니터링(지연시간, 입력 분포, 실패율) → 롤백 경로. 그리고 '가장 자주 깨지는 지점은 학습-서빙 전처리 불일치'라고 짚어 주면 경험자로 읽힙니다.",
      en: "Give stages: fix the input and output contract, share one preprocessing implementation between training and serving, make the training pipeline reproducible, define how offline metrics map to online ones, shadow deploy or run a small A/B, monitor latency, input distribution and failure rate, and keep a rollback path. Naming training-serving skew as the thing that breaks most often reads as experience.",
    },
    trap: {
      ko: "모델 정확도 이야기만 하는 것. 지연시간, 비용, 실패 시 동작, 재학습 주기를 아무도 묻지 않아도 먼저 말해야 합니다.",
      en: "Talking only about accuracy. Latency, cost, what happens on failure, and the retraining cadence should come from you unprompted.",
    },
    probes: [
      { ko: "학습과 서빙의 전처리가 어긋난 걸 어떻게 발견하나요?", en: "How would you detect training-serving skew?" },
    ],
  },
  {
    id: "p-craft-02",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "오프라인 지표는 좋아졌는데 온라인 지표가 전혀 움직이지 않습니다. 무엇부터 확인하나요?",
      en: "Your offline metric improved but the online metric did not move. What do you check?",
    },
    asks: {
      ko: "실무에서 가장 흔한 상황을 겪어 봤는지. 체계적으로 좁혀 가는지, 아니면 모델부터 또 손대는지.",
      en: "Whether you have lived through the most common situation in applied ML, and whether you narrow it down systematically or just touch the model again.",
    },
    frame: {
      ko: "순서를 말합니다. ① 실험이 제대로 켜졌는지(할당 비율, 로깅, 캐시) ② 오프라인 평가 데이터가 온라인 트래픽과 같은 분포인지 ③ 지표가 측정하는 것이 다른 것은 아닌지(오프라인은 랭킹 정확도, 온라인은 클릭) ④ 효과 크기 대비 표본이 충분한지(검정력) ⑤ 개선분이 사용자가 보지 않는 구간에 몰려 있지는 않은지. 모델 변경은 마지막입니다.",
      en: "Order it: whether the experiment is actually on (allocation, logging, caching), whether the offline set matches online traffic, whether the two metrics measure different things, whether the sample supports the effect size at all, and whether the gain sits in a region users never see. Changing the model comes last.",
    },
    trap: {
      ko: "곧바로 '모델을 더 키운다'로 가는 것. 그리고 실험 설정을 의심하지 않는 것. 현장에서는 절반 이상이 설정 문제입니다.",
      en: "Jumping to a bigger model, or never suspecting the experiment setup. In practice more than half of these are setup problems.",
    },
  },
  {
    id: "p-craft-03",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "세 명의 이해관계자가 서로 다른 것을 요구할 때 무엇부터 하나요?",
      en: "How do you decide what to work on when three stakeholders want different things?",
    },
    asks: {
      ko: "우선순위를 스스로 세울 수 있는지. 시니어로 갈수록 기술보다 이 능력을 봅니다.",
      en: "Whether you can set priorities yourself. The more senior the role, the more this outweighs technical skill.",
    },
    frame: {
      ko: "세 요구를 같은 기준으로 환산한다고 말합니다. 영향 범위, 되돌릴 수 있는지, 마감의 성격(외부 약속인지 내부 희망인지), 드는 시간. 그다음 셋 중 하나를 고르고 나머지 둘에게는 '언제 다시 보겠다'는 날짜를 줍니다. 핵심은 거절이 아니라 날짜를 주는 것입니다.",
      en: "Say that you convert the three into one scale: blast radius, reversibility, the nature of the deadline (an external promise or an internal wish), and cost. Then pick one and give the other two a date when you will revisit. The point is not saying no, it is giving a date.",
    },
    trap: {
      ko: "'매니저에게 물어본다'로 끝내는 것. 물어보는 건 좋지만, 그 전에 내 추천안을 만들어 가야 합니다.",
      en: "Ending at I would ask my manager. Asking is fine, but you bring a recommendation with you.",
    },
  },
  {
    id: "p-craft-04",
    track: ["job"],
    region: ["us", "kr"],
    field: ["ml", "cs"],
    cat: "craft",
    diff: 3,
    q: {
      ko: "정답을 명확히 정의할 수 없는 코드, 예를 들어 학습 파이프라인은 어떻게 테스트하나요?",
      en: "How do you test code you cannot fully specify, like a training pipeline?",
    },
    asks: {
      ko: "연구 코드의 품질을 생각해 본 적이 있는지. 대부분의 지원자가 준비하지 않는 영역이라 변별력이 큽니다.",
      en: "Whether you have thought about the quality of research code. Most candidates do not prepare this, so it separates people.",
    },
    frame: {
      ko: "층을 나눕니다. ① 결정론적 단위 테스트(전처리 함수, 데이터 분할이 겹치지 않음, 라벨 정렬) ② 성질 기반 테스트(배치 크기를 바꿔도 손실이 같아야 함, 셔플 불변성) ③ 작은 데이터로 과적합이 되는지 확인(파이프라인 연결 점검) ④ 골든 테스트(고정 시드에서 지표가 허용 범위 안) ⑤ 데이터 검증(스키마, 결측, 분포 경보). 'NaN이 나오면 바로 멈추게 한다' 같은 구체적 장치를 하나 붙입니다.",
      en: "Separate the layers: deterministic unit tests (preprocessing functions, no overlap between splits, label alignment), property tests (loss invariant to batch size, shuffle invariance), an overfit-on-ten-examples check that the wiring works, golden tests pinning the metric within tolerance at a fixed seed, and data validation on schema, missingness and distribution. Add one concrete guard, such as failing the run the moment a NaN appears.",
    },
    probes: [
      { ko: "작은 데이터 과적합 테스트가 실패하면 무엇을 의심하나요?", en: "If the overfit-on-ten check fails, what do you suspect?" },
    ],
  },
  {
    id: "p-craft-05",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "craft",
    diff: 1,
    q: {
      ko: "본인이 쓴 코드 중 가장 자랑스러운 것은 무엇이고 왜 그런가요?",
      en: "What is the piece of code you are proudest of, and why?",
    },
    asks: {
      ko: "품질에 대한 본인만의 기준이 있는지. 자랑의 근거가 무엇인지로 수준이 드러납니다.",
      en: "Whether you have your own standard for quality. What you are proud of reveals the level.",
    },
    frame: {
      ko: "규모나 기술 스택이 아니라 '어떤 문제를 어떻게 단순하게 만들었는지'를 고릅니다. 예: 500줄짜리 전처리를 상태 없는 함수 네 개로 정리해서 테스트가 가능해졌고, 그 뒤로 같은 버그가 다시 안 났습니다. 다른 사람이 그 코드를 쓸 수 있게 됐다는 증거가 있으면 가장 강합니다.",
      en: "Pick something about making a problem simple, not about scale or stack. Reducing a five-hundred-line preprocessing step to four stateless functions so it became testable, after which that class of bug stopped. Evidence that someone else could then use it is the strongest part.",
    },
    trap: {
      ko: "'성능을 10배 올렸다'만 말하는 것. 어떻게 올렸는지 메커니즘이 없으면 숫자는 안 믿깁니다.",
      en: "Only the number, like a tenfold speedup. Without the mechanism the number is not believed.",
    },
  },
  {
    id: "p-beh-08",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "함께 일하기 가장 어려웠던 사람에 대해 말해 주세요.",
      en: "Tell me about the most difficult person you have worked with.",
    },
    asks: {
      ko: "타인을 어떻게 서술하는지. 사실 이 질문의 평가 대상은 상대가 아니라 말하는 사람의 태도입니다.",
      en: "How you describe other people. The subject being assessed is not them, it is you.",
    },
    frame: {
      ko: "상대의 행동을 구체적으로, 인격 평가 없이 서술합니다('리뷰를 2주씩 묵혔다'는 되고 '게으른 사람이었다'는 안 됩니다). 그다음 내가 시도한 것, 그리고 상대 입장에서 그럴 만한 이유가 있었을 가능성까지 언급합니다. 마지막에 그 일에서 내가 바꾼 습관 하나.",
      en: "Describe their behaviour concretely and without a verdict on their character: they sat on reviews for two weeks, not they were lazy. Then what you tried, and an acknowledgement that there may have been a reason from their side. Close with one habit of yours that changed.",
    },
    trap: {
      ko: "험담으로 들리는 것. 면접관은 '이 사람이 나중에 우리 팀을 이렇게 말하겠구나'로 듣습니다.",
      en: "Sounding like a complaint. They hear it as how you will describe this team later.",
    },
  },
];
