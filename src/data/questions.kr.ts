import type { Question } from "../types";

/** 국내 트랙 보강. 국내 대학원 면접과 국내 기업 면접은 질문 문화가 꽤 달라서 따로 모았다. */
export const KR_QUESTIONS: Question[] = [
  // ── 국내 대학원 · 연구실 면접 ──
  {
    id: "k-01",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "story",
    diff: 1,
    q: {
      ko: "1분 자기소개 해 주세요.",
      en: "Introduce yourself in one minute.",
    },
    asks: {
      ko: "준비 수준과 전달력. 거의 모든 국내 면접이 이걸로 시작하고, 여기서 만든 인상이 나머지 질문의 어조를 정합니다.",
      en: "Preparation and delivery. Almost every Korean interview opens with it, and the impression sets the tone for everything after.",
    },
    frame: {
      ko: "경력 나열이 아니라 한 줄기로 짭니다. 지금 관심 있는 문제 한 문장 → 그 관심이 생긴 경험 한 가지 → 그 경험에서 만든 결과물 한 가지 → 그래서 이 연구실에서 하고 싶은 것 한 문장. 네 문장이면 충분하고, 40초 안에 끝내는 게 좋습니다.",
      en: "Make it one thread, not a list. One sentence on the problem you care about, the experience that created it, one concrete thing you made, and one sentence on what you want to do here. Four sentences, finished inside forty seconds.",
    },
    trap: {
      ko: "출생지부터 시작하는 연대기. 그리고 이력서에 이미 있는 내용을 그대로 읽는 것.",
      en: "A chronology starting from where you were born, or reading out what is already on the CV.",
    },
  },
  {
    id: "k-02",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "학부 전공 과목 중 가장 자신 있는 과목과, 그 과목의 핵심 개념 하나를 설명해 보세요.",
      en: "Which undergraduate course are you most confident in? Explain one core concept from it.",
    },
    asks: {
      ko: "기초가 실제로 서 있는지. 국내 대학원 면접은 전공 기초를 직접 확인하는 경우가 많습니다.",
      en: "Whether the fundamentals are actually there. Korean graduate interviews often test them directly.",
    },
    frame: {
      ko: "자신 있다고 말한 과목에서 반드시 꼬리질문이 들어온다는 전제로 고릅니다. 개념 하나를 고르고 정의 → 왜 필요한지 → 간단한 예 → 흔한 오해 순으로 말합니다. 칠판이나 종이를 쓸 수 있으면 씁니다.",
      en: "Choose on the assumption that the follow-up will come from whatever you name. Take one concept and go: definition, why it is needed, a simple example, the common misunderstanding. Use the board or paper if it is there.",
    },
    probes: [
      { ko: "그 개념이 성립하지 않는 조건은 무엇인가요?", en: "Under what conditions does that not hold?" },
      { ko: "그럼 그걸 유도해 보시겠어요?", en: "Could you derive it for me?" },
    ],
  },
  {
    id: "k-03",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "학점이 높지 않은데, 연구를 할 수 있다고 보는 근거가 무엇인가요?",
      en: "Your grades are not high. What makes you think you can do research?",
    },
    asks: {
      ko: "약점을 정면으로 다루는 능력. 국내 면접에서는 이 질문이 꽤 직설적으로 들어옵니다.",
      en: "Whether you can face a weakness head on. In Korean interviews this comes blunt.",
    },
    frame: {
      ko: "변명 한 문장, 증거 세 문장. 학점이 측정하지 못하는 능력을 증거로 댑니다. 끝까지 간 프로젝트, 직접 쓴 코드, 혼자 읽어 낸 논문, 인턴에서 맡았던 일. 그리고 '학점으로 보기 어렵다면 어떤 걸 보여 드리면 될지' 되물어도 좋습니다.",
      en: "One sentence of explanation, three of evidence. Point at what grades do not measure: a project you finished, code you wrote, a paper you worked through alone, what you owned in an internship. You can also ask what else they would like to see.",
    },
  },
  {
    id: "k-04",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "연구실 생활은 공동 생활인데, 선배와 잘 지낼 자신이 있나요?",
      en: "A lab is a shared space. Do you think you will get on with the senior students?",
    },
    asks: {
      ko: "실제로는 '이 사람이 연구실 분위기를 깨지 않을까'를 보는 질문입니다. 추상적인 다짐보다 구체적인 행동 방식이 필요합니다.",
      en: "Really a question about whether you will disturb the lab. Concrete behaviour beats an abstract promise.",
    },
    frame: {
      ko: "다짐 대신 방식을 말합니다. 모르면 먼저 묻고, 받은 도움은 기록해서 다음 사람에게 넘기고, 공용 자원은 내가 쓴 뒤 상태를 남긴다 같은 것. 과거에 그렇게 했던 사례가 있으면 한 줄 붙입니다.",
      en: "Describe a method, not a resolution: ask early when you do not know, write down the help you received so the next person gets it, leave shared resources in a stated condition. Add one case where you actually did that.",
    },
  },
  {
    id: "k-05",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "영어 논문 작성과 영어 발표에 자신이 있나요? 최근에 영어로 발표한 경험은요?",
      en: "Are you comfortable writing and presenting in English? When did you last present in English?",
    },
    asks: {
      ko: "실제 능력과 자기 평가의 정확도. 국내 연구실에서도 논문은 영어로 쓰기 때문에 실무적인 질문입니다.",
      en: "Actual ability and the accuracy of your self-assessment. Papers are written in English even in Korean labs, so it is practical.",
    },
    frame: {
      ko: "과장하지 않고 현재 수준을 영역별로 나눠 말합니다. 읽기는 문제없고, 쓰기는 초안은 쓰되 다듬는 데 시간이 걸리고, 발표는 준비하면 되지만 질의응답이 약하다는 식. 그리고 지금 무엇으로 보완하고 있는지 한 줄.",
      en: "Split it by skill without inflating: reading is fine, writing takes time to polish after a first draft, presenting is fine when prepared but the question period is weaker. Then one line on what you are doing about it.",
    },
    trap: {
      ko: "'자신 있습니다'라고만 답하는 것. 바로 영어로 질문이 들어올 수 있습니다.",
      en: "Answering only that you are confident. The next question may arrive in English.",
    },
  },
  {
    id: "k-06",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "석사 2년 동안 구체적으로 무엇을 이루고 싶나요?",
      en: "What exactly do you want to achieve in the two years of a master's?",
    },
    asks: {
      ko: "기간 감각. 2년이 얼마나 짧은지 아는 사람과 모르는 사람이 여기서 갈립니다.",
      en: "A sense of time. It separates people who know how short two years is from those who do not.",
    },
    frame: {
      ko: "기간을 쪼갭니다. 1학기 기초와 도구 익히기, 2학기 선배 과제에 붙어 한 부분 맡기, 3학기 내 주제로 실험, 4학기 논문. 그리고 졸업 시점에 남기고 싶은 것 하나를 구체적으로(논문 한 편, 공개한 도구, 데이터셋).",
      en: "Break it up: first semester on fundamentals and tooling, second owning a piece of someone else's project, third running your own experiments, fourth writing. Then one concrete thing you want to leave behind: a paper, a released tool, a dataset.",
    },
  },
  {
    id: "k-07",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "저희 연구실 연구 주제 중 가장 하고 싶지 않은 것은 무엇인가요?",
      en: "Which of our topics would you least like to work on?",
    },
    asks: {
      ko: "솔직함과 사전 조사. 전부 다 하고 싶다고 답하면 조사를 안 했거나 생각이 없는 것으로 읽힙니다.",
      en: "Candour and homework. Saying you want to do all of them reads as no research or no opinion.",
    },
    frame: {
      ko: "주제 하나를 고르되 폄하하지 않습니다. '제 역량이 가장 덜 맞는 쪽은 ○○입니다. 다만 필요하면 배우겠고, 지금 당장은 △△ 쪽에서 더 빨리 기여할 수 있습니다' 식으로 역량의 문제로 돌립니다.",
      en: "Pick one without disparaging it: the area my skills fit least is X; I would learn it if needed, but I can contribute faster on Y right now. Frame it as fit of skills, not value of the work.",
    },
  },
  {
    id: "k-08",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "학부 졸업 연구나 인턴에서 본인이 직접 한 부분은 어디까지인가요?",
      en: "In your undergraduate thesis or internship, which parts were actually yours?",
    },
    asks: {
      ko: "기여를 정확히 구분하는 정직함. 국내 면접에서도 이 경계를 흐리면 바로 의심받습니다.",
      en: "Honesty about what you contributed. Blurring the line draws suspicion immediately.",
    },
    frame: {
      ko: "'코드는 제가 썼고, 데이터는 선배가 모았고, 분석 설계는 같이 했습니다'처럼 항목별로 나눕니다. 그리고 내가 한 부분에서 판단이 필요했던 지점을 하나 듭니다. 작업량보다 판단이 기여의 증거입니다.",
      en: "Split it by item: I wrote the code, a senior collected the data, we designed the analysis together. Then name one point in your part where a judgment was required. Judgment is the evidence of contribution, not hours.",
    },
  },
  {
    id: "k-09",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "ask",
    diff: 1,
    q: {
      ko: "마지막으로 궁금한 것이 있나요?",
      en: "Any last questions?",
    },
    asks: {
      ko: "준비 수준. 국내 면접에서도 이 자리에서 아무 질문이 없으면 의지가 약한 것으로 읽힙니다.",
      en: "Preparation. Having nothing to ask here reads as weak interest in Korean interviews too.",
    },
    frame: {
      ko: "연구실 운영에 대한 실무 질문이 가장 좋습니다. 신입이 처음 맡게 되는 일, 논문 지도 방식과 주기, 학회 참가 지원, 선배들의 졸업 후 진로, 지금 연구실에서 가장 급한 과제. 답을 들은 뒤 짧게 반응하는 것까지가 이 질문의 일부입니다.",
      en: "Practical questions about how the lab runs work best: what a new student starts on, how and how often writing is supervised, support for conferences, where recent graduates went, what the lab's most pressing project is. Reacting to the answer is part of it.",
    },
  },
  {
    id: "k-10",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 3,
    q: {
      ko: "연구가 생각만큼 안 풀릴 때, 어떻게 버틸 생각인가요?",
      en: "When the research stops going anywhere, how will you keep going?",
    },
    asks: {
      ko: "지속 가능성. 중도 포기 위험을 재는 질문이고, 추상적인 의지 표명은 점수가 되지 않습니다.",
      en: "Sustainability. It measures dropout risk, and declarations of willpower score nothing.",
    },
    frame: {
      ko: "장치를 말합니다. 주 단위로 작은 목표를 쪼개 성취를 만들고, 막히면 혼자 끌지 않고 기한을 정해 도움을 청하고, 연구 밖에 생활의 축을 하나 유지하는 것. 실제로 힘들었던 시기에 썼던 방법이 있으면 그걸 듭니다.",
      en: "Name mechanisms: weekly goals small enough to complete, a deadline after which you ask for help instead of grinding alone, one part of life kept outside the lab. If you used something during a hard stretch, name that.",
    },
  },
  {
    id: "k-11",
    track: ["phd"],
    region: ["kr"],
    field: ["ml", "cs", "neuro"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "본인이 읽은 논문 중 하나를 골라, 그 방법을 칠판에 설명해 보세요.",
      en: "Pick a paper you have read and explain its method on the board.",
    },
    asks: {
      ko: "읽은 것을 실제로 이해했는지. 칠판 앞에서는 외운 것과 아는 것이 바로 갈립니다.",
      en: "Whether you understood what you read. At the board, memorised and understood come apart immediately.",
    },
    frame: {
      ko: "입력과 출력을 먼저 그립니다. 그다음 중간 단계를 블록으로 나누고, 각 블록이 무엇을 해결하는지 한 마디씩. 수식은 핵심 하나만 쓰고 기호를 전부 정의합니다. 마지막에 '이 방법이 깨지는 조건'을 한 줄 덧붙이면 이해한 사람으로 읽힙니다.",
      en: "Draw the input and output first, then the middle as blocks with one phrase each on what that block solves. Write only the one equation that matters and define every symbol. Finish with a line on where the method breaks.",
    },
  },
  {
    id: "k-12",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "입학 전까지 남은 기간 동안 무엇을 할 계획인가요?",
      en: "What will you do between now and the start of the program?",
    },
    asks: {
      ko: "계획성과 성실함. 그리고 합격 후에 연락이 닿는 사람인지.",
      en: "Planning and diligence, and whether you will still be reachable after an offer.",
    },
    frame: {
      ko: "연구실에 바로 쓸모 있는 것을 고릅니다. 연구실이 쓰는 도구나 언어 익히기, 최근 논문 5편 읽기, 공개 데이터로 작은 재현 해 보기. 하나를 고르고 언제까지 무엇을 끝내겠다고 말합니다. 가능하면 '시작했습니다'라고 말할 수 있으면 가장 좋습니다.",
      en: "Pick something immediately useful to the lab: their tools or language, five recent papers, a small reproduction on public data. Choose one and say what you will finish by when. Best of all is being able to say you already started.",
    },
  },

  // ── 국내 기업 면접 ──
  {
    id: "k-13",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "story",
    diff: 1,
    q: {
      ko: "1분 자기소개 부탁드립니다.",
      en: "Please introduce yourself in a minute.",
    },
    asks: {
      ko: "직무와 자신을 연결할 수 있는지. 국내 면접의 표준 오프닝이고, 준비 여부가 바로 드러납니다.",
      en: "Whether you can connect yourself to the role. The standard Korean opening, and preparation shows at once.",
    },
    frame: {
      ko: "직무 요구 한 문장 → 그걸 해 본 경험 한 가지(숫자 포함) → 그 경험에서 만든 결과 → 이 회사에서 이어서 하고 싶은 것. 이름과 학교로 시작하지 않습니다. 그건 이력서에 있습니다.",
      en: "One sentence on what the role needs, one experience doing it with a number in it, the result, and what you want to continue here. Do not open with your name and school; that is on the CV.",
    },
  },
  {
    id: "k-14",
    track: ["job"],
    region: ["kr"],
    field: ["ml", "cs"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "본인이 한 프로젝트에서 성능을 개선했다고 했는데, 무엇을 기준으로 얼마나 개선했나요?",
      en: "You say you improved performance. Measured how, and by how much?",
    },
    asks: {
      ko: "숫자를 책임질 수 있는지. 이력서의 개선 수치는 거의 반드시 검증 질문이 따라옵니다.",
      en: "Whether you can stand behind a number. A performance claim on a CV nearly always draws a verification question.",
    },
    frame: {
      ko: "기준선이 무엇이었는지부터 말합니다. 측정 환경, 데이터, 반복 횟수, 분산. 그다음 개선 폭과 그게 통계적으로 의미 있는 크기인지. 마지막으로 그 개선이 사용자나 비용 측면에서 무엇을 바꿨는지. 기준선을 못 대면 숫자 전체가 날아갑니다.",
      en: "Start from the baseline: the measurement setup, the data, how many runs, the spread. Then the size of the gain and whether it is beyond noise. Finish with what it changed for users or cost. Without a baseline the whole number evaporates.",
    },
    probes: [
      { ko: "몇 번 돌려서 나온 숫자인가요?", en: "How many runs is that number from?" },
      { ko: "같은 개선을 더 단순한 방법으로는 못 얻었을까요?", en: "Could a simpler change have got the same gain?" },
    ],
  },
  {
    id: "k-15",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "원칙과 융통성 중 어느 쪽을 더 중요하게 생각하나요?",
      en: "Which matters more to you, sticking to the rules or flexibility?",
    },
    asks: {
      ko: "양자택일 질문에 어떻게 대응하는지. 한쪽을 고르라는 압박 안에서 기준을 세울 수 있는지를 봅니다.",
      en: "How you handle a forced choice, and whether you can state a criterion under that pressure.",
    },
    frame: {
      ko: "기준으로 가릅니다. 안전, 품질, 신뢰처럼 되돌릴 수 없는 영역은 원칙, 절차나 형식처럼 되돌릴 수 있는 영역은 융통성. 그리고 각각 실제 사례를 한 줄씩. '둘 다 중요합니다'로 시작하면 회피로 들리니, 기준을 먼저 말하고 그 결과로 둘 다 쓰게 되는 구조로 갑니다.",
      en: "Divide by criterion: rules where it cannot be undone (safety, quality, trust), flexibility where it can (process, format). One real case each. Opening with both are important sounds evasive, so lead with the criterion and let both follow from it.",
    },
  },
  {
    id: "k-16",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "희망하지 않는 부서나 직무에 배치되면 어떻게 하시겠습니까?",
      en: "What if you were placed in a team or role you did not ask for?",
    },
    asks: {
      ko: "조직 현실에 대한 이해. 특히 대기업 면접에서 자주 나오고, 솔직함과 유연함을 동시에 요구합니다.",
      en: "Understanding of how organisations work. Common in large Korean companies, and it asks for candour and flexibility at once.",
    },
    frame: {
      ko: "원하는 쪽을 분명히 하되 이유를 역량으로 설명하고, 다른 배치에서도 쓸 수 있는 내 능력을 짚습니다. 그리고 기간을 둡니다. '우선 맡은 자리에서 1년 안에 성과를 내고, 그다음 이동 기회를 보겠다'는 식. 무조건 따르겠다는 답보다 현실적으로 들립니다.",
      en: "Be clear about your preference but justify it by capability, then name what of yours transfers to the other placement. Put a horizon on it: deliver where I am placed for a year, then look at a move. That reads as more realistic than unconditional agreement.",
    },
  },
  {
    id: "k-17",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 1,
    q: {
      ko: "본인이 가장 자부심을 느끼는 성과는 무엇인가요?",
      en: "What accomplishment are you proudest of?",
    },
    asks: {
      ko: "성과의 기준이 무엇인지. 규모를 자랑하는지, 난이도나 지속성을 보는지.",
      en: "What you count as an accomplishment: scale, or difficulty and durability.",
    },
    frame: {
      ko: "상황의 어려움 → 내가 한 선택 → 결과(숫자) → 그게 지금까지 남아 있는지. 마지막 항목이 있으면 일회성 성과와 구분됩니다. 상을 받은 이야기보다, 아직도 누군가 쓰고 있는 것을 만든 이야기가 강합니다.",
      en: "The difficulty, the choice you made, the result with a number, and whether it still exists. The last part separates a one-off from something durable. Something people still use beats an award.",
    },
  },
  {
    id: "k-18",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 3,
    q: {
      ko: "이 직무에 필요한 경험이 부족해 보이는데, 어떻게 보완할 생각인가요?",
      en: "You look short on experience for this role. How would you make that up?",
    },
    asks: {
      ko: "압박을 받았을 때 무너지는지. 그리고 격차를 인정하면서도 근거를 댈 수 있는지.",
      en: "Whether you fold under pressure, and whether you can concede the gap while still making a case.",
    },
    frame: {
      ko: "격차를 구체적으로 인정합니다(막연히 인정하면 더 커 보입니다). '실무 운영 경험은 부족합니다'처럼 범위를 좁힙니다. 그다음 그 격차를 줄일 구체적 계획과 기간, 그리고 그 격차를 상쇄하는 내 강점 하나. 세 단계를 다 말하고 멈춥니다.",
      en: "Concede the gap specifically; a vague concession makes it look larger. Narrow it: I am short on production operations experience. Then a concrete plan with a timeframe, and one strength that offsets it. Three steps, then stop.",
    },
  },
  {
    id: "k-19",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "collab",
    diff: 2,
    q: {
      ko: "나이가 많은 후배나 어린 선배와 일해야 한다면 어떻게 하시겠습니까?",
      en: "How would you work with someone junior who is older than you, or senior and younger?",
    },
    asks: {
      ko: "국내 조직 특유의 상황을 다룰 수 있는지. 실제로 자주 생기는 일이라 실무적인 질문입니다.",
      en: "Whether you can handle a situation specific to Korean organisations. It happens often enough to be a practical question.",
    },
    frame: {
      ko: "역할과 관계를 분리한다고 말합니다. 업무는 직무 권한과 책임에 따라, 태도는 상대에 대한 기본 예의에 따라. 그리고 구체적 행동 하나를 듭니다. 처음에 호칭과 소통 방식을 직접 맞춰 둔다든지. 경험이 있으면 그 사례를 짧게.",
      en: "Separate the role from the relationship: the work follows responsibility, the manner follows ordinary respect. Add one concrete behaviour, such as agreeing on how you address each other and how you communicate at the start. Keep an example short if you have one.",
    },
  },
  {
    id: "k-20",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "저희 회사 말고 다른 회사에 간다면 어디에 갈 것 같나요?",
      en: "If not here, where else would you go?",
    },
    asks: {
      ko: "자기 기준이 일관된지. 엉뚱한 회사를 대면 지원 기준이 없다는 뜻이 됩니다.",
      en: "Whether your criteria are consistent. An unrelated company means you have none.",
    },
    frame: {
      ko: "같은 기준을 공유하는 회사를 댑니다. 그리고 그 기준을 말로 꺼냅니다. '제가 보는 기준은 데이터가 실제로 쌓이는 제품인지인데, 그 기준에서 ○○도 보고 있습니다.' 그다음 이 회사가 그 기준에서 더 나은 점을 한 가지 듭니다.",
      en: "Name a company that shares the same criterion, and say the criterion out loud: I look for products where data actually accumulates, so I am also looking at X. Then one way this company is better on that same criterion.",
    },
  },
  {
    id: "k-21",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "ask",
    diff: 2,
    q: {
      ko: "(역질문 연습) 국내 면접에서 마지막에 물으면 좋은 질문을 만들어 보세요.",
      en: "(Reverse drill) Write good closing questions for a Korean interview.",
    },
    asks: {
      ko: "준비와 실무 감각. 국내 면접에서는 특히 조직 구조와 일하는 방식을 묻는 질문이 효과가 좋습니다.",
      en: "Preparation and practical sense. Questions about structure and how work actually runs land well here.",
    },
    frame: {
      ko: "효과가 좋은 축들: 입사하면 첫 3개월에 맡게 되는 일, 팀의 현재 가장 큰 병목, 이 직무의 성과를 무엇으로 평가하는지, 팀 구성과 시니어 비율, 기술 의사결정이 어디서 내려지는지. 연봉과 복지는 보통 인사 담당자나 처우 협의 단계에서 묻는 편이 낫습니다.",
      en: "Axes that work: what you would own in the first three months, the team's current bottleneck, how performance in this role is judged, the team's composition and seniority mix, where technical decisions get made. Pay and benefits are usually better raised with HR or at the offer stage.",
    },
  },
  {
    id: "k-22",
    track: ["job"],
    region: ["kr"],
    field: ["ml", "neuro"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "대학원에서 한 연구가 저희 업무와 직접 관련이 없어 보이는데요.",
      en: "Your graduate research does not look directly related to what we do.",
    },
    asks: {
      ko: "연구 경험을 직무 역량으로 번역할 수 있는지. 연구 배경 지원자가 가장 자주 받는 질문입니다.",
      en: "Whether you can translate research experience into job capability. The most common question for candidates coming out of research.",
    },
    frame: {
      ko: "주제가 아니라 능력으로 다리를 놓습니다. '주제는 다르지만, 제가 2년 동안 한 일은 애매한 질문을 측정 가능한 형태로 바꾸고 잡음이 큰 데이터에서 신뢰할 수 있는 결론을 뽑는 일이었습니다.' 그다음 그 능력이 이 팀의 어떤 업무에 바로 붙는지 하나 짚습니다.",
      en: "Bridge on capability, not topic: the subject differs, but for two years my work was turning a vague question into something measurable and getting trustworthy conclusions out of noisy data. Then point at one task on this team where that applies directly.",
    },
    trap: {
      ko: "연구 주제를 억지로 회사 제품과 연결하는 것. 금방 무리하게 들립니다. 능력으로 잇는 편이 훨씬 자연스럽습니다.",
      en: "Forcing your research topic onto their product. It sounds like a stretch immediately; bridging on capability is far more natural.",
    },
  },
  {
    id: "k-23",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "behavioral",
    diff: 2,
    q: {
      ko: "일정이 촉박한 상황에서 품질을 어떻게 지켰나요?",
      en: "How did you protect quality when the schedule was tight?",
    },
    asks: {
      ko: "압박 속에서의 판단. '야근했다'가 아니라 '무엇을 포기했다'가 나와야 하는 질문입니다.",
      en: "Judgment under pressure. The answer should contain what you gave up, not how late you stayed.",
    },
    frame: {
      ko: "지켜야 할 최소선을 먼저 정의합니다(이것만은 못 넘기는 기준). 그다음 그 선 밖에서 줄인 것을 구체적으로. 그리고 줄인 것을 누구에게 언제 알렸는지. 마지막으로 그 결정이 맞았는지 지금 평가합니다.",
      en: "Define the floor first: the thing you would not ship below. Then what you cut outside that line, concretely, whom you told and when, and your own verdict now on whether the call was right.",
    },
  },
  {
    id: "k-24",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "스트레스를 어떻게 관리하나요?",
      en: "How do you manage stress?",
    },
    asks: {
      ko: "오래 일할 수 있는 사람인지. 뻔한 질문이지만 구체적인 답이 드물어서 변별력이 있습니다.",
      en: "Whether you can last. A stock question with rarely a concrete answer, so it still separates people.",
    },
    frame: {
      ko: "일반론 대신 실제로 하는 것을 댑니다. 주중에 고정된 운동 시간, 금요일에 다음 주 할 일을 정리해 두고 주말에 생각하지 않는 습관, 막힌 일을 하루 묵혀 두는 규칙. 그리고 그게 실제로 효과가 있었던 시기를 한 줄.",
      en: "Say what you actually do, not what people say: a fixed exercise slot, writing next week's list on Friday so the weekend is free of it, a rule of sleeping on a blocked problem. Add one line on a period when it actually worked.",
    },
  },
];
