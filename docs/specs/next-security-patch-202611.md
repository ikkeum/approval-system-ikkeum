# Next.js 15 보안 패치

> 상태: **[구현완료]**
> 최종 수정: 2026-11-21
> 최종 세션: 2026-11-21 · 에이전트: Codex

## 동작

- `next`와 `eslint-config-next`를 `15.5.29`로 고정하고 npm 잠금 파일을 갱신한다. Next.js가 설치하는 `@next/*` 패키지도 같은 버전으로 해석되어야 한다.
- Vitest는 설치된 `next/package.json`에서 버전을 읽는다. 안정 버전 `15.5.29` 이상은 통과한다. `15.1.11` 같은 하위 버전과 `15.5.29-canary.1` 같은 사전 릴리스는 실패한다.

## 조건과 범위

- 변경 파일은 `package.json`, `package-lock.json`, `tests/next-version.test.ts` 및 스펙·변경 이력이다. React의 기존 버전은 peer 요구사항에 맞으면 유지한다. `sharp`는 별도 버전 강제가 있을 때만 조정한다.
- `origin/main` 기준 커밋과 패치 커밋을 동일한 맥북 환경에서 비교한다. 가짜 Supabase 값과 쿠키 없는 로컬 GET 요청으로 `/`, `/login`, `/dashboard`를 점검한다.
- 이 작업의 반영 범위는 로컬 커밋이다. 작업을 되돌릴 경우 해당 커밋을 `git revert`하고 `npm ci`로 잠금 파일과 설치 상태를 맞춘다.

## 완료 기준

- `npm test -- tests/next-version.test.ts`가 `15.1.11`에서 실패하고, `15.5.29`에서 통과한다.
- 패치의 `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` 결과와 두 버전의 `npm run start` GET 응답 코드를 확인한다. 기준 커밋에 있던 실패는 보고한다.

## 검증 결과

- macOS arm64, Node.js 22.18.0, npm 11.19.0에서 `npm ci`, lint, 타입 검사, 프로덕션 빌드가 패치 전후 모두 통과했다. 패치 버전의 `npm ci` 전후 잠금 파일 해시가 일치했다.
- 가드는 설치된 `15.1.11`에서 예상대로 실패했고 `15.5.29`에서 통과했다. 기준 버전은 기존 테스트 22개를, 패치 버전은 가드를 포함한 23개를 모두 통과했다.
- `npm run start`에서 쿠키 없는 GET 응답과 리다이렉트 목적지가 일치했다. `/`와 `/dashboard`는 로그인으로 307, `/login`은 200을 반환했다.
- 잠금 파일의 `@next/*`는 모두 `15.5.29`이며 `sharp`는 Next.js의 선택적 의존성으로 `0.35.5`가 설치됐다. React와 React DOM은 `19.0.0`을 유지했다.

## 변경 이력

- 2026-11-21 Next.js 보안 업데이트 범위와 검증 기준 작성.
- 2026-11-21 Next.js `15.5.29` 설치 및 로컬 검증 완료.
