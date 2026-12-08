<!-- markdownlint-disable MD013 -->
<!-- 이유: 표와 한 줄 설명을 줄바꿈하면 에이전트와 사람이 읽기 어렵습니다. 다른 규칙은 그대로 적용합니다. -->

# CLAUDE.md

apps.bbon.me 는 작은 도구 여러 개를 모은 PWA 입니다.
Next.js App Router 와 정적 export(`output: 'export'`)로 만들고 Netlify 에 배포합니다.

## 명령어

| 명령어 | 설명 |
| :--- | :--- |
| `pnpm install --frozen-lockfile` | 의존성 설치. Node 버전은 `.nvmrc`(26)를 따릅니다. |
| `pnpm dev` | 개발 서버. 서비스 워커는 동작하지 않습니다. |
| `pnpm build` | `next build` 후 `scripts/build-service-worker.mjs` 를 실행합니다. 결과는 `out/` 에 생깁니다. |
| `pnpm lint` | `eslint .`. 경고도 출력되며 현재 0건입니다. |
| `pnpm exec tsc --noEmit` | 타입 검사 |
| `pnpm start` | `serve out`. `serve` 는 devDependency 입니다. |

`typescript` 는 `@typescript/typescript6`(TS 6) 별칭이고 `@typescript/native` 가 TS 7 입니다.
typescript-eslint 와 eslint-config-next 가 TS 6.1 미만만 지원하므로 `pnpm lint` 와 `next build` 는 TS 6 을, `pnpm exec tsc` 는 TS 7 을 씁니다(`pnpm exec tsc6` 은 TS 6).
두 도구가 TS 7 을 지원하면 별칭을 일반 `typescript` 로 되돌리고 `.github/dependabot.yml` 의 `typescript` ignore 를 지웁니다(추적: typescript-eslint#10940).
패키지를 올릴 때는 `pnpm peers check` 로 peer 범위를 대조합니다. `@typescript/native` unmet optional peer 경고는 알려진 경고입니다.

자동화 테스트는 없습니다.
변경 후에는 `pnpm build`, `pnpm lint`, `pnpm exec tsc --noEmit` 를 통과시키고, 화면 변경은 브라우저로 확인합니다.

## 구조

- `app/` 는 라우트입니다. 도구 하나가 `page.tsx` 하나이고 `/` 는 `/text-normalizer` 와 같은 페이지를 보여줍니다.
- `src/components/<이름>App/` 이 도구 구현이고 폴더마다 `appInfo.tsx` 가 있습니다.
- `src/appModules.ts` 가 사이드바 목록입니다. 도구를 추가할 때는 컴포넌트와 `appInfo.tsx` 를 만들고, `appModules.ts` 에 등록하고, `app/<경로>/page.tsx` 를 추가합니다.
- 도구의 제목은 `appInfo.title` 하나가 원본입니다. 사이드바, 페이지 `metadata.title`, 화면 제목이 모두 이 값을 씁니다. About 은 `appInfo` 가 없어 `About.tsx` 의 `aboutTitle` 을 씁니다.
- `'use client'` 는 훅이나 브라우저 API 를 직접 쓰면서 `app/**` 같은 서버 컴포넌트에서 직접 import 되는 경계 파일에만 붙입니다. `src/components/Layouts/*` 는 클라이언트 경계인 `AppShell` 안에서만 쓰이므로 붙이지 않습니다. 서버 컴포넌트(`About` 등)에서는 훅을 쓰는 파일이 섞인 `Layouts` 배럴(`index.ts`)이 아니라 `Layouts/Card` 처럼 파일을 직접 import 합니다.
- `next.config.mjs` 가 `package.json` 의 값을 환경 변수(`VERSION`, `TITLE`, `DESCRIPTION`)로 주입합니다. `GAID`(Google Analytics)는 Netlify 환경 변수 이름이므로 바꾸지 않습니다.

## 버전과 릴리스

- 버전의 원본은 `package.json` 의 `version` 입니다. 헤더와 페이지 제목(`... | Apps v1.4.0`)에 이 값이 표시됩니다.
- `main` 에 병합되면 `.github/workflows/build-and-tag.yml` 이 `v{version}` 태그와 릴리스를 만듭니다. 릴리스가 필요한 PR 은 버전을 올립니다.

## 주의할 점

- 서비스 워커는 production 빌드에서만 등록되고 모든 페이지를 사전 캐시합니다. `out/` 을 로컬에서 확인할 때 이전 빌드가 응답할 수 있으므로, 확인 전에 서비스 워커와 캐시를 지웁니다.
- `halfmoon` 은 불러올 때 `Element.prototype` 에 접근해서 서버 렌더링을 깨뜨립니다. `src/lib/halfmoon.ts` 로만 지연 로드합니다.
- `404.html` 은 모든 없는 경로에 대해 한 번만 미리 렌더링됩니다. 서버 HTML 이 요청 경로를 알 수 없으므로 경로 표시는 하이드레이션 이후에 브라우저에서 읽습니다.
- 옛 `/#/path` 링크는 `LegacyHashRedirect` 가 `/path` 로 옮깁니다. 같은 사이트의 경로만 허용하고 `//`, `/\` 로 시작하는 값은 막습니다.
- 다크 모드 깜박임을 막는 인라인 스크립트가 `halfmoon_preferredMode` 쿠키를 읽습니다. 보안 헤더(CSP)를 도입하면 이 스크립트에 해시가 필요합니다.

## 코드 스타일

`.prettierrc` 를 따릅니다. 들여쓰기 4칸, 작은따옴표, 세미콜론, 마지막 쉼표(`all`), 줄 길이 80 입니다.

## Git 과 PR

- PR 대상 브랜치는 `.claude/rules/dev-workflow.md` 의 `git.main_branch`(`main`)를 기준으로 합니다.
- 의존성 업데이트는 dependabot 이 `dev` 브랜치로 PR 을 만들고(`.github/dependabot.yml` 의 `target-branch: "dev"`), `dev` 에 모아 두었다가 `main` 으로 한 번에 병합합니다. 기능 PR 이 `main` 에 병합되면 `dev` 에 `main` 을 병합해 맞춰 둡니다. dependabot 은 대상 브랜치의 `package.json` 과 lock 파일을 기준으로 PR 을 만들기 때문입니다.
- 커밋과 PR 제목은 `feat: 요약 #이슈번호` 형식이고(`fix:`, `chore:` 포함) 영문으로 씁니다. 이슈와 PR 본문도 영문입니다.
- `out/`, `.next/`, `.work/`, `.work-archive/`, `.playwright-mcp/` 는 커밋하지 않습니다(`.gitignore` 에 있음).

## dev-workflow 플러그인

- 산출물은 `.work/` 에 쌓입니다. 직접 편집하지 말고 스킬이 기록하게 합니다.
- 승인(게이트)은 사용자만 합니다. `dev-implementation-review 구현 승인` 같은 승인 명령은 단계 전이만 하고, 푸시와 PR 생성은 사용자가 따로 요청할 때만 합니다.
- `use_work_dir_archiving` 은 `false` 로 둡니다. 완료 후에는 작업 디렉터리에서 `../.scripts/post-dev.sh` 를 실행해 `.work/` 를 `../.work/` 로 복사합니다. `true` 이면 `/dev-complete` 가 파일을 옮겨 버려서 복사할 원본이 없어집니다.
