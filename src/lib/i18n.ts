import type { Bilingual, Lang } from "../types";

export const pick = (b: Bilingual, lang: Lang): string => b[lang];

const DICT = {
  appName: { ko: "Interview Studio", en: "Interview Studio" },
  tagline: {
    ko: "미국 박사과정과 취업 면접을, 하루 몇 문항씩 쌓아서 준비합니다.",
    en: "Prepare for US PhD and job interviews a few questions a day.",
  },

  navHome: { ko: "홈", en: "Home" },
  navDrill: { ko: "오늘의 훈련", en: "Today" },
  navBank: { ko: "질문 은행", en: "Question bank" },
  navProgress: { ko: "기록", en: "Progress" },
  navJobs: { ko: "지원 현황", en: "Pipeline" },

  setupLabel: { ko: "설정", en: "Setup" },
  setupOpen: { ko: "펼치기", en: "Change" },
  catLabel: { ko: "카테고리", en: "Categories" },
  queueLabel: { ko: "대기열", en: "Queue" },
  totalLabel: { ko: "전체", en: "All" },
  viewLabel: { ko: "보기", en: "View" },
  trackLabel: { ko: "트랙", en: "Track" },
  trackPhd: { ko: "박사과정", en: "PhD" },
  trackJob: { ko: "취업", en: "Industry" },
  regionLabel: { ko: "면접 시장", en: "Market" },
  regionUs: { ko: "미국·해외", en: "US / global" },
  regionKr: { ko: "국내", en: "Korea" },
  fieldLabel: { ko: "분야", en: "Fields" },
  fieldMl: { ko: "ML · AI", en: "ML / AI" },
  fieldNeuro: { ko: "신경과학 · 생체신호", en: "Neuro / biosignals" },
  fieldCs: { ko: "CS 일반", en: "CS general" },
  fieldRobo: { ko: "로보틱스 · 제어", en: "Robotics / control" },
  fieldStats: { ko: "통계 · 바이오통계", en: "Statistics / biostatistics" },
  fieldMedai: { ko: "의료 AI · 임상", en: "Clinical AI" },
  fieldDs: { ko: "데이터 사이언스", en: "Data science" },
  fieldHci: { ko: "HCI · 사용자 연구", en: "HCI / user research" },
  fieldHw: { ko: "하드웨어 · 임베디드", en: "Hardware / embedded" },
  fieldAny: { ko: "분야 무관", en: "Field-agnostic" },
  goalLabel: { ko: "하루 분량", en: "Daily goal" },
  goalUnit: { ko: "문항", en: "questions" },

  // 훈련
  drillHeading: { ko: "오늘 할 것", en: "Today's set" },
  drillDone: { ko: "오늘 분량을 끝냈습니다", en: "Today's set is done" },
  drillDoneBody: {
    ko: "복습 예정 카드를 모두 비웠습니다. 더 하고 싶으면 아래에서 계속 뽑을 수 있습니다.",
    en: "Nothing is due right now. You can keep pulling questions below if you want more.",
  },
  drillMore: { ko: "추가로 더 뽑기", en: "Pull more questions" },
  drillEmpty: {
    ko: "선택한 조건에 맞는 질문이 없습니다. 위에서 분야나 트랙을 넓혀 보세요.",
    en: "No questions match this setup. Widen the track or fields above.",
  },
  ofTotal: { ko: "번째 / 전체", en: "of" },

  asksTitle: { ko: "면접관이 보는 것", en: "What they are checking" },
  frameTitle: { ko: "답변 뼈대", en: "How to frame it" },
  trapTitle: { ko: "주의해야 할 점", en: "Where people fall down" },
  probesTitle: { ko: "이어질 꼬리질문", en: "Likely follow-ups" },
  showHints: { ko: "힌트 보기", en: "Show the notes" },
  hideHints: { ko: "힌트 접기", en: "Hide the notes" },
  hintsLocked: {
    ko: "먼저 소리 내어 답해 보고 펼치세요. 미리 읽으면 훈련이 되지 않습니다.",
    en: "Answer out loud first, then open this. Reading it first turns practice into reading.",
  },

  notesLabel: { ko: "답변 메모", en: "Your answer" },
  notesPlaceholder: {
    ko: "소리 내어 답한 뒤, 핵심 뼈대만 적어 두세요. 다음 복습 때 이 메모가 먼저 보입니다.",
    en: "Answer out loud first, then write down the skeleton. You will see this note at the next review.",
  },
  lastNote: { ko: "지난 메모", en: "Last time" },

  gradePrompt: { ko: "방금 답변은 어땠나요?", en: "How did that answer go?" },
  gradeAgain: { ko: "다시", en: "Again" },
  gradeHard: { ko: "어려움", en: "Hard" },
  gradeGood: { ko: "괜찮음", en: "Good" },
  gradeEasy: { ko: "쉬움", en: "Easy" },
  gradeAgainHint: { ko: "막혔습니다. 오늘 다시", en: "Stalled. Again today" },
  gradeHardHint: { ko: "겨우 했습니다", en: "Got through it" },
  gradeGoodHint: { ko: "무리 없이 말했습니다", en: "Said it cleanly" },
  gradeEasyHint: { ko: "완전히 익었습니다", en: "Fully owned" },
  nextIn: { ko: "다음 복습", en: "Next review" },
  dayUnit: { ko: "일", en: "d" },

  speak: { ko: "질문 읽어 주기", en: "Read it aloud" },
  speaking: { ko: "읽는 중", en: "Reading" },
  feedback: { ko: "Claude 피드백", en: "Ask Claude" },
  feedbackRunning: { ko: "검토 중", en: "Reviewing" },
  feedbackHint: {
    ko: "메모를 적은 뒤 누르면, 답변의 구조와 빠진 부분을 짚어 줍니다.",
    en: "Write your answer first; Claude will point at the structure and what is missing.",
  },
  feedbackEmpty: {
    ko: "먼저 답변 메모를 적어 주세요.",
    en: "Write your answer first.",
  },
  feedbackFailed: {
    ko: "피드백을 가져오지 못했습니다. 잠시 뒤 다시 시도해 보세요.",
    en: "Could not get feedback. Try again in a moment.",
  },
  otherLang: { ko: "영어로 보기", en: "한국어로 보기" },
  star: { ko: "모아두기", en: "Save" },
  starred: { ko: "모아둠", en: "Saved" },

  // 질문 은행
  bankCount: { ko: "문항", en: "questions" },
  searchPlaceholder: { ko: "질문 검색", en: "Search questions" },
  filterAll: { ko: "전체", en: "All" },
  filterStarred: { ko: "모아둔 것", en: "Saved" },
  filterDue: { ko: "복습 예정", en: "Due" },
  filterNew: { ko: "아직 안 본 것", en: "Unseen" },
  noMatch: { ko: "조건에 맞는 질문이 없습니다.", en: "No questions match." },
  practiceThis: { ko: "이 질문으로 훈련", en: "Drill this one" },
  diff1: { ko: "거의 반드시 나옴", en: "Near-certain" },
  diff2: { ko: "자주 나옴", en: "Common" },
  diff3: { ko: "깊게 파고들 때", en: "When they dig" },

  // 기록
  streak: { ko: "연속 훈련", en: "Streak" },
  streakUnit: { ko: "일", en: "days" },
  answered: { ko: "답한 횟수", en: "Answers" },
  covered: { ko: "다룬 질문", en: "Questions seen" },
  dueToday: { ko: "오늘 복습", en: "Due today" },
  masteryTitle: { ko: "카테고리별 숙련도", en: "Mastery by category" },
  masteryNote: {
    ko: "최근 평가를 가중 평균한 값입니다. 복습 간격이 길어질수록 올라갑니다.",
    en: "A weighted average of recent grades. It rises as review intervals lengthen.",
  },
  weakTitle: { ko: "다시 봐야 할 질문", en: "Needs another pass" },
  weakNote: {
    ko: "막혔다고 표시했거나 간격이 짧은 순서입니다.",
    en: "Ordered by how often you stalled and how short the interval still is.",
  },
  historyTitle: { ko: "최근 기록", en: "Recent answers" },
  noHistory: {
    ko: "아직 기록이 없습니다. 오늘의 훈련에서 한 문항만 해 보세요.",
    en: "Nothing logged yet. Do one question in today's set.",
  },
  calendarTitle: { ko: "최근 10주", en: "Last 10 weeks" },
  backupTitle: { ko: "기록 백업", en: "Back up your progress" },
  backupNote: {
    ko: "기록은 이 브라우저에만 저장됩니다. 기기를 바꾸거나 브라우저를 정리하기 전에 복사해 두세요.",
    en: "Progress is stored in this browser only. Copy it before you switch devices or clear your browser.",
  },
  copyBackup: { ko: "기록 복사", en: "Copy progress" },
  copied: { ko: "복사했습니다", en: "Copied" },
  restore: { ko: "붙여넣어 복원", en: "Paste to restore" },
  restoreOk: { ko: "복원했습니다", en: "Restored" },
  restoreFail: { ko: "형식이 맞지 않습니다", en: "That is not a valid backup" },
  reset: { ko: "전체 초기화", en: "Reset everything" },
  resetConfirm: { ko: "정말 지울까요?", en: "Delete all progress?" },
  resetYes: { ko: "지우기", en: "Delete" },
  cancel: { ko: "취소", en: "Cancel" },

  howTitle: { ko: "이 사이트를 쓰는 법", en: "How to use this" },
  how1: {
    ko: "질문을 읽고, 힌트를 펼치기 전에 소리 내어 답합니다. 머릿속으로만 하면 실제 면접에서 문장이 나오지 않습니다.",
    en: "Read the question and answer out loud before opening the notes. Rehearsing silently does not produce sentences under pressure.",
  },
  how2: {
    ko: "답한 뒤에 난이도를 표시하면, 막힌 질문은 오늘 다시, 익숙한 질문은 며칠 뒤에 돌아옵니다.",
    en: "Grade yourself afterwards. What you stalled on comes back today; what you own comes back in days.",
  },
  how3: {
    ko: "하루 6문항이면 고른 트랙과 분야의 질문을 두 달 안에 한 바퀴 돌고, 그다음부터는 약한 것만 남습니다.",
    en: "Six a day covers your track and fields within two months, after which only the weak ones keep coming back.",
  },

  jobsTitle: { ko: "지원 현황", en: "Pipeline" },
  jobsIntro: {
    ko: "공고를 붙여 넣으면 요구 역량을 뽑아내고, 그 공고에서 나올 법한 질문을 만들어 훈련 큐에 넣습니다.",
    en: "Paste a posting to pull out what it asks for, generate the questions that interview will ask, and drop them into your queue.",
  },
  jobsEmpty: {
    ko: "아직 등록한 공고가 없습니다. 아래에 공고를 붙여 넣어 보세요.",
    en: "No postings yet. Paste one below to start.",
  },
  jobAdd: { ko: "공고 추가", en: "Add posting" },
  jobPasteLabel: { ko: "공고 원문", en: "Posting text" },
  jobPastePlaceholder: {
    ko: "LinkedIn이나 채용 페이지에서 공고 전문을 복사해 붙여 넣으세요. 자격 요건과 업무 내용이 들어 있을수록 질문이 정확해집니다.",
    en: "Copy the full posting from LinkedIn or a careers page. The more of the requirements and responsibilities it has, the sharper the questions.",
  },
  jobUrl: { ko: "공고 링크", en: "Posting link" },
  jobCompany: { ko: "조직", en: "Organisation" },
  jobRole: { ko: "직무", en: "Role" },
  jobLocation: { ko: "근무지", en: "Location" },
  jobDeadline: { ko: "마감", en: "Deadline" },
  jobNext: { ko: "다음에 할 일", en: "Next action" },
  jobNextPlaceholder: { ko: "예: 추천서 요청 메일 보내기", en: "e.g. email for a reference letter" },
  jobNotes: { ko: "메모", en: "Notes" },
  jobStage: { ko: "단계", en: "Stage" },
  jobAnalyse: { ko: "Claude로 정리하기", en: "Organise with Claude" },
  jobAnalysing: { ko: "읽는 중", en: "Reading" },
  jobAnalyseHint: {
    ko: "붙여 넣은 내용에서 조직·직무·요구 역량을 뽑고, 예상 질문 6개를 만듭니다. 결과는 저장 전에 직접 고칠 수 있습니다.",
    en: "Pulls out the organisation, role and requirements, and drafts six likely questions. You can edit everything before saving.",
  },
  jobAnalyseFailed: {
    ko: "정리하지 못했습니다. 아래 항목을 직접 채워도 됩니다.",
    en: "Could not organise it. You can fill the fields in yourself.",
  },
  jobSave: { ko: "저장", en: "Save" },
  jobCancel: { ko: "취소", en: "Cancel" },
  jobDelete: { ko: "삭제", en: "Delete" },
  jobDeleteConfirm: {
    ko: "이 공고와 공고에서 만든 질문을 지웁니다.",
    en: "This removes the posting and the questions made from it.",
  },
  jobQuestions: { ko: "이 공고 예상 질문", en: "Questions for this posting" },
  jobNoQuestions: {
    ko: "아직 이 공고에서 만든 질문이 없습니다.",
    en: "No questions generated for this posting yet.",
  },
  jobDrill: { ko: "이 질문부터 훈련", en: "Drill this first" },
  jobInQueue: {
    ko: "이 질문들은 일반 질문과 같은 간격으로 복습 큐에 들어갑니다.",
    en: "These sit in the same review queue as the rest, on the same schedule.",
  },
  jobKeywords: { ko: "요구 역량", en: "What it asks for" },
  jobSearchTitle: { ko: "공고 찾기", en: "Find postings" },
  jobSearchNote: {
    ko: "LinkedIn은 외부에서 공고를 읽어 올 수 있는 창구를 열어 두지 않습니다. 그래서 여기서는 검색 조건만 조립해 새 탭으로 보내고, 마음에 드는 공고는 원문을 복사해 위에 붙여 넣는 방식입니다.",
    en: "LinkedIn offers no way for an outside page to read its postings. So this assembles the search and opens it in a new tab; copy a posting you like and paste it above.",
  },
  jobStageWatch: { ko: "관심", en: "Watching" },
  jobStageApplied: { ko: "지원함", en: "Applied" },
  jobStageScreen: { ko: "서류·전화", en: "Screening" },
  jobStageOnsite: { ko: "본면접", en: "Onsite" },
  jobStageOffer: { ko: "오퍼", en: "Offer" },
  jobStageClosed: { ko: "종료", en: "Closed" },
  jobUpcoming: { ko: "다가오는 것", en: "Coming up" },
  jobNothingDue: { ko: "잡아 둔 날짜가 없습니다.", en: "Nothing dated." },
  jobDaysLeft: { ko: "일 남음", en: "days left" },
  jobToday: { ko: "오늘", en: "today" },
  jobPast: { ko: "지남", en: "past" },
  jobAll: { ko: "전체", en: "All" },
  shareNote: {
    ko: "이 페이지는 링크만 있으면 누구나 같이 쓸 수 있고, 각자의 기록은 각자 브라우저에 따로 쌓입니다.",
    en: "Anyone with the link can train here, and each person's progress stays in their own browser.",
  },

  // 메인 페이지
  homeEyebrow: {
    ko: "박사과정 면접과 취업 면접 · 한국어와 영어",
    en: "PhD and job interviews · Korean and English",
  },
  homeTitle: {
    ko: "면접에서 무너지는 지점은\n대체로 정해져 있습니다.",
    en: "Interviews break in\nmostly the same places.",
  },
  homeLede: {
    ko: "실제 면접에서 나오는 질문을 모아 두고, 하루 몇 문항씩 간격을 두고 다시 꺼내 줍니다. 질문마다 면접관이 무엇을 확인하려는 것인지, 답을 어떤 뼈대로 짤지, 지원자들이 어디서 무너지는지가 같이 붙어 있습니다.",
    en: "A bank of questions interviewers actually ask, pulled back a few at a time on a spacing schedule. Each one comes with what the interviewer is checking, how to frame an answer, and where candidates fall down.",
  },
  homeStart: { ko: "훈련 시작하기", en: "Start training" },
  homeResume: { ko: "이어서 훈련하기", en: "Continue training" },
  homeBrowse: { ko: "질문 둘러보기", en: "Browse the questions" },
  homeNote: {
    ko: "가입도 설치도 없습니다. 답변 메모와 복습 일정은 이 브라우저에만 남습니다.",
    en: "No signup, no install. Your notes and review schedule stay in this browser.",
  },

  homeStatQ: { ko: "질문", en: "questions" },
  homeStatField: { ko: "전공 분야", en: "fields" },
  homeStatCat: { ko: "질문 유형", en: "question types" },
  homeStatLang: { ko: "언어", en: "languages" },
  homeStatLangValue: { ko: "한 · 영", en: "KO · EN" },

  homeWhyTitle: { ko: "어떻게 다른가", en: "What this does differently" },
  homeWhy1: { ko: "해설이 붙은 질문", en: "Questions with the answer behind them" },
  homeWhy1Body: {
    ko: "질문 목록은 어디에나 있습니다. 여기서는 질문마다 면접관이 그 질문으로 무엇을 보려는지, 답을 어떤 순서로 쌓을지, 그리고 대부분이 어디서 미끄러지는지를 같이 적어 뒀습니다.",
    en: "Lists of questions are everywhere. Here each one carries what the interviewer is actually testing, the order to build an answer in, and the step where most people slip.",
  },
  homeWhy2: { ko: "한 번 읽어서는 남지 않습니다", en: "Reading it once does not hold" },
  homeWhy2Body: {
    ko: "답한 뒤 스스로 매긴 난이도가 다음 복습 시점을 정합니다. 막힌 질문은 오늘 다시 오고, 입에 붙은 질문은 점점 멀어집니다.",
    en: "How you grade yourself sets when the question returns. What you stalled on comes back today; what you own drifts further out.",
  },
  homeWhy3: { ko: "같은 질문을 두 언어로", en: "One question, two languages" },
  homeWhy3Body: {
    ko: "모든 질문과 해설이 한국어와 영어로 함께 있습니다. 국내 면접과 영어 면접을 같은 뼈대로 준비하고, 버튼 하나로 언어를 바꿔 가며 연습할 수 있습니다.",
    en: "Every question and every note exists in both Korean and English, so one framework serves both, and a single button switches the language mid-drill.",
  },
  homeWhy4: { ko: "공고에서 질문을 만듭니다", en: "Questions from the posting itself" },
  homeWhy4Body: {
    ko: "지원하려는 공고를 붙여 넣으면 그 공고에서 나올 법한 질문을 만들어 같은 복습 큐에 넣습니다. 단계와 마감일도 함께 추적합니다.",
    en: "Paste a posting and it drafts the questions that posting is likely to produce, then folds them into the same review queue. Stage and deadline are tracked alongside.",
  },

  homeHowTitle: { ko: "하루 쓰는 법", en: "A day with it" },
  homeInsideTitle: { ko: "무엇이 들어 있나", en: "What is inside" },
  homeFieldsTitle: { ko: "전공 분야", en: "Fields" },
  homeFieldsNote: {
    ko: "고른 트랙과 분야에 맞는 질문만 큐에 들어옵니다. 설정에서 언제든 바꿀 수 있습니다.",
    en: "Only questions matching your track and fields enter the queue. Change them any time in the setup bar.",
  },
  homePeekTitle: { ko: "질문은 이렇게 생겼습니다", en: "This is what a question looks like" },
  homePeekStart: { ko: "이 질문부터 시작하기", en: "Start with this one" },
  homeEndTitle: { ko: "오늘 여섯 문항부터.", en: "Start with six today." },
  homeEndBody: {
    ko: "한 번에 다 할 필요는 없습니다. 중요한 것은 매일 돌아오는 것이고, 돌아올 때 무엇을 볼지는 이 사이트가 정해 둡니다.",
    en: "You do not need to do it all at once. What matters is coming back, and what you see when you do is already decided for you.",
  },
} as const;

export type StringKey = keyof typeof DICT;

export const t = (key: StringKey, lang: Lang): string => DICT[key][lang];
