import type { Question } from "../types";

/** CS 일반 전공 심층. 시스템·자료구조·디버깅. 연구직이라도 소프트웨어 면접 라운드에서 나온다. */
export const CS_QUESTIONS: Question[] = [
  {
    id: "c-01",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "브라우저 주소창에 URL을 입력하고 엔터를 누르면 무슨 일이 일어나는지 처음부터 끝까지 설명해 주세요.",
      en: "Explain what happens, end to end, when you type a URL into a browser.",
    },
    asks: {
      ko: "시스템 전체를 층으로 나눠 볼 수 있는지. 정답을 맞히는 질문이 아니라, 어느 층까지 내려갈 수 있는지를 보는 질문입니다.",
      en: "Whether you can see a system in layers. It is not a question with a right answer; it measures how far down you can go.",
    },
    frame: {
      ko: "층을 선언하고 시작합니다. '네트워크, 서버, 렌더링 세 층으로 나눠 말하겠습니다.' 그다음 DNS 조회(캐시 계층 포함) → TCP 연결과 TLS 핸드셰이크 → HTTP 요청과 응답(캐시 헤더, 리다이렉트) → 서버 쪽 처리(로드 밸런서, 애플리케이션, DB) → HTML 파싱과 DOM 구축, CSS와 자바스크립트가 렌더링을 막는 지점 → 레이아웃과 페인트. 각 단계에서 '여기서 느려지면 어떤 증상이 보이는지'를 한 줄씩 붙이면 암기가 아니라 이해로 들립니다.",
      en: "Declare the layers first: network, server, rendering. Then DNS resolution including the cache hierarchy, the TCP connection and TLS handshake, the HTTP request and response with cache headers and redirects, server-side handling through load balancer, application and database, then HTML parsing and DOM construction with the points where CSS and JavaScript block rendering, then layout and paint. One line per stage on what a slowdown there looks like turns recitation into understanding.",
    },
    trap: {
      ko: "외운 목록을 빠르게 읊는 것. 면접관은 보통 중간에 한 지점을 골라 깊이 파고드니, 각 단계에서 멈춰도 할 말이 있어야 합니다.",
      en: "Reciting a memorised list fast. They will pick one stage and dig, so you need something to say at each stop.",
    },
    probes: [
      { ko: "TLS 핸드셰이크에서 실제로 무엇이 교환되나요?", en: "What is actually exchanged in the TLS handshake?" },
      { ko: "자바스크립트가 렌더링을 막는 이유는 무엇인가요?", en: "Why does a script block rendering?" },
    ],
  },
  {
    id: "c-02",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "초당 1만 건의 예측 요청을 받는 시스템을 설계한다면, 어디가 가장 먼저 무너지나요?",
      en: "Design a system that serves model predictions at 10,000 requests per second. Where does it break first?",
    },
    asks: {
      ko: "규모를 숫자로 생각하는지. 설계 질문의 핵심은 아키텍처 그림이 아니라 '병목을 계산하는 과정'입니다.",
      en: "Whether you reason about scale numerically. The point of a design question is not the diagram, it is the arithmetic that finds the bottleneck.",
    },
    frame: {
      ko: "먼저 숫자를 세웁니다. 요청당 모델 추론이 20ms면 코어 하나가 초당 50건, 1만 건이면 200 코어분. 배칭으로 처리량을 올리면 지연이 는다는 교환을 명시합니다. 그다음 층별 병목: 네트워크 대역폭(입력이 이미지면 금방 한계), GPU 메모리와 배치 크기, 피처 조회를 위한 DB나 캐시 왕복, 직렬화 비용, 오토스케일링의 기동 시간. 그리고 지연 목표를 p50이 아니라 p99로 잡아야 한다는 점, 과부하 시 우아한 저하(간단한 모델로 폴백, 요청 거절) 설계까지.",
      en: "Do the arithmetic first: at 20 ms per inference one core serves 50 per second, so 10,000 needs 200 cores' worth. State the batching trade explicitly: throughput up, latency up. Then the bottlenecks by layer: network bandwidth (immediate if the input is images), GPU memory against batch size, the round trip to a feature store or cache, serialisation cost, and autoscaler warm-up time. Then that the latency target is p99 not p50, and graceful degradation under overload: fall back to a cheap model, or shed load.",
    },
    trap: {
      ko: "숫자 없이 박스와 화살표만 그리는 것. '캐시를 넣겠다'고 말하면 반드시 '적중률이 얼마일 때 의미가 있는지'까지 말해야 합니다.",
      en: "Boxes and arrows with no numbers. If you say you would add a cache, say at what hit rate it starts to matter.",
    },
  },
  {
    id: "c-03",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "프로세스와 스레드의 차이는 무엇이고, 그 차이가 실제로 문제가 되는 순간은 언제인가요?",
      en: "What is the difference between a process and a thread, and when does that difference actually bite you?",
    },
    asks: {
      ko: "정의를 외웠는지, 그 차이 때문에 디버깅해 본 적이 있는지. 두 번째가 진짜 질문입니다.",
      en: "Whether you memorised the definition or have debugged because of the difference. The second is the real question.",
    },
    frame: {
      ko: "주소 공간 공유 여부가 핵심이라고 말한 뒤, 그로부터 따라오는 결과를 댑니다. 스레드는 메모리를 공유하므로 통신이 싸지만 경쟁 상태와 락이 생기고, 하나가 죽으면 프로세스 전체가 죽습니다. 프로세스는 격리되지만 통신 비용이 큽니다. 그다음 실제 사례로 갑니다. 파이썬에서 GIL 때문에 CPU 바운드 작업은 스레드로 안 빨라지고 멀티프로세싱을 쓰는 것, fork 이후 자식에서 락이 잠긴 채 복사되어 데드락이 나는 것, 데이터 로더 워커가 메모리를 복사해 OOM이 나는 것.",
      en: "Say the crux is whether the address space is shared, then derive the consequences: threads share memory so communication is cheap but you get races and locks, and one crash takes the process down; processes are isolated but communication costs. Then go to real cases: Python's GIL meaning CPU-bound work does not speed up with threads so you reach for multiprocessing, a lock copied in a locked state across fork causing a deadlock, and data loader workers duplicating memory into an out-of-memory kill.",
    },
  },
  {
    id: "c-04",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "오래 떠 있는 서비스에서 메모리 누수를 어떻게 찾겠습니까?",
      en: "How would you find a memory leak in a long-running service?",
    },
    asks: {
      ko: "관측 가능성에 대한 감각. 추측으로 코드를 읽는 사람인지, 측정부터 하는 사람인지.",
      en: "A sense for observability: whether you read code on a hunch or measure first.",
    },
    frame: {
      ko: "먼저 누수인지 확인합니다. 메모리 사용량이 포화 없이 단조 증가하는지, 트래픽과 상관되는지, 재시작 후 패턴이 재현되는지. 그다음 어디인지 좁힙니다. 힙 스냅샷을 시간 간격을 두고 두 번 떠서 증가한 객체 유형을 비교, 할당 프로파일러, 네이티브 쪽이면 할당 추적 도구. 흔한 원인을 떠올립니다. 무한히 자라는 캐시, 해제 안 되는 구독과 콜백, 전역 리스트에 쌓는 로그, 커넥션 풀 누수, 큰 객체를 잡고 있는 클로저. 마지막으로 '누수가 아니라 단편화'일 가능성도 언급합니다.",
      en: "Confirm it is a leak: memory rising monotonically without plateau, correlated with traffic, reproducible after a restart. Then narrow it: two heap snapshots separated in time and a diff of object types, an allocation profiler, or allocation tracing on the native side. Recall the usual causes: an unbounded cache, subscriptions and callbacks never released, a global list accumulating logs, a connection pool leak, a closure holding a large object. Finally, mention that it may be fragmentation rather than a leak.",
    },
  },
  {
    id: "c-05",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "데이터베이스 인덱스를 테이블이 뭔지 아는 사람에게 설명하고, 인덱스가 오히려 느려지는 경우를 말해 주세요.",
      en: "Explain a database index to someone who knows what a table is, and say when an index makes things slower.",
    },
    asks: {
      ko: "성능을 메커니즘으로 설명할 수 있는지. 인덱스를 '빠르게 해 주는 것'으로만 아는지.",
      en: "Whether you can explain performance mechanically, or only know an index as the thing that makes it faster.",
    },
    frame: {
      ko: "정렬된 사본에 대한 포인터 구조라는 비유로 시작합니다(책 뒤 색인). B-트리가 범위 질의와 정렬을 함께 지원하는 이유, 해시 인덱스가 등호에만 쓰이는 이유를 대비합니다. 느려지는 경우: 쓰기가 많은 테이블(삽입마다 인덱스 갱신), 선택도가 낮은 컬럼(성별 같은 것, 전체 스캔이 더 빠름), 인덱스가 너무 많아 플래너가 잘못 고르는 경우, 커버링이 안 되어 테이블로 되돌아가는 조회가 많은 경우. 복합 인덱스의 컬럼 순서가 왜 중요한지까지 말하면 좋습니다.",
      en: "Start with the analogy of a sorted copy with pointers, like the index at the back of a book. Contrast why a B-tree supports range queries and ordering while a hash index only serves equality. When it is slower: write-heavy tables where every insert maintains the index, low-selectivity columns where a scan wins, so many indexes that the planner chooses badly, and non-covering indexes that force a lookup back into the table. Explaining why column order matters in a composite index is the bonus.",
    },
  },
  {
    id: "c-06",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "배포 직후 서비스가 10배 느려졌습니다. 처음 15분 동안 무엇을 하겠습니까?",
      en: "Your service got 10x slower right after a deploy. Walk me through your first 15 minutes.",
    },
    asks: {
      ko: "장애 대응의 우선순위를 아는지. 원인 분석보다 복구가 먼저라는 걸 아는 사람인지.",
      en: "Whether you know the priority order in an incident: recovery before diagnosis.",
    },
    frame: {
      ko: "복구가 먼저입니다. 롤백이 가능한지 확인하고 가능하면 롤백부터 합니다. 동시에 영향 범위를 확인합니다(전체인지 일부 엔드포인트인지, 어떤 지역인지). 그다음 상관관계를 봅니다. 배포 시각과 지표 변곡점이 일치하는지, 같은 시각에 다른 변경(설정, 기능 플래그, 의존 서비스, 트래픽)이 없었는지. 측정은 평균이 아니라 분위수로 봅니다. 롤백이 안 되는 상황(스키마 변경 등)이면 기능 플래그로 끄거나 트래픽을 제한합니다. 원인 분석은 서비스가 돌아온 다음입니다.",
      en: "Recovery first: check whether you can roll back and do it if you can. In parallel, establish blast radius: everything or some endpoints, which regions. Then look for correlation: does the metric inflection line up with the deploy, and was anything else changed at that moment (config, a feature flag, a dependency, traffic). Read percentiles, not the mean. If rollback is blocked, for instance by a schema change, turn it off behind a flag or shed traffic. Root cause comes after the service is back.",
    },
    trap: {
      ko: "로그를 읽는 것부터 시작하는 것. 틀린 행동은 아니지만, 복구 경로를 먼저 확보하지 않는 사람으로 기록됩니다.",
      en: "Starting by reading logs. Not wrong, but it marks you as someone who does not secure the recovery path first.",
    },
  },
  {
    id: "c-07",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 1,
    q: {
      ko: "해시 테이블을 설명하고, 어떤 해시 함수가 좋고 나쁜지를 말해 주세요.",
      en: "Explain hash tables, and what makes a hash function good or bad for one.",
    },
    asks: {
      ko: "평균 시간복잡도 뒤에 있는 가정을 아는지. O(1)이라고 외운 것과 왜 O(1)인지 아는 것의 차이.",
      en: "Whether you know the assumption behind the average case. The difference between reciting O(1) and knowing why.",
    },
    frame: {
      ko: "키를 버킷으로 보내는 함수와 충돌 처리(체이닝, 개방 주소법)로 나눠 설명합니다. 평균 O(1)은 해시가 키를 고르게 흩뿌린다는 가정 위에 서 있고, 그 가정이 깨지면 최악 O(n)이 됩니다. 좋은 해시는 입력의 작은 변화가 출력 비트를 고르게 바꾸고 계산이 쌉니다. 나쁜 경우: 입력에 규칙성이 있어 하위 비트만 쓰면 충돌이 몰리는 것, 적대적 입력으로 의도적 충돌을 만드는 해시 DoS, 그래서 실무 언어들이 시드를 무작위화하는 것. 리사이즈 시 재해싱 비용과 상환 분석도 짚습니다.",
      en: "Split it into the function mapping keys to buckets and the collision strategy, chaining or open addressing. Average O(1) rests on the hash spreading keys evenly, and when that fails you get O(n). A good hash changes output bits broadly for a small input change and is cheap to compute. Bad cases: structured input where using only the low bits concentrates collisions, and adversarial input causing hash-flooding denial of service, which is why runtimes randomise the seed. Mention rehashing cost on resize and the amortised argument.",
    },
  },
  {
    id: "c-08",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs", "ml"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "캐시를 설명하고, 캐시 때문에 버그가 생겼던 경험을 말해 주세요.",
      en: "Explain caching, and describe a time a cache caused a bug.",
    },
    asks: {
      ko: "캐시의 이득뿐 아니라 비용을 아는지. 두 번째 절반에 실제 경험이 없으면 바로 드러납니다.",
      en: "Whether you know the cost of a cache and not only the benefit. The second half shows immediately whether you have lived it.",
    },
    frame: {
      ko: "캐시는 정확성을 신선도와 교환해 지연과 비용을 줄이는 장치라고 정의합니다. 그다음 결정해야 할 것들: 무효화 방식(TTL, 쓰기 시 무효화, 버전 키), 적중률과 수명의 균형, 일관성 수준, 캐시가 비었을 때의 쇄도(thundering herd). 실제 버그 사례는 구체적으로. 배포 후 구 버전 응답이 남아 있었다, 사용자별 데이터가 공용 키로 캐시돼 다른 사람 데이터가 보였다, 모델 버전을 키에 안 넣어서 옛 예측이 섞였습니다. 마지막 유형은 ML 서비스에서 흔합니다.",
      en: "Define a cache as trading freshness for latency and cost. Then what has to be decided: the invalidation scheme (TTL, invalidate on write, version in the key), the balance between hit rate and staleness, the consistency level, and the thundering herd on a cold cache. Make the bug concrete: stale responses surviving a deploy, per-user data cached under a shared key so one person saw another's, or the model version missing from the key so old predictions leaked in. The last one is common in ML services.",
    },
  },
  {
    id: "c-09",
    track: ["job"],
    region: ["us", "kr"],
    field: ["cs"],
    cat: "depth",
    diff: 2,
    q: {
      ko: "제곱 시간 알고리즘이 괜찮은 경우와 버그인 경우를 구분해 주세요.",
      en: "When is quadratic time fine, and when is it a bug?",
    },
    asks: {
      ko: "복잡도를 실제 입력 크기와 함께 생각하는지. 이론만 아는 사람과 판단할 줄 아는 사람을 가릅니다.",
      en: "Whether you think about complexity together with the actual input size. It separates theory from judgment.",
    },
    frame: {
      ko: "입력 크기의 상한이 실제로 무엇인지부터 묻는다고 말합니다. n이 구조적으로 100 이하로 묶여 있으면 제곱이 더 단순하고 캐시 친화적이라 오히려 빠를 수 있습니다. 버그가 되는 조건: n이 사용자 입력이나 데이터 증가에 따라 자라는 경우, 요청 경로 안에 있는 경우, 그리고 '겉보기에 선형인데 안에서 문자열 연결이나 리스트 탐색을 해서 사실상 제곱'인 경우. 마지막 유형이 실무에서 가장 자주 일어납니다. 그리고 복잡도보다 먼저 프로파일로 확인한다는 순서를 말합니다.",
      en: "Say you start by asking what actually bounds n. If it is structurally capped at a hundred, the quadratic version can be simpler, more cache-friendly, and faster. It becomes a bug when n grows with user input or data, when it sits in the request path, and in the common case where code looks linear but concatenates strings or scans a list inside the loop and is quadratic in effect. That last one happens most often in practice. Then say you profile before arguing from complexity.",
    },
  },
  {
    id: "c-10",
    track: ["job"],
    region: ["us"],
    field: ["cs"],
    cat: "depth",
    diff: 3,
    q: {
      ko: "분산 시스템에서 '정확히 한 번 처리'가 왜 어려운지 설명해 주세요.",
      en: "Explain why exactly-once delivery is hard in a distributed system.",
    },
    asks: {
      ko: "분산 시스템의 근본 제약을 이해하는지. 메시지 큐를 써 봤다는 것과 그 보장의 의미를 아는 것은 다릅니다.",
      en: "Whether you understand the fundamental constraint. Having used a queue is not the same as knowing what its guarantee means.",
    },
    frame: {
      ko: "네트워크에서는 응답이 없을 때 '처리되지 않음'과 '처리됐지만 응답이 유실됨'을 구분할 수 없다는 점이 출발점입니다. 그래서 보내는 쪽은 재시도할 수밖에 없고, 재시도는 중복을 만듭니다. 실무의 답은 정확히 한 번 전달이 아니라 '최소 한 번 전달 + 멱등한 처리'입니다. 멱등성을 만드는 방법을 댑니다. 요청마다 고유 키를 받아 중복을 저장소에서 거르기, 처리와 오프셋 커밋을 한 트랜잭션에 묶기, 자연 멱등 연산으로 바꾸기(증가 대신 절대값 설정). 그리고 일부 시스템이 말하는 정확히 한 번은 특정 경계 안에서만 성립한다는 점을 짚습니다.",
      en: "Start from the fact that on a network you cannot distinguish not processed from processed but the acknowledgement was lost. So the sender must retry, and retries create duplicates. The practical answer is not exactly-once delivery but at-least-once delivery with idempotent processing. Then how you get idempotence: a client-supplied key with a dedup store, committing the effect and the offset in one transaction, or rewriting the operation to be naturally idempotent, such as setting an absolute value instead of incrementing. Note that the exactly-once some systems advertise holds only inside a particular boundary.",
    },
  },
  {
    id: "c-11",
    track: ["job"],
    region: ["kr"],
    field: ["cs", "ml"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "코드 리뷰에서 무엇을 먼저 보나요?",
      en: "What do you look at first in a code review?",
    },
    asks: {
      ko: "협업 품질에 대한 기준이 있는지. 리뷰를 해 본 사람과 받기만 한 사람이 갈립니다.",
      en: "Whether you have a standard for collaborative quality. It separates people who have reviewed from people who have only been reviewed.",
    },
    frame: {
      ko: "순서를 말합니다. ① 이 변경이 풀려는 문제가 설명되어 있는지 ② 설계 수준의 선택(이 레이어가 맞는지, 되돌릴 수 있는지) ③ 경계 조건과 실패 경로 ④ 테스트가 실제로 그 동작을 잡는지 ⑤ 읽는 사람이 6개월 뒤에 이해할 수 있는지. 스타일은 자동화로 넘긴다고 말합니다. 그리고 '차단하는 의견'과 '제안'을 표시해서 구분한다고 덧붙이면 리뷰를 해 본 사람으로 읽힙니다.",
      en: "Give the order: whether the change states the problem it solves, the design-level choices (right layer, reversible), boundary conditions and failure paths, whether the tests actually pin the behaviour, and whether someone will understand it in six months. Say style goes to automation. Adding that you mark which comments are blocking and which are suggestions reads as someone who has done it.",
    },
  },
  {
    id: "c-12",
    track: ["phd", "job"],
    region: ["us", "kr"],
    field: ["cs", "ml", "neuro"],
    cat: "craft",
    diff: 2,
    q: {
      ko: "6개월 뒤의 본인이 재현할 수 있도록 실험을 어떻게 관리하나요?",
      en: "How do you organise experiments so that you in six months can reproduce them?",
    },
    asks: {
      ko: "연구 위생. 논문 마감 2주 전에 어떤 사람이 되는지를 예측하는 질문이기도 합니다.",
      en: "Research hygiene. It also predicts who you become two weeks before a deadline.",
    },
    frame: {
      ko: "구체적인 장치를 댑니다. 설정을 코드가 아니라 파일로 분리하고 그 파일을 결과와 함께 저장, 커밋 해시와 데이터 버전을 결과에 기록, 시드 고정과 비결정성 원인 기록, 실행마다 디렉터리 하나에 로그·설정·지표·산출물을 함께, 지표는 사람이 읽는 표가 아니라 기계가 읽는 형식으로 적재, 그리고 '논문 표의 숫자 하나에서 그걸 만든 실행까지 역추적되는가'를 기준으로 삼는다고 말합니다. 마지막 기준 하나로 답을 닫으면 강합니다.",
      en: "Name concrete mechanisms: configuration in a file rather than in code and stored with the result, the commit hash and data version recorded alongside the numbers, fixed seeds with the remaining sources of nondeterminism written down, one directory per run holding logs, config, metrics and artifacts, metrics appended in a machine-readable form rather than a pretty table, and the test that any number in a paper table can be traced back to the run that made it. Closing on that single test is the strong move.",
    },
  },
];
