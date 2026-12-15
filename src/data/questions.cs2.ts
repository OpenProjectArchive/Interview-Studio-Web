import type { Question } from "../types";

/** CS 일반 심층 2차분. 시스템 설계, 동시성, 데이터, 보안, 그리고 코딩 라운드 이후의 설명 능력. */
export const CS2_QUESTIONS: Question[] = [
  {
    id: "c2-01",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "캐시를 넣기로 했습니다. 무엇을 먼저 정해야 하나요?",
      en: "You decide to add a cache. What do you have to settle first?",
    },
    asks: {
      ko: "캐시를 '빠르게 하는 것'으로만 보는지, 일관성 문제를 들여오는 결정으로 보는지.",
      en: "Whether a cache is just speed to you, or a decision that imports a consistency problem.",
    },
    frame: {
      ko: "순서대로 정합니다. 무엇을 캐시할지(읽기 비율이 높고 잘 안 바뀌는 것), 키 설계, 만료 정책(TTL인지 무효화인지), 쓰기 경로(write-through, write-behind, 아니면 쓰기 시 무효화), 일관성 요구 수준(얼마나 오래된 데이터를 허용하는가), 그리고 실패 모드(캐시가 죽으면 원본이 버티는가, 스탬피드를 어떻게 막는가). 마지막 항목을 말하는 사람이 운영을 해 본 사람입니다.",
      en: "In order: what to cache (read-heavy and slow-changing), the key design, expiry (TTL or explicit invalidation), the write path (write-through, write-behind, or invalidate on write), how stale is acceptable, and the failure mode: does the origin survive the cache dying, and how do you stop a stampede. Mentioning the last one marks operational experience.",
    },
    probes: [{ ko: "캐시 스탬피드는 어떻게 막나요?", en: "How do you prevent a stampede?" }],
  },
  {
    id: "c2-02",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "트랜잭션 격리 수준을 설명하고, 어떤 이상 현상이 각각 허용되는지 말해 주세요.",
      en: "Explain transaction isolation levels and which anomalies each allows.",
    },
    asks: {
      ko: "데이터베이스를 '쓸 줄 아는' 수준인지 '보장을 아는' 수준인지. 백엔드 면접의 기본 분기점입니다.",
      en: "Whether you can use a database or know what it guarantees. A basic branch point in backend interviews.",
    },
    frame: {
      ko: "이상 현상부터 정의합니다. 더티 리드, 반복 불가능한 읽기, 팬텀. 그다음 수준별로 무엇이 막히는지. read uncommitted는 아무것도 못 막고, read committed는 더티 리드를 막고, repeatable read는 반복 불가능한 읽기까지, serializable은 전부. 그리고 실무 포인트를 하나 붙입니다. 같은 이름의 수준이 데이터베이스마다 실제 구현이 다르고, 스냅샷 격리는 쓰기 왜곡을 허용한다는 점.",
      en: "Define the anomalies first: dirty read, non-repeatable read, phantom. Then what each level blocks: read uncommitted blocks nothing, read committed blocks dirty reads, repeatable read adds non-repeatable reads, serializable covers all. Add the practical point: the same level name is implemented differently across databases, and snapshot isolation still permits write skew.",
    },
  },
  {
    id: "c2-03",
    track: ["job"],
    region: ["us"],
    field: ["cs"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "분산 시스템에서 '정확히 한 번'이 왜 어려운지 설명해 주세요.",
      en: "Explain why exactly-once delivery is hard in a distributed system.",
    },
    asks: {
      ko: "네트워크의 근본적 불확실성을 이해하는지. 메시징을 다루는 자리에서 거의 반드시 나옵니다.",
      en: "Whether you understand the basic uncertainty of a network. Almost certain in any messaging-adjacent role.",
    },
    frame: {
      ko: "핵심은 응답이 없을 때 '처리되지 않았다'와 '처리됐는데 응답이 유실됐다'를 구분할 수 없다는 것입니다. 그래서 전달 자체는 최대 한 번이거나 최소 한 번이고, 실무에서 말하는 정확히 한 번은 '최소 한 번 전달 + 멱등한 처리' 또는 '소비와 결과 기록을 한 트랜잭션으로 묶기'로 만듭니다. 멱등 키, 중복 제거 윈도, 트랜잭셔널 아웃박스 같은 구체적 수단을 댑니다.",
      en: "The core point is that with no response you cannot distinguish not processed from processed but the acknowledgment was lost. So delivery is at-most-once or at-least-once, and what people call exactly-once is built as at-least-once delivery plus idempotent processing, or by committing the consumption and the result in one transaction. Name the concrete devices: idempotency keys, a dedup window, the transactional outbox.",
    },
  },
  {
    id: "c2-04",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "서비스가 느려졌습니다. 어디부터 보나요?",
      en: "A service got slow. Where do you start looking?",
    },
    asks: {
      ko: "추측으로 고치는지, 측정하고 고치는지. 그리고 평균이 아니라 꼬리를 보는지.",
      en: "Whether you fix by guessing or by measuring, and whether you look at the tail rather than the mean.",
    },
    frame: {
      ko: "순서를 말합니다. ① 언제부터인지 확인하고 배포나 설정 변경과 대조 ② 평균이 아니라 p50/p95/p99를 각각 본다(꼬리만 나빠졌는지 전체가 나빠졌는지로 원인이 갈립니다) ③ 어느 구간인지 분해(클라이언트, 네트워크, 애플리케이션, 데이터베이스, 외부 의존) ④ 자원 포화 확인(CPU, 메모리, 디스크, 커넥션 풀, 스레드) ⑤ 느린 쿼리와 N+1 ⑥ 큐 대기. ②번을 먼저 말하는 사람이 실제로 성능을 다뤄 본 사람입니다.",
      en: "Give the order: when did it start, and does that line up with a deploy or config change; look at p50, p95 and p99 separately rather than the mean, because a bad tail and a bad whole have different causes; decompose by segment (client, network, application, database, external dependency); check saturation (CPU, memory, disk, connection pool, threads); slow queries and N+1; queue wait. Leading with the percentiles marks real experience.",
    },
  },
  {
    id: "c2-05",
    track: ["job"],
    region: ["us"],
    field: ["cs"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "멱등성이 왜 필요한가요? 어떻게 구현하나요?",
      en: "Why do you need idempotency, and how do you implement it?",
    },
    asks: {
      ko: "재시도가 기본값인 세상을 이해하는지. 결제나 주문을 다루는 자리에서는 필수 개념입니다.",
      en: "Whether you understand a world where retry is the default. Essential for anything touching payments or orders.",
    },
    frame: {
      ko: "재시도는 피할 수 없으므로 같은 요청이 여러 번 도착해도 결과가 한 번과 같아야 합니다. 구현은 클라이언트가 생성한 멱등 키를 받고, 그 키로 처리 결과를 저장해 두었다가 중복 요청에는 저장된 결과를 반환하는 것. 세부 사항이 중요합니다. 키의 유효 기간, 동시에 같은 키가 들어올 때의 잠금, 처리 중 상태의 표현, 그리고 요청 본문이 다른데 키가 같은 경우의 거부.",
      en: "Retries are unavoidable, so repeated arrivals of the same request must leave the same result as one. Implement it with a client-generated idempotency key: store the outcome under that key and return the stored outcome for duplicates. The details matter: key lifetime, locking when two arrive concurrently, representing the in-progress state, and rejecting a reused key whose body differs.",
    },
  },
  {
    id: "c2-06",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "스키마를 무중단으로 변경해야 합니다. 어떻게 하겠습니까?",
      en: "You need to change a schema with no downtime. How?",
    },
    asks: {
      ko: "배포와 데이터 변경이 동시에 일어난다는 사실을 다룰 수 있는지. 실무 경험이 바로 드러납니다.",
      en: "Whether you can handle a deploy and a data change happening at once. Real experience shows immediately.",
    },
    frame: {
      ko: "확장 후 축소 패턴을 말합니다. ① 새 컬럼을 nullable로 추가(기존 코드 영향 없음) ② 양쪽에 쓰는 코드 배포 ③ 기존 데이터 배치 백필 ④ 읽기를 새 컬럼으로 전환 ⑤ 옛 컬럼 쓰기 중단 ⑥ 충분한 관찰 기간 후 삭제. 각 단계 사이에 롤백 가능한 상태가 유지된다는 점이 핵심입니다. 큰 테이블의 잠금 문제와 배치 크기도 언급합니다.",
      en: "Expand then contract: add the new column nullable so existing code is unaffected; deploy code that writes both; backfill in batches; switch reads to the new column; stop writing the old one; drop it after a long enough observation window. The point is that every gap between steps is a rollbackable state. Mention locking on large tables and batch sizing too.",
    },
  },
  {
    id: "c2-07",
    track: ["job"],
    region: ["us"],
    field: ["cs"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "레이트 리밋을 설계해 보세요.",
      en: "Design a rate limiter.",
    },
    asks: {
      ko: "알고리즘과 분산 환경의 현실을 함께 다루는지. 전형적인 시스템 설계 소문제입니다.",
      en: "Whether you handle both the algorithm and the realities of a distributed setting. A classic system-design sub-problem.",
    },
    frame: {
      ko: "먼저 요구를 정합니다. 무엇 기준으로 제한하나(사용자, IP, API 키, 엔드포인트), 초과 시 거절인가 대기인가, 버스트를 허용하나. 그다음 알고리즘: 고정 창(경계에서 두 배 허용), 슬라이딩 로그(정확하지만 메모리), 슬라이딩 창 카운터, 토큰 버킷(버스트 허용에 적합). 마지막으로 분산 문제: 중앙 저장소의 지연과 가용성, 노드별 근사 할당, 그리고 레이트 리밋 자체가 장애일 때의 동작.",
      en: "Set the requirements first: limit by what (user, IP, API key, endpoint), reject or queue on excess, is bursting allowed. Then the algorithms: fixed window (allows double at the boundary), sliding log (exact but memory-hungry), sliding window counter, token bucket (good for bursts). Then the distributed part: latency and availability of the shared store, approximate per-node quotas, and what happens when the limiter itself fails.",
    },
  },
  {
    id: "c2-08",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "코드 리뷰에서 무엇을 보나요? 무엇은 보지 않나요?",
      en: "What do you look for in a code review, and what do you deliberately not look at?",
    },
    asks: {
      ko: "리뷰에 우선순위가 있는지. 스타일 지적만 하는 리뷰어는 팀에서 비용이 됩니다.",
      en: "Whether your reviewing has priorities. A reviewer who only flags style is a cost to the team.",
    },
    frame: {
      ko: "우선순위를 말합니다. ① 이 변경이 맞는 문제를 푸는가 ② 실패 경로와 경계 조건 ③ 되돌릴 수 있는가, 데이터에 영구적 영향이 있는가 ④ 테스트가 실제로 그 동작을 검증하는가 ⑤ 다음 사람이 읽을 수 있는가. 보지 않는 것: 포매터가 잡는 것, 취향 문제. 그리고 '막는 지적'과 '참고 의견'을 구분해서 표시한다고 말하면 좋습니다.",
      en: "Give the priority order: does the change solve the right problem; failure paths and boundary conditions; is it reversible and does it permanently touch data; do the tests actually exercise the behaviour; can the next person read it. What you skip: anything a formatter catches, and taste. Add that you mark blocking comments separately from suggestions.",
    },
  },
  {
    id: "c2-09",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs", "ml"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "테스트를 어디까지 쓰나요? 쓰지 않는 경우는요?",
      en: "How far do you take testing, and when do you skip it?",
    },
    asks: {
      ko: "테스트를 의무로 보는지 도구로 보는지. 연구 코드 출신에게 특히 중요한 질문입니다.",
      en: "Whether tests are an obligation or a tool. Especially important for people from a research-code background.",
    },
    frame: {
      ko: "기준을 세웁니다. 틀렸을 때 조용히 틀리는 코드, 되돌리기 어려운 코드, 여러 사람이 고칠 코드에는 반드시 씁니다. 탐색 단계의 일회성 스크립트에는 안 씁니다. 그리고 가장 값어치 있는 테스트를 하나 듭니다. 보통 경계 조건과 회귀 테스트이고, 커버리지 숫자를 목표로 삼는 것은 역효과라는 점을 짚습니다.",
      en: "Set the criteria: always for code that fails silently, code that is hard to undo, and code several people will edit. Not for one-off exploratory scripts. Then name the highest-value tests, usually boundary conditions and regressions, and note that chasing a coverage number is counterproductive.",
    },
  },
  {
    id: "c2-10",
    track: ["job"],
    region: ["us"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "동시성 버그를 찾아본 경험이 있나요? 어떻게 재현했나요?",
      en: "Have you chased a concurrency bug? How did you reproduce it?",
    },
    asks: {
      ko: "재현하기 어려운 문제를 다루는 방법이 있는지. 여기서 구체적인 답이 나오면 신뢰도가 크게 오릅니다.",
      en: "Whether you have a method for problems that will not reproduce. A concrete answer here moves trust a lot.",
    },
    frame: {
      ko: "실제 수단을 댑니다. 로그에 스레드 식별자와 타임스탬프를 넣기, 부하를 올리거나 인위적 지연을 주입해 경쟁 창을 넓히기, 스트레스 테스트를 반복 실행, 레이스 디텍터나 정적 분석 도구, 그리고 상태 전이를 종이에 그려 불변식을 찾기. 마지막으로 고친 방식도 중요합니다. 잠금을 늘리는 대신 공유 상태를 없애는 쪽으로 갔다면 그걸 말합니다.",
      en: "Name real tools: thread ids and timestamps in the logs, widening the race window with load or injected delays, running a stress test in a loop, a race detector or static analysis, and drawing the state transitions on paper to find the invariant. How you fixed it matters too: if you removed the shared state instead of adding a lock, say so.",
    },
  },
  {
    id: "c2-11",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "API를 설계할 때 버전 관리를 어떻게 하나요?",
      en: "How do you version an API?",
    },
    asks: {
      ko: "남이 쓰는 인터페이스를 만들어 봤는지. 깨는 변경의 비용을 아는지.",
      en: "Whether you have built an interface other people depend on, and whether you know the cost of a breaking change.",
    },
    frame: {
      ko: "먼저 무엇이 깨는 변경인지 정의합니다. 필드 삭제, 타입 변경, 의미 변경, 필수 필드 추가. 반대로 선택적 필드 추가는 보통 안전합니다. 그다음 전략: URL 경로 버전, 헤더 기반, 그리고 가능하면 버전을 늘리지 않고 확장 가능하게 설계하기. 마지막으로 폐기 절차를 말합니다. 공지, 사용량 모니터링으로 남은 호출자 확인, 유예 기간, 강제 중단. 폐기 절차를 말하는 사람이 드뭅니다.",
      en: "Define a breaking change first: removing a field, changing a type, changing a meaning, adding a required field; adding an optional field is usually safe. Then the strategies: a version in the path, a header, or designing for extension so you do not need a new version. Then deprecation: announcement, usage monitoring to find remaining callers, a grace period, then shutdown. Few candidates mention deprecation at all.",
    },
  },
  {
    id: "c2-12",
    track: ["job"],
    region: ["us"],
    field: ["cs"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "사용자 데이터를 저장할 때 보안 측면에서 무엇을 고려하나요?",
      en: "What do you consider on the security side when storing user data?",
    },
    asks: {
      ko: "보안을 기능이 아니라 기본값으로 보는지. 그리고 실제 사고 경로를 아는지.",
      en: "Whether security is a default rather than a feature for you, and whether you know the real incident paths.",
    },
    frame: {
      ko: "층으로 나눕니다. 수집 단계에서 애초에 덜 모으기(필요 최소), 저장 시 암호화와 키 관리 분리, 비밀번호는 해시 + 솔트(전용 알고리즘), 접근 제어와 감사 로그, 로그와 오류 메시지에 민감 정보가 새지 않게, 백업도 같은 보호 수준으로, 그리고 보관 기간과 삭제 절차. 가장 효과적인 조치가 '애초에 저장하지 않는 것'이라는 점을 먼저 말하면 인상이 좋습니다.",
      en: "Layer it: collect less in the first place, encrypt at rest with key management kept separate, hash and salt passwords with a purpose-built algorithm, access control plus an audit log, keep sensitive values out of logs and error messages, protect backups to the same standard, and define retention and deletion. Leading with the point that the most effective control is not storing it at all lands well.",
    },
  },
  {
    id: "c2-13",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "craft",
    diff: 1,
    q: {
      ko: "방금 푼 코딩 문제의 시간 복잡도와 공간 복잡도를 설명하고, 더 개선할 수 있는지 말해 주세요.",
      en: "Give the time and space complexity of what you just wrote, and say whether it can be improved.",
    },
    asks: {
      ko: "코딩 라운드의 진짜 평가 지점. 푸는 것보다 설명하는 것에서 점수가 갈리는 경우가 많습니다.",
      en: "The real scoring point of a coding round. Explaining often separates candidates more than solving does.",
    },
    frame: {
      ko: "입력 크기를 기호로 정의하고 시작합니다(n이 무엇인지 말하지 않는 지원자가 많습니다). 지배적인 항이 어디서 나오는지 코드의 해당 부분을 짚으며 말합니다. 공간은 출력 제외 보조 공간 기준으로. 개선 가능성은 '어떤 자료구조를 쓰면 어느 연산이 로그로 줄어든다'처럼 구체적으로. 개선 불가능하다고 생각하면 그 하한의 근거를 댑니다.",
      en: "Define the input size symbolically first; many candidates never say what n is. Point at the line the dominant term comes from. Give space as auxiliary space excluding the output. State improvements concretely: this data structure turns that operation logarithmic. If you think it is optimal, argue the lower bound.",
    },
    probes: [
      { ko: "메모리를 더 써서 더 빠르게 할 수 있나요?", en: "Could you trade memory for speed?" },
      { ko: "입력이 거의 정렬되어 있다면 달라지나요?", en: "Does it change if the input is nearly sorted?" },
    ],
  },
  {
    id: "c2-14",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "코딩 문제를 받았을 때 바로 코드를 쓰기 전에 무엇을 하나요?",
      en: "When you get a coding problem, what do you do before writing code?",
    },
    asks: {
      ko: "절차가 있는지. 바로 타이핑을 시작하는 지원자는 거의 항상 중간에 막힙니다.",
      en: "Whether you have a procedure. Candidates who start typing immediately almost always stall halfway.",
    },
    frame: {
      ko: "네 단계로 말하고, 면접에서 실제로 그렇게 합니다. ① 문제를 내 말로 되풀이하고 입출력을 확정 ② 예시를 직접 하나 만들고 손으로 풀어 본다 ③ 경계 조건을 먼저 나열(빈 입력, 중복, 음수, 아주 큰 값) ④ 접근을 말로 설명하고 복잡도를 추정한 뒤 동의를 구하고 코딩 시작. 이 과정에서 면접관이 힌트를 줄 기회가 생긴다는 점도 실무적 이점입니다.",
      en: "Four steps, and actually do them in the room: restate the problem in your own words and fix the input and output; build one example and solve it by hand; list the edge cases first (empty, duplicates, negatives, very large); describe the approach aloud with an estimated complexity and get agreement before coding. A practical benefit is that this gives the interviewer room to hint.",
    },
  },
];
