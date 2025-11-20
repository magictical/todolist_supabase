# Vercel 배포 가이드

이 프로젝트를 Vercel에 배포하기 위한 단계별 가이드입니다.

## 1. Vercel 프로젝트 생성

1. [Vercel 대시보드](https://vercel.com/dashboard)로 이동합니다.
2. **"Add New..."** 버튼을 클릭하고 **"Project"**를 선택합니다.
3. **"Import Git Repository"** 섹션에서 방금 푸시한 `todolist_supabase` 레포지토리 옆의 **"Import"** 버튼을 클릭합니다.

## 2. 환경 변수 설정 (중요!)

배포 설정 화면에서 **"Environment Variables"** 섹션을 펼치고, 로컬 프로젝트의 `.env.local` 파일에 있는 값을 입력해야 합니다.

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `.env.local` 파일의 `NEXT_PUBLIC_SUPABASE_URL` 값 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `.env.local` 파일의 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 값 |

1. 위 두 개의 변수를 각각 입력하고 **"Add"**를 클릭하여 추가합니다.
2. 두 변수가 모두 목록에 추가되었는지 확인합니다.

## 3. 배포 시작

1. 다른 설정(Framework Preset 등)은 기본값(Next.js) 그대로 둡니다.
2. **"Deploy"** 버튼을 클릭합니다.
3. 배포가 완료될 때까지 기다립니다 (약 1-2분 소요).
4. 배포가 완료되면 축하 메시지와 함께 미리보기 이미지가 나타납니다. 이미지를 클릭하면 배포된 사이트로 이동합니다.

## 4. 문제 해결

- **배포 실패 시:** Vercel 로그를 확인하여 에러 메시지를 확인하세요. 대부분 환경 변수가 누락되었거나 잘못 입력된 경우입니다.
- **Supabase 연결 오류:** 배포된 사이트에서 데이터가 로드되지 않는다면 환경 변수가 올바르게 설정되었는지 다시 확인하세요. (Settings > Environment Variables)
