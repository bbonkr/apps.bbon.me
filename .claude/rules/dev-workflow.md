# dev-workflow 설정

## work_dir

.work

## git.main_branch

main

## gate_plan_auto_proceed

false

## gate_review_auto_proceed

false

## use_work_dir_archiving

false

## work_archive_dir

.work-archive

## 의존성 업데이트

의존성 업데이트는 dependabot 이 `dev` 브랜치로 PR 을 만들고,
`dev` 에 모아 두었다가 `main` 으로 한 번에 병합합니다.
(`.github/dependabot.yml` 의 `target-branch: "dev"`)

- 이 값은 `git.main_branch`(기능 작업 PR 의 대상, `main`)와 별개입니다.
  dependabot 설정을 `main` 으로 바꾸지 마세요.
- 기능 PR 이 `main` 에 병합되면 `dev` 에 `main` 을 병합해 맞춰 둡니다.
  dependabot 은 대상 브랜치의 `package.json` 과 lock 파일을 기준으로 합니다.
