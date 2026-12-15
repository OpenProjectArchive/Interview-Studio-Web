import type { Question } from "../types";

/** 지원 동기 · 역질문 · 압박 질문. 준비 수준이 가장 빨리 드러나는 영역이다. */
export const FIT_QUESTIONS: Question[] = [
  {
    id: "f-fit-01",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 1,
    q: {
      ko: "왜 박사과정인가요? 석사나 취업으로는 못 하는 무엇을 하려는 건가요?",
      en: "Why a PhD, and why now? What can you do with a PhD that you cannot do with a master's or an industry job?",
    },
    asks: {
      ko: "5~6년을 버틸 이유가 본인 안에 있는지. 중도 포기 위험을 재는 질문이기도 합니다. 합격자와 불합격자가 가장 크게 갈리는 지점 중 하나입니다.",
      en: "Whether the reason to spend five or six years is actually yours. It is also a dropout-risk question, and one of the biggest separators in the pool.",
    },
    frame: {
      ko: "'내가 답하고 싶은 질문이 있는데, 그 질문은 분기 단위로 성과를 내야 하는 환경에서는 못 푼다'는 구조가 가장 강합니다. 구체적인 질문 하나를 대고, 왜 그 질문에는 긴 시간과 자유가 필요한지 말합니다.",
      en: "The strongest shape is: there is a question I want to answer, and it cannot be answered where results are due every quarter. Name the actual question, then say why it needs long time horizons and freedom.",
    },
    trap: {
      ko: "'연구가 좋아서', '공부를 더 하고 싶어서'. 전부 사실일 수 있지만 수백 명이 같은 말을 씁니다. 그리고 '교수가 되고 싶어서'만 대면 학계 자리 수를 아는지 의심받습니다.",
      en: "Because I love research, or because I want to study more. Both may be true and hundreds write them. Saying only that you want to be a professor invites a question about whether you know the number of jobs.",
    },
    probes: [
      { ko: "그 질문을 산업계 연구소에서는 왜 못 푸나요?", en: "Why could you not answer that question at an industry lab?" },
    ],
  },
  {
    id: "f-fit-02",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 1,
    q: {
      ko: "왜 하필 저희 프로그램인가요? 같이 일하고 싶은 교수 두 명과 각각에게 묻고 싶은 것을 말해 주세요.",
      en: "Why our program specifically? Name two faculty you would want to work with and what you would ask each of them.",
    },
    asks: {
      ko: "진짜 조사를 했는지. 30초면 판별됩니다. 그리고 지도교수 한 명이 안 받아줄 때 대안이 있는지까지 봅니다.",
      en: "Whether you did real homework, which takes thirty seconds to establish, and whether you have a second option if one advisor cannot take you.",
    },
    frame: {
      ko: "교수 이름 + 그 사람의 특정 논문이나 접근 + 내 연구와 겹치는 지점 + 묻고 싶은 구체적 질문. 두 명을 고를 때 '같은 주제의 두 사람'보다 '내 관심의 두 축을 각각 맡는 두 사람'이 훨씬 설득력 있습니다.",
      en: "A name, a specific paper or approach of theirs, the overlap with your work, and a concrete question. When you pick two, two people covering two axes of your interest is far more convincing than two people in the same topic.",
    },
    trap: {
      ko: "학교 순위, 시설, 도시 이야기. 그리고 홈페이지의 연구 키워드를 그대로 읽는 것. 논문 한 편이라도 실제로 읽고 그 내용을 말하는 쪽이 압도적으로 낫습니다.",
      en: "Rankings, facilities, the city. Or reading the research keywords off the department page. Actually having read one paper and saying something about it beats all of that.",
    },
    probes: [
      { ko: "그 두 분의 접근은 어떻게 다른가요?", en: "How do those two approaches differ?" },
      { ko: "제가 올해 학생을 못 받는다면 누구와 일하겠습니까?", en: "If I am not taking students this year, who else here would you work with?" },
    ],
  },
  {
    id: "f-fit-03",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "왜 한국이나 유럽이 아니라 미국인가요?",
      en: "Why the US, rather than staying in Korea or going to Europe?",
    },
    asks: {
      ko: "선택에 이유가 있는지. 그리고 여기 와서 적응할 준비가 됐는지. 국제 지원자에게는 거의 항상 나오는 질문입니다.",
      en: "Whether the choice has a reason behind it, and whether you are ready to land here. International applicants get some form of this nearly every time.",
    },
    frame: {
      ko: "제도적 차이를 구체적으로 댑니다. 로테이션 제도, 지도교수 변경의 자유도, 학회 접근성, 특정 장비나 코호트 데이터, 그 분야 커뮤니티의 밀도 같은 것. 그다음 '그래서 내 연구 단계에는 이게 필요하다'로 연결합니다.",
      en: "Name structural differences concretely: rotations, how easily you can change advisors, access to venues, a particular instrument or cohort dataset, the density of the community in your area. Then connect it to what your stage of work needs.",
    },
    trap: {
      ko: "'미국이 최고라서'. 그리고 한국 환경을 깎아내리는 것. 후자는 태도 문제로 기록됩니다.",
      en: "Because the US is the best. Or running down the Korean system, which goes down as an attitude problem.",
    },
  },
  {
    id: "f-fit-04",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "펀딩에 대해서는 어떻게 생각하나요? TA를 하거나, 과제 범위에 묶인 연구를 하게 될 수도 있는데요.",
      en: "How do you feel about funding? Would you be willing to TA, or work on a grant-constrained project?",
    },
    asks: {
      ko: "현실 감각. 그리고 과제비에 묶인 연구를 '하기 싫은 일'로 보는지 '연구실 운영의 일부'로 보는지.",
      en: "Realism, and whether you see grant work as a chore or as part of how a lab runs.",
    },
    frame: {
      ko: "TA 경험이 있으면 그 경험에서 배운 것을 짧게 말합니다. 과제 연구에 대해서는 '과제의 제약 안에서도 내 질문을 끼워 넣는 법을 배우고 싶다'는 각도가 좋습니다. 실제로 그렇게 한 지도교수들이 그 방에 앉아 있습니다.",
      en: "If you have TA'd, say briefly what you learned from it. On grant work, the useful angle is wanting to learn how to fit your own question inside someone else's constraints. The people in that room built careers doing exactly that.",
    },
    trap: {
      ko: "'연구에만 집중하고 싶습니다'. 솔직한 마음일 수 있지만, 연구실 사정을 전혀 모른다는 신호로 읽힙니다.",
      en: "I would like to focus only on research. It may be honest, but it reads as not knowing how a lab is funded.",
    },
  },
  {
    id: "f-fit-05",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 1,
    q: {
      ko: "왜 학계를 떠나 산업계로 오려고 하나요? 그리고 왜 이 팀인가요?",
      en: "Why are you leaving academia for industry, and why this team?",
    },
    asks: {
      ko: "도망이 아니라 선택인지. 면접관은 '논문이 안 나와서 도망쳤는지'를 구분하려 합니다. 그리고 이 팀의 일을 알고 왔는지.",
      en: "Whether this is a choice rather than an escape. They are distinguishing a decision from running away from a stalled thesis. And whether you know what this team actually does.",
    },
    frame: {
      ko: "'연구가 싫어진 게 아니라 쓰이는 걸 보고 싶다'가 기본 축입니다. 여기에 이 팀의 구체적인 제품, 논문, 오픈소스 중 하나를 언급하고 내 경험과 겹치는 지점을 댑니다. 학계를 깎아내리지 않는 것이 중요합니다.",
      en: "The base is: not that I stopped liking research, but that I want to see it used. Attach one specific product, paper, or repo of theirs and the overlap with your experience. Do not run down academia on the way out.",
    },
    trap: {
      ko: "연봉과 안정성만 말하는 것. 사실이어도 면접에서는 '첫 번째 이유'가 되면 안 됩니다. 반대로 회사 이름만 바꾸면 어디에나 보낼 수 있는 답도 약합니다.",
      en: "Talking only about pay and stability. True or not, it cannot be the first reason in the room. An answer you could send anywhere by swapping the company name is just as weak.",
    },
    probes: [
      { ko: "저희 제품 중 써 본 것이 있나요?", en: "Have you used anything we have shipped?" },
      { ko: "3년 뒤에 다시 학계로 돌아갈 생각인가요?", en: "Do you expect to go back to academia in three years?" },
    ],
  },
  {
    id: "f-fit-06",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "비자 상황과 일정에 대해 말해 주세요.",
      en: "Tell me about your visa situation and timeline.",
    },
    asks: {
      ko: "순수하게 실무적인 확인. 리크루터가 일정을 짤 수 있는지를 봅니다. 길게 말할수록 손해입니다.",
      en: "A purely practical check so the recruiter can plan. The longer the answer, the worse it reads.",
    },
    frame: {
      ko: "현재 신분, 언제까지 유효한지, 회사가 해야 할 일이 무엇인지를 세 문장으로. 예: 현재 F-1 OPT, 2027년 7월까지, STEM 연장 가능, H-1B 스폰서가 필요합니다. 불확실한 것은 불확실하다고 말합니다.",
      en: "Current status, how long it is valid, and what the company would need to do, in three sentences. If something is uncertain, say it is uncertain.",
    },
    trap: {
      ko: "추측으로 답하는 것. 날짜와 조건을 미리 적어 두고 그대로 읽는 편이 안전합니다. 사과하는 어조로 말할 필요도 없습니다.",
      en: "Guessing. Write the dates and conditions down beforehand and read them. There is nothing to apologise for.",
    },
  },
  {
    id: "f-fit-07",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 1,
    q: {
      ko: "왜 저희 회사에 지원했나요? 저희 제품 중 써 본 것이 있나요?",
      en: "Why did you apply here? Have you used any of our products?",
    },
    asks: {
      ko: "지원서를 뿌린 사람인지 이 회사를 보고 온 사람인지. 국내 면접에서는 제품을 직접 써 보고 온 지원자가 생각보다 드물어서 변별력이 큽니다.",
      en: "Whether you carpet-bombed applications or came for this company. Candidates who actually used the product are rarer than you would think, so it separates people.",
    },
    frame: {
      ko: "실제로 써 본 경험 하나 + 그때 느낀 구체적인 문제나 인상 + 내 역량으로 그 지점에 기여할 수 있는 이유. '불편했던 점'을 말하는 게 위험해 보여도, 근거가 있으면 가장 기억에 남는 답이 됩니다.",
      en: "One episode of actually using it, a specific impression or friction you noticed, and why your skills bear on that point. Naming friction feels risky but, when it is grounded, it is the most memorable answer in the room.",
    },
    trap: {
      ko: "홈페이지의 비전 문구를 그대로 옮기는 것. 그리고 '성장하는 회사라서'. 면접관은 그 문장을 하루에 열 번 듣습니다.",
      en: "Reciting the vision statement from their site, or because it is a growing company. They hear that ten times a day.",
    },
    probes: [
      { ko: "그 불편한 점을 본인이라면 어떻게 고치겠습니까?", en: "How would you fix the friction you just named?" },
    ],
  },
  {
    id: "f-fit-08",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 1,
    q: {
      ko: "입사 후 포부를 말해 주세요.",
      en: "What do you hope to accomplish after joining?",
    },
    asks: {
      ko: "이 회사에서 할 일을 구체적으로 그려 봤는지. 국내 면접의 정형 질문이라 준비 여부가 그대로 보입니다.",
      en: "Whether you have pictured the actual work. It is a stock question in Korean interviews, so preparation shows plainly.",
    },
    frame: {
      ko: "기간을 나눠서 말합니다. 3개월(기존 시스템과 데이터 파악), 1년(맡은 영역에서 지표 하나를 개선), 3년(팀의 ○○ 문제를 주도). 각 단계에 그 회사의 실제 업무 용어를 하나씩 넣으면 조사를 했다는 증거가 됩니다.",
      en: "Split it by horizon: three months to learn the systems and data, a year to move one metric in your area, three years to lead a specific problem for the team. Put one of their real work terms in each step as evidence you did the reading.",
    },
    trap: {
      ko: "'회사의 발전에 기여하겠습니다'로 끝나는 것. 그리고 직무와 무관한 포부(예: 개발 직군인데 해외 사업 확장).",
      en: "Ending at I will contribute to the company's growth, or naming an ambition unrelated to the role.",
    },
  },
  {
    id: "f-fit-09",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 1,
    q: {
      ko: "왜 저희 연구실에 지원했나요? 저희 논문 중 읽어본 것을 말해 보세요.",
      en: "Why this lab? Which of our papers have you read?",
    },
    asks: {
      ko: "연구실의 실제 주제를 알고 왔는지. 국내 연구실 면접에서는 이 하나로 상당 부분이 결정됩니다.",
      en: "Whether you know what the lab actually works on. In Korean lab interviews this one question decides a lot.",
    },
    frame: {
      ko: "논문 한 편을 제목과 핵심 기여까지 정확히 말하고, 거기서 생긴 질문을 하나 던집니다. 그리고 내가 가진 기술(코드, 실험 경험, 장비 사용 경험) 중 그 연구에 바로 쓰일 수 있는 것을 연결합니다.",
      en: "Name one paper with its title and real contribution, raise one question it left you with, then connect a skill of yours that the work could use immediately.",
    },
    trap: {
      ko: "'교수님 연구 분야가 제 관심과 맞아서'. 어떤 연구실에도 보낼 수 있는 문장입니다.",
      en: "Your research matches my interests. That sentence fits any lab.",
    },
    probes: [
      { ko: "그 논문에서 가장 약한 부분은 어디라고 생각하나요?", en: "Which part of that paper do you think is weakest?" },
      { ko: "우리 연구실에서 쓰는 장비나 데이터를 알고 있나요?", en: "Do you know what equipment or data we work with?" },
    ],
  },
  {
    id: "f-fit-10",
    track: ["phd"],
    region: ["kr"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "석사만 하고 취업할 생각인가요, 박사까지 할 생각인가요?",
      en: "Are you planning to stop at a master's and go to industry, or continue to a PhD?",
    },
    asks: {
      ko: "연구실 입장에서 몇 년을 함께할 사람인지. 솔직한 답을 원하지만, 아직 모른다면 '무엇을 보고 결정할지'를 말할 수 있어야 합니다.",
      en: "How many years the lab gets with you. They want honesty, but if you do not know yet you should at least name what would decide it.",
    },
    frame: {
      ko: "현재 기울어진 쪽을 말하고, 결정 기준을 붙입니다. '석사 2년 동안 제 질문으로 논문 한 편을 끌고 갈 수 있는지를 보고 판단하려 합니다' 같은 식. 기준이 있으면 아직 안 정해진 것도 성실해 보입니다.",
      en: "Say which way you lean and give the criterion. Something like: I want to see whether I can carry one paper on my own question during the master's, and decide on that. A criterion makes an open decision look diligent.",
    },
    trap: {
      ko: "연구실이 원할 것 같은 답을 지어내는 것. 1년 안에 드러나고, 그때 신뢰가 더 크게 깨집니다.",
      en: "Inventing the answer you think they want. It surfaces within a year and costs more then.",
    },
  },
  {
    id: "f-ask-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "ask",
    diff: 1,
    q: {
      ko: "저에게 질문 있나요?",
      en: "What questions do you have for me?",
    },
    asks: {
      ko: "준비 수준과 우선순위. 이 질문은 예의상 하는 게 아니라 평가의 마지막 항목입니다. 여기서 좋은 질문 두 개를 던지면 앞의 실수를 상당 부분 만회할 수 있습니다.",
      en: "Preparation and priorities. This is not a courtesy; it is the last scored item. Two good questions here can recover a lot of earlier ground.",
    },
    frame: {
      ko: "세 종류를 각각 하나씩 준비합니다. ① 상대만 답할 수 있는 질문(이 연구실/팀의 구체적 사정) ② 내 적응에 실제로 필요한 정보(멘토링 방식, 첫 6개월에 기대하는 것, 코드 리뷰 문화) ③ 상대가 말하고 싶어 하는 질문(최근 결과, 지금 가장 재미있는 문제). 답을 들은 뒤 한마디 반응하는 것까지가 이 질문의 일부입니다.",
      en: "Prepare one of each: something only this person can answer about their lab or team, something you genuinely need to land well (how they advise, what they expect in the first six months, how code review works), and something they want to talk about (a recent result, the problem they find most interesting now). Reacting to the answer is part of the question.",
    },
    trap: {
      ko: "'없습니다'. 그리고 홈페이지에 적혀 있는 것을 묻는 것. 연봉과 휴가를 1차 면접에서 먼저 꺼내는 것도 보통 손해입니다.",
      en: "No questions. Or asking something answered on their website. Leading with pay and vacation in a first round usually costs you.",
    },
  },
  {
    id: "f-ask-02",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "ask",
    diff: 2,
    q: {
      ko: "(역질문 연습) 지도교수에게 물어야 할 가장 중요한 질문 세 개를 만들어 보세요.",
      en: "(Reverse drill) Write the three most important questions to ask a prospective advisor.",
    },
    asks: {
      ko: "앞으로 5년을 함께할 사람을 고를 기준이 있는지. 실제로는 지원자가 연구실을 평가하는 자리이기도 합니다.",
      en: "Whether you have criteria for choosing the person you will spend five years with. This interview also runs in the other direction.",
    },
    frame: {
      ko: "효과가 검증된 축들: 지난 5년 졸업생들은 지금 어디에 있는지, 학생당 미팅 빈도와 형태, 1저자 결정 방식, 학생이 자기 주제를 가져왔을 때 어떻게 되는지, 펀딩이 몇 년치 확보돼 있는지, 중간에 프로젝트를 바꾼 학생이 있었는지. 숫자로 답할 수 있는 질문을 섞으면 답변을 비교할 수 있습니다.",
      en: "Axes that work: where students from the last five years are now, how often and in what form you meet, how first authorship gets decided, what happens when a student brings their own topic, how many years of funding are secured, whether anyone has switched projects midway. Mix in questions with numeric answers so you can compare labs.",
    },
    trap: {
      ko: "분위기만 묻는 것('연구실 분위기는 어떤가요?'). 모든 교수가 좋다고 답합니다. 같은 질문을 그 연구실 학생에게 따로 물어보는 편이 정확합니다.",
      en: "Asking only about atmosphere. Every advisor says it is good. Ask the students that one separately.",
    },
  },
  {
    id: "f-ask-03",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "ask",
    diff: 2,
    q: {
      ko: "(역질문 연습) 이 팀에 합류할지 결정하기 위해 반드시 물어야 할 것은 무엇인가요?",
      en: "(Reverse drill) What must you ask before deciding whether to join this team?",
    },
    asks: {
      ko: "직무를 구체적으로 상상해 봤는지. 좋은 질문은 면접관에게 '이 사람은 이미 여기서 일하는 것처럼 생각한다'는 인상을 줍니다.",
      en: "Whether you have pictured the job concretely. Good questions leave the impression that you are already thinking like a member of the team.",
    },
    frame: {
      ko: "검증된 축들: 이 자리가 새로 생긴 자리인지 대체 자리인지, 지난 6개월 팀이 가장 많은 시간을 쓴 일, 성공의 정의와 측정 방법, 실패한 프로젝트를 어떻게 처리했는지, 리서치 결과가 제품에 들어가기까지의 경로, 온콜과 유지보수 비중. 마지막에 '제가 이 자리에서 성공하려면 6개월 안에 무엇을 해내야 합니까'를 물으면 거의 항상 좋은 반응을 얻습니다.",
      en: "Axes that work: whether the role is new or a backfill, where the team spent most of its time in the last six months, how success is defined and measured, what happened to a project that failed, the path from a research result into the product, how much on-call and maintenance there is. Ending with what would I need to have done in six months to be succeeding here almost always lands well.",
    },
  },
  {
    id: "f-pres-01",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "pressure",
    diff: 3,
    q: {
      ko: "저는 그 문제가 흥미롭다고 생각하지 않습니다. 설득해 보세요.",
      en: "I do not think that problem is interesting. Convince me.",
    },
    asks: {
      ko: "반대 앞에서 무너지는지, 화를 내는지, 논거를 바꾸는지. 내용보다 태도를 보는 질문입니다.",
      en: "Whether you fold, get defensive, or switch arguments. It is about manner more than content.",
    },
    frame: {
      ko: "먼저 왜 그렇게 볼 수 있는지 한 문장으로 인정합니다. 그다음 축을 바꿔서 다시 설득합니다. 성능이 아니라 '이게 풀리면 무엇이 가능해지는가', 또는 '지금 이걸 못 해서 치르는 비용'으로. 그래도 안 되면 '어떤 점이 흥미롭지 않다고 보시는지'를 되묻습니다. 되묻는 건 약함이 아니라 대화입니다.",
      en: "Concede in one sentence why it can look that way, then re-argue on a different axis: not performance but what becomes possible if it is solved, or the cost of not solving it. If that does not move them, ask which part they find uninteresting. Asking back is conversation, not weakness.",
    },
    trap: {
      ko: "같은 논거를 더 큰 목소리로 반복하는 것. 또는 바로 '맞습니다, 사실 별로 중요하지 않습니다'로 접는 것.",
      en: "Repeating the same argument louder, or folding straight into you are right, it is not that important.",
    },
  },
  {
    id: "f-pres-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "같은 버그나 수식에 2주째 막혀 있습니다. 무엇을 하나요?",
      en: "You have been stuck on the same bug or derivation for two weeks. What do you do?",
    },
    asks: {
      ko: "막혔을 때의 절차가 있는지. 박사과정과 실무 모두 '막힌 상태'가 기본값이라, 여기에 체계가 있는 사람은 눈에 띕니다.",
      en: "Whether you have a procedure for being stuck. Both research and engineering spend most of their time stuck, so a system stands out.",
    },
    frame: {
      ko: "단계를 말합니다. 문제를 가장 작은 재현 사례로 줄이기 → 내가 믿고 있는 가정을 글로 적기 → 그중 검증 안 된 것을 하나씩 확인 → 다른 사람에게 5분 안에 설명해 보기 → 그래도 안 되면 문제 자체를 바꿀 수 있는지 검토. 마지막 단계를 말하는 사람이 드물고, 실무에서는 그게 가장 중요합니다.",
      en: "Give steps: shrink it to the smallest reproducible case, write down the assumptions you are relying on, check the unverified ones one at a time, explain it to someone in five minutes, and if that fails, ask whether the problem itself can be changed. Few candidates mention that last step, and in practice it matters most.",
    },
    trap: {
      ko: "'더 열심히 한다', '밤을 샌다'. 노력은 절차가 아닙니다.",
      en: "I work harder, I stay up. Effort is not a procedure.",
    },
    probes: [
      { ko: "도움을 요청하기까지 보통 며칠 걸리나요?", en: "How many days before you ask for help?" },
    ],
  },
  {
    id: "f-pres-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "성적표에서 이 과목 점수가 유독 낮은데, 설명해 주시겠어요?",
      en: "Your grades in one subject are weaker than the rest. Talk about that.",
    },
    asks: {
      ko: "약점을 다루는 방식. 변명하는지, 과하게 사과하는지, 사실만 말하고 넘어가는지를 봅니다.",
      en: "How you handle a weakness: whether you make excuses, over-apologise, or state the facts and move on.",
    },
    frame: {
      ko: "사실 → 이유(짧게, 한 문장) → 그 뒤에 그 영역에서 쌓은 증거 → 끝. 세 번째가 핵심입니다. 해당 과목 점수가 낮았다면 그 주제로 한 프로젝트, 수강한 온라인 강의, 그 내용을 쓴 논문을 댑니다. 그리고 멈춥니다.",
      en: "Fact, reason in one sentence, then the evidence you built afterwards in that same area, then stop. The third part is the answer: a project on that topic, a course you took later, a paper where you used it. Then stop talking.",
    },
    trap: {
      ko: "계속 설명하는 것. 길어질수록 약점이 커 보입니다. 그리고 교수 탓, 학교 탓.",
      en: "Continuing to explain. The longer it runs, the larger it looks. And blaming the instructor or the school.",
    },
  },
  {
    id: "f-pres-04",
    track: ["job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "본인의 가장 큰 약점은 무엇인가요?",
      en: "What is your biggest weakness?",
    },
    asks: {
      ko: "자기 인식이 있는지, 그리고 그걸 관리할 장치를 만들어 본 적이 있는지. 뻔한 질문이지만 뻔하게 답하면 그대로 감점됩니다.",
      en: "Self-awareness, and whether you have ever built a mechanism to manage it. A stock question that still costs you if you answer it in stock form.",
    },
    frame: {
      ko: "진짜 약점 하나 + 그 때문에 실제로 생긴 손실 하나 + 지금 쓰고 있는 장치. 예: 범위를 너무 넓게 잡는다 → 그래서 첫 프로젝트에서 3개월을 썼다 → 지금은 2주 단위로 중간 산출물을 정하고 리뷰를 받습니다. 장치가 있으면 약점이 아니라 성숙도로 읽힙니다.",
      en: "One real weakness, one actual cost it caused, and the mechanism you now use. Scoping too broadly, which cost three months on a first project, so now you fix a deliverable every two weeks and get it reviewed. The mechanism turns a weakness into evidence of maturity.",
    },
    trap: {
      ko: "'완벽주의라서 일을 너무 꼼꼼히 합니다'류. 면접관은 이걸 '자기 인식 없음'으로 채점합니다.",
      en: "Some variant of I am a perfectionist. Interviewers score that as no self-awareness.",
    },
  },
  {
    id: "f-pres-05",
    track: ["job"],
    region: ["us"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "산업계 경력이 더 많은 지원자 대신 왜 당신을 뽑아야 하나요?",
      en: "Why should we hire you over someone with more industry experience?",
    },
    asks: {
      ko: "자기 강점을 이 자리의 필요와 연결할 수 있는지. 겸손하게 답하면 손해를 보는 드문 자리입니다.",
      en: "Whether you can connect your strengths to what this role needs. One of the rare moments where modesty costs you.",
    },
    frame: {
      ko: "경력 길이로 겨루지 않습니다. 내가 가진 것 중 그 자리에서 희소한 것을 고릅니다. 예: 평가 설계 능력, 논문을 읽고 2주 안에 재현하는 능력, 불확실한 문제를 측정 가능한 형태로 바꾸는 능력. 각각에 증거 한 줄씩. 그리고 '경력에서 부족한 부분은 ○○으로 빠르게 메우겠다'를 짧게 덧붙입니다.",
      en: "Do not compete on years. Pick what you have that is scarce in that role: designing evaluations, reproducing a paper in two weeks, turning a vague problem into something measurable. One line of evidence each. Then add briefly how you would close the experience gap.",
    },
    trap: {
      ko: "'열심히 하겠습니다', '빨리 배웁니다'. 모두가 쓰는 문장이라 변별력이 없습니다.",
      en: "I will work hard, I learn fast. Everyone writes those, so they carry no information.",
    },
  },
  {
    id: "f-pres-06",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "야근이나 주말 근무에 대해 어떻게 생각하나요?",
      en: "How do you feel about overtime and weekend work?",
    },
    asks: {
      ko: "책임감과 지속 가능성 사이에서 어디에 서 있는지. 국내 면접에서 자주 나오고, 답하기 까다로운 질문입니다.",
      en: "Where you stand between commitment and sustainability. Common in Korean interviews and genuinely tricky.",
    },
    frame: {
      ko: "원칙을 먼저 말합니다. '마감이나 장애처럼 필요한 때는 당연히 합니다.' 그다음 조건을 붙입니다. '다만 상시화되면 결과물의 질이 떨어지기 때문에, 그렇게 되지 않도록 일정과 범위를 미리 조정하는 쪽을 선호합니다.' 실제 사례가 있으면 한 줄 붙입니다.",
      en: "State the principle first: when a deadline or an incident requires it, of course. Then the condition: if it becomes the norm the quality drops, so I would rather adjust scope and schedule in advance. Add one real episode if you have one.",
    },
    trap: {
      ko: "'얼마든지 하겠습니다'만 말하는 것(일하는 방식에 대한 생각이 없어 보입니다)과 '워라밸이 중요합니다'만 말하는 것(책임감 의심). 두 축을 다 말해야 합니다.",
      en: "Only as much as it takes, which suggests no view on how work should run, or only work-life balance matters, which invites doubt about commitment. Say both halves.",
    },
  },
  {
    id: "f-pres-07",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "희망 연봉은 어느 정도인가요?",
      en: "What salary are you looking for?",
    },
    asks: {
      ko: "시장 가격을 조사했는지, 그리고 근거를 가지고 말할 수 있는지.",
      en: "Whether you did the market research and can give a reason for a number.",
    },
    frame: {
      ko: "범위로 답하고 근거를 붙입니다. '같은 직무 같은 연차 기준 시장 범위를 ○○~○○로 파악했고, 제 경험 중 △△ 때문에 그 범위 중상단을 생각합니다. 다만 전체 보상 구조를 보고 조정할 여지는 있습니다.' 숫자를 먼저 묻는 쪽이 불리하다는 통념이 있지만, 근거가 있으면 불리하지 않습니다.",
      en: "Answer with a range and a reason: I see the market for this role and level at X to Y, and given Z in my background I am looking at the upper middle of that, with room to adjust once I see the full package. Naming a number first is only a disadvantage when you have no basis for it.",
    },
    trap: {
      ko: "'회사 내규에 따르겠습니다'. 협상 여지를 통째로 버리는 답이고, 조사도 안 한 것으로 읽힙니다.",
      en: "Whatever the company's standard is. It gives up the negotiation and reads as no research.",
    },
  },
  {
    id: "f-pres-08",
    track: ["job"],
    region: ["kr"],
    field: ["any"],
    cat: "pressure",
    diff: 2,
    q: {
      ko: "대학원을 마치고 바로 취업인데, 박사 진학 생각은 없나요?",
      en: "You are coming straight from graduate school. Any thought of continuing to a PhD?",
    },
    asks: {
      ko: "2년 뒤에 떠날 사람인지. 솔직하되, 지금의 선택에 이유가 있다는 걸 보여야 합니다.",
      en: "Whether you will leave in two years. Be honest, but show that the current choice has a reason.",
    },
    frame: {
      ko: "진학을 아예 부정하기보다 '지금 시점에 내가 더 배워야 할 것이 현장에 있다고 판단했다'로 갑니다. 그리고 그 판단의 근거를 구체적으로 댑니다. 예: 석사 때 만든 모델이 실제 사용자를 만난 적이 없어서, 그 간극을 먼저 경험해야 다음 질문을 제대로 고를 수 있다고 봤습니다.",
      en: "Rather than denying it outright, say that what you need to learn next is on this side. Then give the basis: the model I built in my master's never met a real user, and I need that gap first to choose my next question well.",
    },
    trap: {
      ko: "'전혀 없습니다'라고 단언했다가 나중에 말이 바뀌는 것. 그리고 '일단 취업하고 보려고요'처럼 들리는 답.",
      en: "Flatly saying never and later contradicting it, or anything that sounds like I will take a job for now and see.",
    },
  },
  {
    id: "f-ask-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "ask",
    diff: 1,
    q: {
      ko: "마지막으로, 저희가 묻지 않았는데 꼭 말하고 싶은 것이 있나요?",
      en: "Is there anything we have not asked that you want us to know?",
    },
    asks: {
      ko: "면접 전체를 스스로 정리할 수 있는지. 그리고 앞에서 못 보여 준 강점을 끌어올 기회를 쓸 줄 아는지.",
      en: "Whether you can close your own interview, and whether you use the chance to surface a strength you did not get to show.",
    },
    frame: {
      ko: "미리 한 가지를 정해 둡니다. 앞에서 짧게 지나간 내 강점 하나를 30초로 다시 말하거나, 면접 중 아쉽게 답한 질문을 한 문장으로 보완합니다. '아까 ○○ 질문에서 △△를 빠뜨렸는데, 한 문장만 덧붙이면' 같은 식은 오히려 좋은 인상을 줍니다.",
      en: "Have one thing ready: a strength that went by too fast, in thirty seconds, or one sentence repairing an answer you were not happy with. Earlier, on your question about X, I left out Y often lands well.",
    },
    trap: {
      ko: "'없습니다'로 끝내는 것. 마지막 인상이 그대로 남습니다.",
      en: "Ending with no, nothing. The last impression is the one that stays.",
    },
  },
];
