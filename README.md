# Interview Studio

한국어·영어 면접 연습 앱. 대학원 진학과 취업 면접을 위한 질문 은행, 반복 학습, 지원 현황 관리와 학습 기록을 제공합니다.

**사이트:** https://OpenProjectArchive.github.io/Interview-Studio/

## 로컬 실행

Node.js 22 이상을 사용합니다.

```sh
npm ci
npm run build
node scripts/serve.mjs
```

브라우저에서 http://localhost:4321 에 접속합니다. 코드 수정 후에는 `npm run build`를 다시 실행합니다.

```sh
npm run typecheck
```

## 배포

`main`에 push하면 GitHub Actions가 타입 검사와 프로덕션 빌드를 실행하고 `dist`를 GitHub Pages에 배포합니다. 저장소 Settings → Pages의 Source는 **GitHub Actions**로 설정합니다. 빌드 결과의 상대 경로와 hash 기반 탐색으로 `/Interview-Studio/` 경로에서도 동작합니다.

## 데이터와 기능

- 학습 기록, 답변, 지원 정보는 현재 브라우저의 localStorage에 저장됩니다. 기기 간 자동 동기화는 지원하지 않습니다. 백업/복원 기능으로 데이터를 옮길 수 있습니다.
- Claude 아티팩트 런타임의 AI 피드백, 공고 분석, 음성 기능은 해당 런타임이 제공될 때만 활성화됩니다. GitHub Pages에서는 관련 버튼이 숨겨지며 기본 면접 연습과 기록 기능을 사용할 수 있습니다.
- 별도의 API 키나 백엔드 서버는 필요하지 않습니다. 글꼴은 jsDelivr에서 로드합니다.

## 라이선스

저장소의 [LICENSE](LICENSE)를 확인하세요.
