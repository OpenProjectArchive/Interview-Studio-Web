import type { Question } from "../types";

/** 연구 쪽 2차분. 더 깊이 들어가거나, 면접 후반에 나오는 질문들. */
export const RESEARCH2_QUESTIONS: Question[] = [
  {
    id: "r2-01",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 1,
    q: {
      ko: "본인 대표 논문에서 독자가 가져가야 할 한 문장은 무엇인가요?",
      en: "What is the one sentence a reader should take away from your best paper?",
    },
    asks: {
      ko: "자기 연구를 한 문장으로 압축할 수 있는지. 압축이 안 되면 보통 아직 주장이 정리되지 않은 것입니다.",
      en: "Whether you can compress your work into one sentence. If you cannot, the claim is usually not settled yet.",
    },
    frame: {
      ko: "'X 조건에서 Y를 하면 Z가 된다'는 꼴로 만듭니다. 방법 이름이 아니라 주장이어야 합니다. 그 한 문장을 말한 뒤 2초 쉬고, 상대가 되물으면 그때 근거를 댑니다.",
      en: "Shape it as: under X, doing Y gives Z. It must be a claim, not the name of a method. Say the sentence, pause for two seconds, and give the evidence only when they ask.",
    },
    trap: {
      ko: "'우리는 새로운 모델을 제안했다'. 그건 한 일이지 알아낸 것이 아닙니다.",
      en: "We proposed a new model. That is what you did, not what you learned.",
    },
  },
  {
    id: "r2-02",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "결국 잘 안 된 프로젝트가 있나요? 그 시간을 어떻게 썼나요?",
      en: "Tell me about a project that did not work out. What did you do with that time?",
    },
    asks: {
      ko: "실패를 자산으로 바꿀 줄 아는지. 박사과정의 절반은 안 되는 일이라, 이걸 못 다루는 사람은 오래 못 갑니다.",
      en: "Whether you convert failure into something. Half of a PhD does not work, and people who cannot handle that do not last.",
    },
    frame: {
      ko: "왜 될 것 같았는지 → 어디서 막혔는지 → 얼마 만에 접기로 했고 그 판단 기준이 무엇이었는지 → 그 과정에서 남은 것(도구, 데이터, 다음 질문, 안 되는 방향에 대한 지식). 접는 결정을 스스로 했다는 점이 핵심입니다.",
      en: "Why it looked promising, where it stalled, how long before you stopped and on what criterion, and what survived: a tool, a dataset, the next question, knowledge of a dead end. That you made the call to stop is the point.",
    },
    probes: [{ ko: "더 일찍 접었어야 했나요?", en: "Should you have stopped sooner?" }],
  },
  {
    id: "r2-03",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "지금 연구 주제를 어떻게 고르게 됐나요?",
      en: "How did you come to choose your current research problem?",
    },
    asks: {
      ko: "문제를 고르는 감각. 주어진 것을 받은 사람인지, 고른 사람인지, 그리고 그 기준이 무엇인지.",
      en: "Your sense for choosing problems: whether it was handed to you or picked, and on what criteria.",
    },
    frame: {
      ko: "후보가 여러 개 있었다는 전제로 말합니다. 다른 후보를 하나 언급하고, 지금 것을 고른 이유를 대면 선택으로 들립니다. 기준은 보통 세 가집니다. 내가 할 수 있는가, 지금 풀릴 만한가, 풀리면 누가 쓰는가.",
      en: "Speak as though there were several candidates. Naming one you rejected and why makes it sound like a choice. The criteria are usually: can I do it, is it tractable now, who uses it if it works.",
    },
  },
  {
    id: "r2-04",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "가지고 있는 결과 중 가장 흥미로운 음성 결과는 무엇인가요?",
      en: "What is the most interesting negative result you have?",
    },
    asks: {
      ko: "결과를 성공과 실패로만 나누는지, 정보량으로 보는지. 좋은 연구자는 음성 결과를 기억하고 설명할 수 있습니다.",
      en: "Whether you sort results into success and failure, or by how much they tell you. Good researchers remember their negative results and can explain them.",
    },
    frame: {
      ko: "예상했던 것 → 안 나온 것 → 그게 왜 흥미로운지(어떤 가설을 죽였는지, 어떤 통념과 어긋나는지) → 그 뒤로 내 접근을 어떻게 바꿨는지. '실험이 실패했다'와 '가설이 기각됐다'를 구분해서 말하면 좋습니다.",
      en: "What you expected, what did not happen, why that is interesting (which hypothesis it killed, which common belief it cuts against), and how it changed your approach. Distinguish an experiment that failed from a hypothesis that was rejected.",
    },
  },
  {
    id: "r2-05",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "story",
    diff: 3,
    q: {
      ko: "지난 1년 동안 코딩, 읽기, 쓰기, 생각하기에 각각 시간을 얼마나 썼나요?",
      en: "How much of your time last year went to coding, reading, writing, and thinking?",
    },
    asks: {
      ko: "자기 작업 방식을 관찰해 본 적이 있는지. 그리고 쓰기와 읽기를 연구의 일부로 보는지, 잡무로 보는지.",
      en: "Whether you have ever observed how you work, and whether you count reading and writing as research rather than overhead.",
    },
    frame: {
      ko: "대략의 비율을 솔직하게 말하고, 그 배분이 적절했는지 평가합니다. '코딩 60%는 너무 많았고, 쓰기를 마지막에 몰아서 한 게 실수였다' 같은 자기 평가가 좋은 답입니다. 바꾼 점이 있으면 덧붙입니다.",
      en: "Give rough proportions honestly, then judge them. Sixty percent coding was too much, and saving the writing until the end was a mistake is a good answer. Add what you changed.",
    },
    trap: {
      ko: "전부 균등하게 썼다고 말하는 것. 아무도 그렇게 일하지 않습니다.",
      en: "Claiming it was evenly split. Nobody works that way.",
    },
  },
  {
    id: "r2-06",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "본인 기술 중 전혀 다른 문제로 옮겨갈 수 있는 것과 옮겨갈 수 없는 것은 무엇인가요?",
      en: "Which of your skills would transfer to a completely different problem, and which would not?",
    },
    asks: {
      ko: "자기 능력을 분야가 아니라 능력 단위로 볼 수 있는지. 전직이나 분야 전환을 할 때 가장 중요한 질문입니다.",
      en: "Whether you see your abilities as abilities rather than as a field. It is the question that matters most when you change areas.",
    },
    frame: {
      ko: "옮겨가는 것: 문제를 측정 가능하게 만드는 능력, 실험 설계, 데이터 위생, 글쓰기. 안 옮겨가는 것: 특정 장비 조작, 그 분야의 선행연구 지식, 특정 도구 숙련. 후자를 솔직히 인정하고 얼마나 걸릴지 추정치를 붙이면 신뢰가 갑니다.",
      en: "Transfers: turning a problem into something measurable, experimental design, data hygiene, writing. Does not transfer: operating a particular instrument, the literature of that field, fluency in one toolchain. Admitting the second honestly, with an estimate of how long it would take, reads as trustworthy.",
    },
  },
  {
    id: "r2-07",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "계산 자원과 데이터가 공짜라면 무엇을 하겠습니까?",
      en: "What would you work on if compute and data were free?",
    },
    asks: {
      ko: "제약이 없을 때 무엇을 원하는지. 이 답이 지금 하는 일과 완전히 다르면, 지금 일을 왜 하는지 설명해야 합니다.",
      en: "What you want when nothing is in the way. If the answer is far from what you do now, you need to explain why you do what you do.",
    },
    frame: {
      ko: "구체적인 실험 하나를 댑니다. 그리고 '지금 그걸 못 하는 이유는 자원이 아니라 ○○이다'처럼, 사실은 자원 문제가 아니었다는 통찰로 넘어가면 답이 깊어집니다. 대부분의 막힌 문제는 돈이 아니라 측정이나 개념의 문제입니다.",
      en: "Name one concrete experiment. Then deepen it: the reason I cannot do it now is not resources but X. Most stuck problems are stuck on measurement or on a concept, not on money.",
    },
  },
  {
    id: "r2-08",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "vision",
    diff: 3,
    q: {
      ko: "다른 분야에서 가져오고 싶은 방법론이 있나요?",
      en: "Name a method from another field you would import into yours.",
    },
    asks: {
      ko: "자기 분야 밖을 읽는지. 좋은 답은 거의 항상 분야 간 경계에서 나오고, 면접관은 그 신호를 찾습니다.",
      en: "Whether you read outside your own field. The good answers almost always sit at a boundary, and interviewers look for that signal.",
    },
    frame: {
      ko: "방법 하나 + 원래 분야에서 그게 무엇을 해결했는지 + 내 분야의 어떤 문제가 구조적으로 같은지 + 그대로 가져오면 깨지는 가정 하나. 마지막 항목이 없으면 유행어를 옮긴 것처럼 들립니다.",
      en: "One method, what it solved where it came from, which problem in your field has the same structure, and one assumption that breaks if you import it directly. Without the last part it sounds like borrowing a buzzword.",
    },
  },
  {
    id: "r2-09",
    track: ["phd"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "vision",
    diff: 3,
    q: {
      ko: "본인의 주요 가설을 뒤집을 수 있는 가장 작은 실험은 무엇인가요?",
      en: "What is the smallest experiment that would change your mind about your main hypothesis?",
    },
    asks: {
      ko: "자기 주장을 반증 가능한 형태로 들고 있는지. 이 질문에 답하지 못하면 가설이 아니라 믿음입니다.",
      en: "Whether your claim is held in a falsifiable form. If you cannot answer, it is a belief rather than a hypothesis.",
    },
    frame: {
      ko: "실험을 구체적으로 설계해서 말합니다. 조건, 측정할 양, 어떤 값이 나오면 내가 틀린 것인지. 숫자로 선을 긋는 게 핵심입니다. '효과가 없으면'이 아니라 '효과 크기가 0.1 아래면'이라고 말해야 합니다.",
      en: "Design it out loud: the condition, the quantity you measure, and what value would mean you are wrong. Drawing the line numerically is the point. Not if there is no effect but if the effect size is below 0.1.",
    },
  },
  {
    id: "r2-10",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "vision",
    diff: 2,
    q: {
      ko: "본인 분야가 평가에 대해 잘못 생각하고 있는 점이 있나요?",
      en: "What does your field get wrong about evaluation?",
    },
    asks: {
      ko: "방법보다 측정을 먼저 의심하는 사람인지. 평가 설계를 할 줄 아는 사람은 어디서나 귀합니다.",
      en: "Whether you doubt the measurement before the method. People who can design evaluations are scarce everywhere.",
    },
    frame: {
      ko: "구체적 관행 하나를 집습니다. 단일 지표 보고, 테스트셋 재사용, 베이스라인 미튜닝, 사람 평가의 일치도 미보고, 비용을 무시한 성능 비교. 그리고 내가 실제로 다르게 한 사례를 하나 붙입니다.",
      en: "Pick one concrete practice: reporting a single number, reusing the test set, untuned baselines, human evaluation without agreement statistics, comparing performance while ignoring cost. Then give one case where you did it differently.",
    },
  },
  {
    id: "r2-11",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "vision",
    diff: 3,
    q: {
      ko: "앞으로 10년, 한 방향에 걸어야 한다면 어디에 걸겠습니까? 그리고 그에 대한 가장 강한 반론은?",
      en: "If you had to bet on one direction for the next decade, what is it, and what is the strongest argument against it?",
    },
    asks: {
      ko: "확신과 자기 비판을 동시에 들고 있을 수 있는지. 반론을 더 잘 말하는 사람이 보통 더 깊이 생각한 사람입니다.",
      en: "Whether you can hold conviction and self-criticism at once. The person who states the counterargument better has usually thought harder.",
    },
    frame: {
      ko: "베팅을 한 문장으로, 근거는 두 개까지. 그다음 반론을 '내가 이 베팅을 할 때 가장 불안한 지점'으로 솔직하게 말합니다. 반론을 약하게 만들어서 받아치면 금방 들킵니다.",
      en: "The bet in one sentence, at most two reasons. Then give the counterargument as the thing that actually worries you about the bet. Building a weak version of it to knock down is obvious from the outside.",
    },
  },
  {
    id: "r2-12",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "critique",
    diff: 2,
    q: {
      ko: "두 번 읽을 가치가 있는 논문은 무엇이 다른가요?",
      en: "What makes a paper worth reading twice?",
    },
    asks: {
      ko: "읽기에 기준이 있는지. 이 답은 그 사람이 무엇을 좋은 연구로 보는지를 그대로 드러냅니다.",
      en: "Whether you have a standard for reading. The answer reveals exactly what you consider good work.",
    },
    frame: {
      ko: "기준 두세 개를 대고 각각에 예를 붙입니다. 문제 설정이 바뀌었는가, 결과가 나를 놀라게 했는가, 방법이 다른 문제로 옮겨가는가, 반증 조건을 스스로 적어 두었는가. 마지막 항목을 드는 사람은 드물고 인상에 남습니다.",
      en: "Give two or three criteria with an example each: it reframed the problem, the result surprised me, the method travels to other problems, the authors wrote down what would refute them. Few people name the last one, and it sticks.",
    },
  },
  {
    id: "r2-13",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "critique",
    diff: 2,
    q: {
      ko: "동의하지 않는 논문은 어떻게 읽나요?",
      en: "How do you read a paper you disagree with?",
    },
    asks: {
      ko: "반대 의견을 다루는 절차가 있는지. 연구실에서 매일 일어나는 일이라, 여기에 방법이 있는 사람은 같이 일하기 좋습니다.",
      en: "Whether you have a procedure for disagreement. It happens daily in a lab, so having a method makes you good to work with.",
    },
    frame: {
      ko: "순서를 말합니다. 저자의 주장을 내 말로 다시 쓰기(저자가 동의할 만큼 정확하게) → 내가 반대하는 지점이 가정인지 증거인지 해석인지 분류 → 그 지점만 공격 → 내가 틀렸다면 무엇이 보여야 하는지 적어 두기. 마지막 단계가 연구자와 트집쟁이를 가릅니다.",
      en: "Give the order: restate their claim in your own words, accurately enough that they would agree; classify whether your objection is to an assumption, the evidence, or the interpretation; attack only that; and write down what you would have to see to be wrong. That last step separates a researcher from a complainer.",
    },
  },
  {
    id: "r2-14",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "상대가 불공정하다고 생각되는 베이스라인을 제시합니다. 어떻게 반박하겠습니까?",
      en: "Someone proposes a baseline you think is unfair. How do you argue?",
    },
    asks: {
      ko: "비교의 공정함을 정의할 수 있는지. 그리고 그걸 감정 없이 논증할 수 있는지.",
      en: "Whether you can define what makes a comparison fair, and argue it without heat.",
    },
    frame: {
      ko: "공정함의 축을 먼저 세웁니다. 같은 데이터, 같은 전처리, 같은 하이퍼파라미터 탐색 예산, 같은 계산량, 같은 평가 지표. 그중 어느 축이 어긋나는지 지목하고, 그 축을 맞춘 실험을 제안합니다. '불공정하다'가 아니라 '이 축이 다릅니다'로 말하면 논쟁이 아니라 설계가 됩니다.",
      en: "Set the axes of fairness first: same data, same preprocessing, same hyperparameter search budget, same compute, same metric. Point at which axis is off and propose the experiment that aligns it. Saying this axis differs rather than that is unfair turns an argument into a design.",
    },
  },
  {
    id: "r2-15",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "본인이 리뷰어 2번이라면 본인의 최근 논문에 무엇을 묻겠습니까?",
      en: "If you were reviewer two on your own last paper, what would you ask?",
    },
    asks: {
      ko: "자기 결과를 바깥에서 볼 수 있는지. 이 능력이 있는 사람은 지도 비용이 훨씬 적게 듭니다.",
      en: "Whether you can look at your own result from outside. People who can cost far less to supervise.",
    },
    frame: {
      ko: "실제 리뷰어 어조로 질문 두세 개를 던집니다. 한 개는 방법, 한 개는 평가, 한 개는 주장 범위에 대한 것으로 나누면 균형이 좋습니다. 그리고 각 질문에 지금은 어떻게 답할 수 있는지 한 줄씩.",
      en: "Pose two or three questions in a real reviewer's voice, one on method, one on evaluation, one on the scope of the claim. Then one line each on how you would answer them now.",
    },
  },
  {
    id: "r2-16",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "critique",
    diff: 3,
    q: {
      ko: "본인 분야의 유명한 결과가 재현에 실패했습니다. 무엇을 결론 내리겠습니까?",
      en: "A well-known result in your area failed to replicate. What do you conclude?",
    },
    asks: {
      ko: "재현 실패를 어떻게 해석하는지. 성급하게 '거짓이었다'로 가는지, 아니면 조건을 따지는지.",
      en: "How you interpret a replication failure: whether you jump to it was false, or examine the conditions.",
    },
    frame: {
      ko: "가능한 설명을 나열합니다. 원래 효과가 과대추정이었다, 조건이 달랐다(모집단, 장비, 구현), 재현 쪽의 검정력이 부족하다, 효과가 맥락 의존적입니다. 그다음 이 중 무엇인지 가릴 방법을 제안합니다. 결론을 유보하는 것이 이 질문에서는 정답에 가깝습니다.",
      en: "List the possible explanations: the original was overestimated, the conditions differed (population, instrument, implementation), the replication was underpowered, the effect is context-dependent. Then propose how to tell them apart. Withholding the verdict is close to the right answer here.",
    },
  },
  {
    id: "r2-17",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "시드나 피험자를 몇 개 써야 하는지 어떻게 정하나요?",
      en: "How do you decide how many seeds or subjects you need?",
    },
    asks: {
      ko: "검정력이라는 개념을 실제로 쓰는지. 많은 지원자가 '관례상 10개'로 답하고, 거기서 끝납니다.",
      en: "Whether you actually use the idea of power. Many candidates answer ten, because that is what people do, and stop.",
    },
    frame: {
      ko: "검출하고 싶은 최소 효과 크기를 먼저 정한다고 말합니다. 그다음 예비 데이터나 선행연구에서 분산을 추정하고, 원하는 검정력에서 필요한 n을 역산합니다. 예산이 모자라면 설계를 바꿉니다(피험자 내 설계, 반복 측정, 더 민감한 지표). 마지막에 '사후 검정력 계산은 의미가 없다'는 점을 덧붙이면 제대로 아는 사람으로 읽힙니다.",
      en: "Say you start from the smallest effect worth detecting, estimate the variance from pilot data or prior work, and solve for the n that gives the power you want. If the budget is short, change the design: within-subject, repeated measures, a more sensitive measure. Adding that post-hoc power analysis is uninformative marks you as someone who knows this properly.",
    },
  },
  {
    id: "r2-18",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "통제해야 했던 교란 변수가 있었나요? 어떻게 통제했나요?",
      en: "What is a confound you had to control for, and how did you do it?",
    },
    asks: {
      ko: "인과를 주장할 때 무엇이 필요한지 아는지. 그리고 실제 데이터에서 그걸 해 봤는지.",
      en: "Whether you know what a causal claim requires, and whether you have done it in real data.",
    },
    frame: {
      ko: "구체적인 변수 하나를 듭니다. 그다음 통제 방법을 설계 단계와 분석 단계로 나눕니다. 설계: 무작위 배정, 균형 맞추기, 피험자 내 설계. 분석: 공변량 투입, 층화, 매칭. 그리고 '통제하지 못한 것은 무엇이고 그게 결론을 얼마나 흔드는지'까지 말하면 완성됩니다.",
      en: "Name one concrete variable, then split the controls into design and analysis. Design: randomisation, matching, a within-subject structure. Analysis: covariates, stratification, matching. Finish with what you could not control and how much it moves the conclusion.",
    },
  },
  {
    id: "r2-19",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "p값은 정확히 무엇을 알려 주나요?",
      en: "What does a p-value actually tell you?",
    },
    asks: {
      ko: "통계를 의례로 쓰는지 도구로 쓰는지. 분야를 가리지 않고 나오고, 정확히 답하는 사람이 생각보다 적습니다.",
      en: "Whether statistics is a ritual or a tool for you. It comes up in every field and fewer people answer it correctly than you would expect.",
    },
    frame: {
      ko: "귀무가설이 참이라고 가정했을 때, 지금 관측한 것만큼 또는 그보다 극단적인 결과가 나올 확률입니다. 그러니까 가설이 참일 확률도 아니고, 효과가 클 확률도 아닙니다. 이어서 무엇을 더 봐야 하는지 말합니다. 효과 크기, 신뢰구간, 사전 확률, 다중 비교. '유의하지 않다'가 '효과가 없다'가 아니라는 점도 짚습니다.",
      en: "It is the probability of data at least as extreme as what you saw, assuming the null is true. So it is not the probability that the hypothesis is true, nor that the effect is large. Then say what else to look at: effect size, intervals, the prior, multiplicity. And that not significant does not mean no effect.",
    },
  },
  {
    id: "r2-20",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "상관만으로 충분한 경우는 언제인가요?",
      en: "When is a correlation enough?",
    },
    asks: {
      ko: "'상관은 인과가 아니다'를 외운 사람과, 언제 상관으로 충분한지 판단할 수 있는 사람을 가릅니다.",
      en: "It separates people who memorised correlation is not causation from people who can judge when correlation suffices.",
    },
    frame: {
      ko: "목적이 예측이냐 개입이냐로 나눕니다. 분포가 안정적이고 개입할 생각이 없다면 상관만으로 충분합니다. 그 변수를 바꿔서 결과를 바꾸려는 순간부터는 인과가 필요합니다. 그리고 상관으로 충분하던 시스템이 언제 깨지는지도 말합니다. 바로 그 예측을 보고 사람들이 행동을 바꿀 때.",
      en: "Split it by purpose: prediction or intervention. If the distribution is stable and you will not intervene, correlation is enough. The moment you want to change the variable to change the outcome, you need causation. Then say when a correlational system breaks: as soon as people change their behaviour because of the prediction.",
    },
  },
  {
    id: "r2-21",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "지도교수에게서 이전에 받지 못했던 것 중 꼭 필요한 것은 무엇인가요?",
      en: "What do you need from an advisor that you did not get before?",
    },
    asks: {
      ko: "자기에게 필요한 환경을 아는지. 그리고 전 지도교수를 어떻게 말하는지.",
      en: "Whether you know what environment you need, and how you talk about your previous advisor.",
    },
    frame: {
      ko: "필요한 것을 긍정형으로 말합니다. '초기 단계에서 방향을 같이 좁혀 주는 대화가 더 있으면 좋겠다' 같은 식. 전 지도교수를 탓하지 않고 '그 환경은 독립성을 길러 줬고, 다음 단계에는 다른 것이 필요하다'로 연결합니다.",
      en: "State the need positively: more conversations that narrow the direction with me early on. Do not blame the previous advisor; frame it as that environment built independence, and the next stage needs something else.",
    },
    trap: {
      ko: "전 지도교수에 대한 불만으로 답을 채우는 것. 면접관은 그 자리에 자기 이름을 넣어 봅니다.",
      en: "Filling the answer with grievances. The interviewer substitutes their own name into the story.",
    },
  },
  {
    id: "r2-22",
    track: ["phd", "job"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 2,
    q: {
      ko: "방에서 가장 경험이 적은 사람이 되는 상황을 어떻게 다루겠습니까?",
      en: "How will you handle being the least experienced person in the room?",
    },
    asks: {
      ko: "모르는 상태를 견디고 질문할 수 있는지. 유학 초기에 실제로 매일 일어나는 일입니다.",
      en: "Whether you can sit in not knowing and ask. It happens daily in the first year abroad.",
    },
    frame: {
      ko: "실제 사례를 듭니다. 모르는 것을 그 자리에서 물었던 경험, 또는 미팅 후에 따로 정리해서 따라잡은 방법. '질문하는 것이 시간을 아낀다'는 태도를 보이되, 매번 묻기 전에 15분은 스스로 찾아본다는 식의 기준을 덧붙이면 균형이 맞습니다.",
      en: "Give a real case: a time you asked in the room, or how you caught up afterwards. Show that asking saves time, balanced by a rule such as spending fifteen minutes finding out yourself first.",
    },
  },
  {
    id: "r2-23",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "fit",
    diff: 3,
    q: {
      ko: "여기 두 교수가 모두 당신을 원한다면 어떻게 고르겠습니까?",
      en: "If two faculty here both wanted you, how would you choose?",
    },
    asks: {
      ko: "선택 기준이 있는지. 그리고 그 기준을 상대 앞에서 말할 수 있을 만큼 정리됐는지.",
      en: "Whether you have criteria, and whether they are settled enough to say out loud in front of them.",
    },
    frame: {
      ko: "기준을 두세 개 세웁니다. 내가 배우고 싶은 능력이 어느 쪽에 있는지, 그 연구실 학생들의 진로가 내 방향과 맞는지, 지도 스타일이 나와 맞는지. 그리고 '결정 전에 두 연구실 학생들과 각각 이야기해 보겠다'고 말하면 실무적으로 들립니다.",
      en: "Set two or three criteria: which side has the skill I want to build, where their students end up relative to my direction, whether the supervision style fits me. Saying you would talk to students in both labs before deciding sounds practical.",
    },
  },
  {
    id: "r2-24",
    track: ["phd"],
    region: ["us"],
    field: ["any"],
    cat: "pressure",
    diff: 3,
    q: {
      ko: "무엇이 있으면 이 프로그램을 중간에 그만두겠습니까?",
      en: "What would make you leave the program?",
    },
    asks: {
      ko: "현실적으로 생각해 봤는지. 그리고 압박 질문에 방어적으로 굳지 않는지. 솔직한 답이 오히려 안정감을 줍니다.",
      en: "Whether you have thought realistically, and whether you stiffen under a hard question. An honest answer actually reassures.",
    },
    frame: {
      ko: "'그런 일은 없습니다'보다 조건을 말하는 쪽이 낫습니다. 예: 3년이 지나도 내 질문을 스스로 고르지 못하고 있다면, 또는 연구가 더 이상 내가 배우는 일이 아니게 된다면. 그리고 그 상황을 피하기 위해 중간에 무엇을 점검하겠다는 계획을 붙입니다.",
      en: "Better to name conditions than to say it would never happen: if after three years I still could not choose my own questions, or if the work stopped being something I learn from. Then add the checkpoint you would use to catch that early.",
    },
  },
  {
    id: "r2-25",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "story",
    diff: 2,
    q: {
      ko: "논문의 핵심 그림 하나를 골라서 설명해 보세요.",
      en: "Pick the main figure from your paper and walk me through it.",
    },
    asks: {
      ko: "결과를 시각적으로 설명할 수 있는지. 그리고 그 그림의 축과 오차가 무엇인지 정확히 아는지.",
      en: "Whether you can explain a result visually, and whether you know exactly what the axes and the error bars are.",
    },
    frame: {
      ko: "축부터 말합니다. 가로가 무엇이고 세로가 무엇이며 오차 막대가 무엇을 나타내는지(표준편차인지 표준오차인지 신뢰구간인지). 그다음 '이 그림에서 봐야 할 것은 여기 한 군데'라고 짚습니다. 마지막으로 이 그림이 반박하는 대안 설명을 하나 댑니다.",
      en: "Start with the axes: what is on each, and what the error bars are (standard deviation, standard error, or an interval). Then point at the one place in the figure that matters. Finish with the alternative explanation this figure rules out.",
    },
    trap: {
      ko: "오차 막대가 무엇인지 모르는 것. 이건 거의 반드시 꼬리질문으로 들어옵니다.",
      en: "Not knowing what the error bars are. That follow-up comes almost every time.",
    },
    probes: [{ ko: "그 오차 막대는 무엇인가요?", en: "What are those error bars?" }],
  },
  {
    id: "r2-26",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["any"],
    cat: "critique",
    diff: 2,
    q: {
      ko: "본인 결과를 설명하는 다른 가설은 무엇이 있고, 어떻게 배제했나요?",
      en: "What else could explain your result, and how did you rule it out?",
    },
    asks: {
      ko: "대안 설명을 스스로 세워 봤는지. 좋은 연구자는 리뷰어보다 먼저 자기 결과를 공격합니다.",
      en: "Whether you generated the alternatives yourself. Good researchers attack their own result before a reviewer does.",
    },
    frame: {
      ko: "대안을 두 개 이상 명시합니다. 흔한 것들: 데이터 누수, 선택 편향, 더 단순한 요인(샘플 수, 길이, 빈도), 평가 지표의 허점. 각각에 배제한 근거를 붙이고, 배제하지 못한 것은 솔직히 남겨 둡니다.",
      en: "Name at least two: leakage, selection bias, a simpler factor (sample size, length, frequency), a hole in the metric. Attach the evidence that rules each out, and leave the one you could not rule out standing, honestly.",
    },
  },
];
