import type { Question } from "../types";

/** 연구 스토리 · 연구 비전 · 논문 비평. 박사 면접의 중심축이고, 리서치 직군 면접에서도 그대로 나온다. */
export const RESEARCH_QUESTIONS: Question[] = [
  {
    id: "r-story-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 1,
    q: {
      ko: "지금까지 한 연구 중 가장 중요한 것 하나를 3분 정도로 설명해 주세요.",
      en: "Walk me through your most significant research project in about three minutes.",
    },
    asks: {
      ko: "연구를 스스로 이해하고 있는지, 그리고 전문가가 아닌 사람 앞에서도 중요도를 설명할 수 있는지. 사실상 면접 전체의 기준점이 되는 답변이라, 여기서 만든 인상이 끝까지 갑니다.",
      en: "Whether you understand your own work, and whether you can make its importance land for someone outside your subfield. This answer sets the frame for the whole interview.",
    },
    frame: {
      ko: "① 왜 이 문제가 풀 가치가 있었는지 한 문장 ② 당시에 이미 있던 접근과 그것이 막힌 지점 ③ 내가 한 선택과 그 이유 ④ 숫자가 들어간 결과 ⑤ 그래서 이 분야가 무엇을 새로 할 수 있게 됐는지. 전문 용어는 처음 30초 동안 쓰지 않습니다.",
      en: "One sentence on why the problem was worth solving, then what already existed and where it stalled, then the choice you made and why, then the result with a number in it, then what the field can do now that it could not before. No jargon in the first thirty seconds.",
    },
    trap: {
      ko: "시간 순서대로 전부 말하려다 2분을 배경 설명에 쓰는 것. 면접관은 결론을 먼저 듣고 싶어 합니다. 그리고 '우리는'으로 일관하면 본인 기여가 안 보입니다.",
      en: "Telling it chronologically and spending two minutes on background. They want the conclusion first. And saying we throughout hides what you actually did.",
    },
    probes: [
      { ko: "그 중에서 본인이 직접 한 부분은 정확히 어디까지인가요?", en: "Which part of that was yours specifically?" },
      { ko: "그 결과를 다시 한다면 무엇을 바꾸겠습니까?", en: "If you did it again, what would you change?" },
    ],
  },
  {
    id: "r-story-02",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 1,
    q: {
      ko: "그 프로젝트에서 어디까지가 본인 아이디어이고 어디부터가 지도교수님 아이디어였나요?",
      en: "What part of that project was your own idea, and what came from your advisor?",
    },
    asks: {
      ko: "독립적으로 연구를 끌고 갈 수 있는 사람인지. 박사과정은 결국 혼자 문제를 고르는 훈련이라, 여기서 '시키는 대로 했다'는 인상이 남으면 치명적입니다.",
      en: "Whether you can carry a problem on your own. A PhD is training in choosing problems, so an impression that you only executed instructions is costly.",
    },
    frame: {
      ko: "교수님 몫을 솔직하게 인정하고 시작합니다. 그다음 내가 더한 것을 구체적으로 하나 집습니다. '처음 방향은 교수님이 주셨고, 저는 ○○이 실패하는 걸 보고 △△로 바꾸자고 제안했습니다' 식으로. 작아도 진짜인 기여 하나가 과장된 큰 기여보다 낫습니다.",
      en: "Give your advisor credit first, honestly, then name one specific thing you added. The direction came from my advisor; I proposed switching to X after I saw Y fail. One small real contribution beats an inflated large one.",
    },
    trap: {
      ko: "전부 내 아이디어였다고 말하는 것. 그 분야 사람들은 보통 누구 아이디어인지 압니다. 반대로 전부 교수님 공으로 돌리는 겸손도 똑같이 감점입니다.",
      en: "Claiming all of it. People in the field usually know whose idea it was. Giving all the credit away reads just as badly.",
    },
    probes: [
      { ko: "교수님이 반대한 아이디어를 밀어붙인 적이 있나요?", en: "Was there an idea you pushed for that your advisor disagreed with?" },
    ],
  },
  {
    id: "r-story-03",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 1,
    q: {
      ko: "그 연구에서 가장 어려웠던 기술적 장애물은 무엇이었고, 어떻게 넘었나요?",
      en: "What was the single hardest technical obstacle you hit, and how did you get past it?",
    },
    asks: {
      ko: "진짜로 손에 흙을 묻혀 본 사람인지. 막혔을 때의 행동 패턴을 봅니다. 디버깅 순서, 가설을 좁혀 간 방식 같은 게 그대로 드러납니다.",
      en: "Whether you actually got your hands dirty, and what you do when you are stuck. Your debugging order and how you narrowed hypotheses show through.",
    },
    frame: {
      ko: "증상 → 처음 세운 가설 → 그 가설이 틀렸다는 걸 확인한 방법 → 다음 가설 → 해결. 틀린 가설을 하나 넣는 게 중요합니다. 한 번에 맞힌 이야기는 믿기 어렵고 배운 것도 없어 보입니다.",
      en: "Symptom, first hypothesis, how you found out it was wrong, next hypothesis, resolution. Include the wrong hypothesis. A story where you got it right first try is both less believable and less instructive.",
    },
    trap: {
      ko: "'데이터가 부족했다', '컴퓨팅이 모자랐다' 같은 외부 조건을 장애물로 드는 것. 그건 넘은 게 아니라 겪은 것입니다.",
      en: "Naming an external constraint like not enough data or not enough compute. That is something you endured, not something you solved.",
    },
    probes: [
      { ko: "그때 틀렸던 가설을 왜 처음에 믿었나요?", en: "Why did you believe the wrong hypothesis at first?" },
      { ko: "같은 문제가 또 생기면 몇 시간 만에 찾을 수 있나요?", en: "If it happened again, how fast would you find it?" },
    ],
  },
  {
    id: "r-story-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "예상하지 못했던 결과를 얻은 적이 있나요? 그다음에 무엇을 했나요?",
      en: "Tell me about a result you got that you did not expect. What did you do next?",
    },
    asks: {
      ko: "이상한 결과를 만났을 때 덮는 사람인지 파는 사람인지. 연구자로서의 정직성과 호기심을 동시에 봅니다.",
      en: "Whether you bury a strange result or dig into it. It tests honesty and curiosity at once.",
    },
    frame: {
      ko: "예상했던 것 → 실제로 나온 것 → 먼저 의심한 것(보통 내 코드와 전처리) → 버그가 아님을 확인한 방법 → 그래서 생각을 어떻게 바꿨는지. 마지막 단계가 핵심입니다.",
      en: "What you expected, what you got, what you suspected first (usually your own code and preprocessing), how you ruled out a bug, and how it changed your thinking. The last step is the point.",
    },
    trap: {
      ko: "결과가 좋게 나와서 놀랐다는 이야기만 하는 것. 면접관이 듣고 싶은 건 불편한 결과를 어떻게 다뤘는가입니다.",
      en: "Only telling the story where the surprise was good news. They want to hear how you handled an inconvenient one.",
    },
    probes: [
      { ko: "그게 버그가 아니라는 걸 어떻게 확신했나요?", en: "How did you convince yourself it was not a bug?" },
    ],
  },
  {
    id: "r-story-05",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "story",
    diff: 3,
    q: {
      ko: "본인 결과 중 가장 신뢰가 덜 가는 것은 무엇이고, 왜 그런가요?",
      en: "Which of your own results do you trust least, and why?",
    },
    asks: {
      ko: "자기 연구의 한계를 아는지. 미국 박사 면접에서 특히 좋아하는 질문이고, 솔직하게 답할수록 점수가 올라가는 드문 질문입니다.",
      en: "Whether you know the limits of your own work. US committees love this one, and it is one of the rare questions where candor raises your score.",
    },
    frame: {
      ko: "결과 하나를 고르고, 약한 이유를 구체적으로 댑니다(샘플 수, 단일 데이터셋, 한 번만 돌린 시드, 통제하지 못한 교란 변수). 그리고 '이걸 확실히 하려면 무엇을 해야 하는지'까지 말합니다. 한계를 아는 사람은 다음 실험을 설계할 줄 아는 사람입니다.",
      en: "Pick one, name the specific weakness (sample size, a single dataset, one seed, an uncontrolled confound), then say what it would take to settle it. Knowing a limit is knowing how to design the next experiment.",
    },
    trap: {
      ko: "'다 믿을 만합니다'라고 답하는 것. 그 순간 비판적으로 사고하지 않는 사람으로 분류됩니다.",
      en: "Answering that you trust all of them. That files you as someone who does not think critically.",
    },
    probes: [
      { ko: "그 실험을 제대로 하려면 얼마나 걸립니까?", en: "What would it take to do that experiment properly?" },
    ],
  },
  {
    id: "r-story-06",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "이력서에 적힌 방법 중 하나를 골라서, 왜 그 방법을 썼고 왜 더 쉬운 대안을 쓰지 않았는지 설명해 주세요.",
      en: "Your CV says you used a particular method. Why that one, and not the obvious simpler alternative?",
    },
    asks: {
      ko: "이력서에 쓴 것을 실제로 이해하고 있는지. 면접관은 거의 항상 이력서에서 가장 화려한 단어를 집어서 찌릅니다.",
      en: "Whether you understand what you wrote down. Interviewers almost always pick the flashiest word on the CV and push on it.",
    },
    frame: {
      ko: "대안을 먼저 정확히 말합니다. 그다음 내 데이터나 제약에서 그 대안이 무너지는 지점을 댑니다. 가능하면 실제로 둘 다 해 봤다는 증거를 붙입니다. 안 해 봤으면 솔직히 말하고, 어떤 비교를 했어야 했는지 말합니다.",
      en: "State the alternative accurately first, then name the point where it breaks under your data or constraints, ideally with evidence that you tried both. If you did not try it, say so and say what comparison you would have run.",
    },
    trap: {
      ko: "'요즘 그걸 많이 써서'나 '성능이 더 좋아서'로 끝내는 것. 왜 더 좋은지 메커니즘을 못 대면 이력서 한 줄이 통째로 의심받습니다.",
      en: "Stopping at because it is what people use now or because it performs better. If you cannot name the mechanism, the whole CV line comes under suspicion.",
    },
    probes: [
      { ko: "그 두 방법을 실제로 비교해 봤나요? 어떤 지표로?", en: "Did you actually compare the two? On what metric?" },
    ],
  },
  {
    id: "r-story-07",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "같은 연구를 학부 1학년에게 설명하고, 그다음 다른 분야 전문가에게 설명해 보세요.",
      en: "Explain your research to a first-year undergraduate, then to an expert in a different field.",
    },
    asks: {
      ko: "청중에 따라 추상화 수준을 바꿀 수 있는지. 교수는 이걸로 '이 사람이 수업을 할 수 있는가', 회사는 '이 사람이 PM과 대화할 수 있는가'를 봅니다.",
      en: "Whether you can change the level of abstraction for your audience. Faculty read it as can this person teach, companies read it as can this person talk to a PM.",
    },
    frame: {
      ko: "학부생용은 비유 하나와 '그래서 뭐가 달라지는가' 한 문장. 타 분야 전문가용은 비유를 버리고 문제 설정과 가정, 평가 방식으로 갑니다. 두 버전의 차이는 어휘가 아니라 생략하는 내용입니다.",
      en: "For the undergraduate, one analogy and one sentence on what changes because of it. For the outside expert, drop the analogy and go to problem setup, assumptions, and how it is evaluated. The two versions differ in what you leave out, not in vocabulary.",
    },
    trap: {
      ko: "학부생 버전에서 용어를 쉬운 말로 바꾸기만 하고 구조는 그대로 두는 것. 그건 쉬워진 게 아닙니다.",
      en: "Making the undergraduate version by swapping hard words for easy ones while keeping the same structure. That is not simpler.",
    },
  },
  {
    id: "r-story-08",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "연구를 언제 끝내고 논문으로 쓸 때가 됐다고 판단하나요?",
      en: "How do you decide a project is finished and it is time to write it up?",
    },
    asks: {
      ko: "끝을 내 본 적이 있는지. 박사과정에서 가장 흔한 실패는 머리가 나빠서가 아니라 끝을 못 내서 생깁니다.",
      en: "Whether you have ever finished anything. The most common PhD failure is not finishing, not lack of ability.",
    },
    frame: {
      ko: "'주장 하나가 서고, 그 주장을 반박할 만한 실험 중 할 수 있는 것을 다 했을 때'처럼 기준을 먼저 말합니다. 그리고 실제로 그 기준으로 멈춘 사례를 붙입니다. 더 돌리고 싶었지만 멈춘 경험이 있으면 그게 가장 좋은 답입니다.",
      en: "State a criterion first, such as when there is one claim and you have run every experiment you can that might refute it. Then give a case where you stopped on that criterion. An example where you wanted to keep going but stopped is the best answer here.",
    },
    probes: [
      { ko: "반대로 너무 일찍 썼다고 후회한 적은요?", en: "And a time you wrote it up too early?" },
    ],
  },
  {
    id: "r-vision-01",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "vision",
    diff: 1,
    q: {
      ko: "앞으로 2년 동안 여기서 하고 싶은 연구를 하나 제안해 보세요.",
      en: "Describe a research project you would propose for your first two years here.",
    },
    asks: {
      ko: "박사과정을 '수업 듣는 기간'이 아니라 '문제를 고르는 기간'으로 이해하고 있는지. 그리고 그 연구실에서 실제로 가능한 일을 고를 만큼 조사했는지.",
      en: "Whether you see a PhD as choosing problems rather than taking courses, and whether you did enough homework to propose something that is actually possible in that lab.",
    },
    frame: {
      ko: "① 질문 한 문장 ② 왜 지금 풀 수 있게 됐는지(새 데이터, 새 방법, 새 장비) ③ 첫 6개월에 할 수 있는 최소 실험 ④ 실패하면 무엇을 배우는지 ⑤ 이 연구실의 어떤 자원이 필요한지. 마지막 항목이 '여기여야만 하는 이유'가 됩니다.",
      en: "The question in one sentence, why it is tractable now (new data, new method, new instrument), the smallest experiment you could run in six months, what you learn if it fails, and which of their resources it needs. That last item is what makes it have to be here.",
    },
    trap: {
      ko: "5년치 로드맵을 통째로 가져오는 것. 범위가 클수록 실행 감각이 없어 보입니다. 반대로 교수의 최근 논문을 그대로 반복하겠다는 제안도 약합니다.",
      en: "Bringing a five-year roadmap. The bigger the scope, the less you look like someone who ships. Proposing a straight repeat of their latest paper is just as weak.",
    },
    probes: [
      { ko: "6개월 뒤 결과가 음성이면 그다음은요?", en: "If the six-month result is negative, what then?" },
      { ko: "그 실험에 필요한 데이터는 어디서 구합니까?", en: "Where would the data for that come from?" },
    ],
  },
  {
    id: "r-vision-02",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "본인 분야에서 중요한데 아무도 하지 않고 있는 질문이 있다면 무엇인가요?",
      en: "What is a question in your field that you think is important and nobody is working on?",
    },
    asks: {
      ko: "분야 전체의 지형을 보고 있는지, 아니면 자기 프로젝트 주변만 보고 있는지. 취향과 판단력을 보는 질문입니다.",
      en: "Whether you see the shape of the field or only the ground around your own project. It is a question about taste and judgment.",
    },
    frame: {
      ko: "질문 하나를 고르고, 왜 아무도 안 하는지 이유를 댑니다(측정이 어렵다, 데이터가 없다, 보상 구조가 없다, 두 분야 사이에 끼어 있습니다). 이유를 댈 수 있으면 그게 분야를 안다는 증거입니다. 그리고 그 장벽 중 하나가 최근 낮아졌다면 거기가 기회입니다.",
      en: "Pick one and say why nobody does it: hard to measure, no data, no incentive, it falls between two fields. Being able to name the reason is the evidence that you know the field. If one of those barriers has recently dropped, that is the opening.",
    },
    trap: {
      ko: "실제로는 수백 편이 나와 있는 주제를 고르는 것. 말하기 전에 최근 2년치 학회 프로시딩을 한 번 훑어 두는 게 안전합니다.",
      en: "Picking something that in fact has hundreds of papers. Skim the last two years of the main venues before you commit to an answer.",
    },
  },
  {
    id: "r-vision-03",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "vision",
    diff: 3,
    q: {
      ko: "본인 기준으로, 어떤 박사과정이 실패한 박사과정인가요?",
      en: "What would make your PhD a failure, in your own judgment?",
    },
    asks: {
      ko: "성공의 정의를 외부에서 빌려 왔는지 스스로 세웠는지. 그리고 압박 질문을 받았을 때 생각하는 모습을 보여 줄 수 있는지.",
      en: "Whether your definition of success is borrowed or your own, and whether you can think out loud under a question with no safe answer.",
    },
    frame: {
      ko: "논문 수 같은 지표 대신 과정에 대한 기준을 댑니다. '5년 뒤에도 내 문제를 스스로 못 고르고 있다면 실패' 같은 식. 그리고 그걸 막기 위해 지금 무엇을 하고 있는지 한 줄 붙입니다.",
      en: "Give a criterion about the process rather than a count of papers. Something like: a failure is still not being able to choose my own problems after five years. Then add one line on what you are doing now to avoid it.",
    },
    trap: {
      ko: "'졸업을 못 하는 것'이라고 답하는 것. 틀린 말은 아니지만 아무것도 말하지 않은 답입니다.",
      en: "Answering not graduating. Not wrong, but it says nothing.",
    },
  },
  {
    id: "r-vision-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "vision",
    diff: 1,
    q: {
      ko: "졸업하고 5년 뒤에 무엇을 하고 있고 싶나요?",
      en: "What do you want to be doing five years after you finish?",
    },
    asks: {
      ko: "진로를 생각해 본 적 있는지. 교수는 자기 연구실 졸업생 경로와 맞는지를 보고, 기업은 이 사람이 금방 떠날지를 봅니다.",
      en: "Whether you have thought about it at all. Faculty check the fit with where their students go; companies check whether you will leave in a year.",
    },
    frame: {
      ko: "방향 하나를 고르되 문을 닫지 않습니다. '학계를 1순위로 보고 있고, 그래서 지금은 ○○ 능력을 쌓고 싶습니다. 산업계 리서치도 같은 능력이 쓰이는 길이라고 봅니다' 정도. 중요한 건 그 목표가 지금 하는 일과 이어져 보이는 것입니다.",
      en: "Commit to a direction without closing doors. Academia is my first choice, which is why I want to build X; industry research uses the same ability. What matters is that the goal connects to what you are doing now.",
    },
    trap: {
      ko: "교수 면접에서 '잘 모르겠습니다'와 '무조건 교수가 되겠습니다' 둘 다 약합니다. 전자는 생각이 없고, 후자는 그 연구실 졸업생의 70%가 산업계로 갈 때 조사를 안 한 티가 납니다.",
      en: "In a faculty interview, both I am not sure and definitely a professor land badly. The first shows no thought; the second shows you did not check that seventy percent of their students go to industry.",
    },
  },
  {
    id: "r-crit-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "critique",
    diff: 2,
    q: {
      ko: "최근에 인상 깊게 읽은 논문을 하나 고르고, 본인이라면 무엇을 다르게 했을지 말해 주세요.",
      en: "Pick a recent paper you admire. What would you have done differently?",
    },
    asks: {
      ko: "논문을 소비만 하는지 평가하면서 읽는지. 박사과정은 결국 남의 결과를 의심하는 훈련이라, 이게 안 되면 준비가 덜 된 것으로 봅니다.",
      en: "Whether you read papers as a consumer or as a referee. A PhD is training in doubting other people's results, so weakness here reads as not ready.",
    },
    frame: {
      ko: "먼저 그 논문의 핵심 주장과 그게 왜 좋은지를 30초로 요약합니다(칭찬을 건너뛰면 트집으로 들립니다). 그다음 비판 하나를 고르되, 저자가 못 본 게 아니라 '다른 선택을 했다'는 각도로 말합니다. 마지막으로 내 비판을 검증할 실험을 제안합니다.",
      en: "Summarise the claim and why it is good in thirty seconds first, or the critique sounds like nitpicking. Then raise one objection, framed as a different choice rather than an oversight. Finish with the experiment that would settle it.",
    },
    trap: {
      ko: "'실험이 더 있었으면 좋겠다'처럼 아무 논문에나 쓸 수 있는 비판. 그리고 그 논문을 실제로는 초록만 읽고 온 경우, 꼬리질문 두 개면 드러납니다.",
      en: "A critique that would fit any paper, like it needed more experiments. And if you only read the abstract, two follow-ups will show it.",
    },
    probes: [
      { ko: "그 비판을 검증하려면 어떤 실험을 하겠습니까?", en: "What experiment would test that objection?" },
      { ko: "저자들은 왜 그 선택을 했을까요?", en: "Why do you think the authors made that choice?" },
    ],
  },
  {
    id: "r-crit-02",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "제 논문 중 읽어본 게 있나요? 무엇이 문제라고 생각했나요?",
      en: "Tell me about a paper of mine you have read. What is wrong with it?",
    },
    asks: {
      ko: "조사를 했는지, 그리고 권위 앞에서 솔직할 수 있는지. 이 질문은 칭찬을 듣고 싶어서 하는 게 아닙니다. 교수 본인이 그 논문의 약점을 제일 잘 압니다.",
      en: "Whether you did the reading, and whether you can be honest in front of authority. They are not fishing for praise; they know the weak spots better than you do.",
    },
    frame: {
      ko: "논문 제목과 핵심 기여를 정확히 말해서 읽었다는 걸 먼저 증명합니다. 그다음 한계를 하나 고르는데, 보통 저자들이 Limitations에 이미 적어 둔 것을 골라 거기서 한 걸음 더 나가는 게 안전하면서도 성의 있습니다. '여기서 ○○을 어떻게 다루실 계획인지 궁금했습니다'로 질문으로 전환해도 좋습니다.",
      en: "Prove you read it by naming the title and the actual contribution. Then pick one limitation; the safest honest move is to take something from their own limitations section and go one step further. Turning it into a question works well: I was curious how you plan to handle X.",
    },
    trap: {
      ko: "준비 없이 '다 좋았습니다'로 넘기는 것. 그리고 읽지 않은 논문을 읽은 척하는 것. 후자는 거의 반드시 들킵니다.",
      en: "Getting through it with it was all great, or pretending to have read something you have not. The second is almost always caught.",
    },
  },
  {
    id: "r-crit-03",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "리뷰어가 '당신의 주요 결과는 평가 설정이 만들어 낸 착시일 뿐'이라고 말합니다. 방어해 보세요.",
      en: "A reviewer says your main result is just an artifact of your evaluation setup. Defend it.",
    },
    asks: {
      ko: "압박 속에서 논리를 유지할 수 있는지. 그리고 방어와 고집을 구분할 줄 아는지. 미국 박사 면접에서 이 패턴은 거의 반드시 한 번 나옵니다.",
      en: "Whether you keep your reasoning under pressure, and whether you can tell defending from digging in. Some version of this shows up in almost every US interview.",
    },
    frame: {
      ko: "먼저 지적이 성립할 조건을 인정합니다. '그 지적이 맞으려면 ○○이 참이어야 합니다.' 그다음 그게 거짓임을 보여 주는 증거를 댑니다(다른 데이터셋, 어블레이션, 랜덤 시드 분산, 음성 대조군). 증거가 없으면 없다고 말하고 어떤 실험으로 가릴 수 있는지 말합니다.",
      en: "Grant the condition under which the objection holds: for that to be true, X would have to be the case. Then give the evidence that it is not (a second dataset, an ablation, seed variance, a negative control). If you do not have it, say so and name the experiment that would settle it.",
    },
    trap: {
      ko: "곧바로 사과하며 물러서거나, 반대로 방어적으로 같은 말을 반복하는 것. 둘 다 '같이 일하기 힘든 사람'으로 읽힙니다.",
      en: "Folding immediately, or repeating yourself defensively. Both read as hard to work with.",
    },
    probes: [
      { ko: "그 어블레이션 결과 숫자를 기억하나요?", en: "Do you remember the numbers from that ablation?" },
    ],
  },
  {
    id: "r-crit-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "critique",
    diff: 2,
    q: {
      ko: "본인 분야에서 사람들이 과대평가하고 있다고 생각하는 것이 있나요?",
      en: "What is something your field is currently overrating?",
    },
    asks: {
      ko: "유행과 실체를 구분하는 판단력. 독립적인 의견이 있는 사람인지 보는 자리입니다.",
      en: "Whether you can tell fashion from substance, and whether you have an opinion of your own.",
    },
    frame: {
      ko: "대상을 하나 고르고, 그게 왜 유용한지 먼저 인정합니다. 그다음 과대평가의 구체적 증거를 댑니다(벤치마크 포화, 재현 실패, 평가 누수, 비용 대비 효과). 마지막에 '그래서 나는 대신 ○○을 본다'로 대안을 제시하면 투덜거림이 아니라 취향이 됩니다.",
      en: "Pick one, concede what it is genuinely good for, then give concrete evidence of the overrating: a saturated benchmark, failed replications, evaluation leakage, cost versus effect. End with what you watch instead, so it reads as taste rather than complaint.",
    },
    trap: {
      ko: "면접관의 주력 분야를 모르고 그걸 고르는 것. 사전 조사가 안 됐으면 범위가 넓은 대상을 고르는 편이 안전합니다.",
      en: "Picking the interviewer's own area without knowing it. If you did not check, choose something broad.",
    },
  },
  {
    id: "r-crit-05",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "본인 결과를 재현하려는 사람이 실패했습니다. 가장 먼저 무엇을 확인하라고 하겠습니까?",
      en: "Someone fails to reproduce your result. What do you tell them to check first?",
    },
    asks: {
      ko: "자기 파이프라인의 취약한 지점을 알고 있는지. 재현성을 추상적인 미덕이 아니라 구체적 작업으로 이해하는지 봅니다.",
      en: "Whether you know where your own pipeline is fragile, and whether reproducibility is a concrete task to you rather than a slogan.",
    },
    frame: {
      ko: "내 파이프라인에서 결과가 가장 크게 흔들리는 요소를 순서대로 댑니다. 보통 데이터 분할 방식, 전처리 순서, 시드와 분산, 라이브러리 버전, 평가 지표 정의. 그리고 '우리 레포에 ○○을 고정해 두었다'처럼 실제 조치를 붙입니다.",
      en: "List the factors that move your numbers most, in order: the split, the order of preprocessing, seeds and variance, library versions, the exact metric definition. Then name what you actually pinned in the repo.",
    },
    trap: {
      ko: "'코드 그대로 돌리면 됩니다'라고 답하는 것. 어디가 약한지 모른다는 뜻으로 들립니다.",
      en: "Answering that they should just run the code. It says you do not know where it is fragile.",
    },
  },
  {
    id: "r-vision-05",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "본인 연구 분야가 5년 뒤에 어떻게 달라져 있을 것 같나요?",
      en: "How do you think your area will look five years from now?",
    },
    asks: {
      ko: "지금 흐름을 읽고 있는지. 구체적인 예측을 내놓을 수 있으면 분야를 능동적으로 따라가고 있다는 신호입니다.",
      en: "Whether you are reading the current trajectory. A concrete prediction signals that you follow the field actively.",
    },
    frame: {
      ko: "예측 하나를 고르고 근거가 되는 변화를 댑니다(비용 곡선, 데이터 접근성, 규제, 하드웨어, 인접 분야의 돌파). 그리고 그 예측이 틀렸다는 걸 무엇으로 알 수 있을지 한 줄. 반증 조건을 말하면 예측이 갑자기 진지해집니다.",
      en: "Make one prediction and name the change driving it: a cost curve, data access, regulation, hardware, a breakthrough next door. Then add one line on what would tell you the prediction was wrong. Naming a falsifier makes it serious.",
    },
    trap: {
      ko: "'AI가 모든 걸 바꿀 것'류의 답. 아무 내용이 없고, 그 방에 있는 사람들은 그걸 매일 듣습니다.",
      en: "Some version of AI will change everything. It carries no information, and everyone in that room hears it daily.",
    },
  },
];
