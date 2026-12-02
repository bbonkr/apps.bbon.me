⚠️ SCOPE — 이 파일은 오직 `dev-workflow:dev-pr-code-review` 스킬이 실행되는 그 순간에만 적용됩니다.
다른 스킬, 다른 작업, 일반 대화에는 이 내용을 절대 적용하지 마세요.
이 파일이 컨텍스트에 로드되어 있다는 사실 자체가 "지금 이 규칙을 써도 된다"는 신호가 아닙니다 —
반드시 `dev-workflow:dev-pr-code-review` 스킬 호출 여부를 먼저 확인한 뒤에만 적용하세요.

<!-- markdownlint-disable-file MD013 MD041 -->
<!-- 이유: SCOPE 경고를 첫 줄에 두어야 하고(전역 규칙), 명령어 예시 줄을 줄바꿈하면 읽기 어렵습니다. 다른 규칙은 그대로 적용합니다. -->

# dev-workflow:dev-pr-code-review 스킬 규칙

## GitHub 코멘트 작성 규칙

- `gh issue comment --body "...\n..."` 또는 `gh pr comment --body "...\n..."`처럼 이스케이프 문자열(`\n`)을 직접 본문에 넣는 방식을 금지합니다.
- 코멘트 본문은 반드시 파일 기반으로 작성합니다.
  - 권장: `cat <<'EOF' > /tmp/comment.md`로 본문 생성 후 `gh pr comment ... --body-file /tmp/comment.md`
  - 인라인/리뷰 코멘트도 동일 원칙을 적용하여 body를 파일에서 로드해 API 호출합니다.
  - 기존 코멘트 수정 시: `gh api ... --method PATCH --input <json>` 형태를 사용하고 `json.body`는 파일에서 로드합니다.
- 코멘트 등록/수정 직후에는 `gh api ... --jq '.body'` 또는 웹 링크 확인으로 줄바꿈이 실제 개행으로 반영되었는지 검증합니다.
