# 링크나무

내 모든 링크를 한 페이지에 모아 하나의 URL로 공유하는 Link in Bio 서비스입니다.

## 기능

- 프로필 표시: 이름, 한 줄 소개, 프로필 사진
- 링크 카드 목록: 클릭하면 새 탭으로 열림
- 링크별 클릭 수 집계 (MongoDB Atlas에 저장)
- 모바일 우선 반응형 디자인
- 공유용 OG/Twitter 메타데이터 (미리보기 이미지는 프로필 사진)

## 기술 스택

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- MongoDB Atlas (`mongodb` 드라이버)
- Vercel (배포)

## 실행 방법

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 값을 채워 넣습니다
npm run dev                  # http://localhost:3000
```

다른 스크립트: `npm run build`, `npm start`, `npm run lint`

## 환경변수

| 이름 | 필수 | 설명 |
| --- | --- | --- |
| `MONGODB_URI` | 예 | MongoDB Atlas 연결 문자열. 클릭 수 저장에 쓰입니다. |
| `MONGODB_DB` | 아니오 | DB 이름. 기본값은 `linknamu`입니다. |
| `NEXT_PUBLIC_SITE_URL` | 아니오 | 배포 도메인(예: `https://example.com`). 없으면 `VERCEL_URL`, 그다음 `localhost`를 씁니다. |

실제 값은 `.env.local`(로컬)이나 Vercel 환경변수에만 두고, 커밋하지 마세요.

## 프로필과 링크 수정

`src/lib/profile.ts`만 고치면 페이지에 반영됩니다.

- `profile`: 이름, 소개, 사진 경로(`public/` 아래 파일)
- `links`: 링크 목록

**주의:** 각 링크의 `id`는 클릭 수 집계 키입니다. 한 번 정한 `id`는 바꾸지 마세요. 바꾸면 기존 클릭 기록과 연결되지 않습니다. 링크를 삭제해도 DB의 기록은 남습니다.

## 구조

```
src/
  app/
    layout.tsx          # 메타데이터 (OG/Twitter)
    page.tsx            # 메인 페이지
    api/click/route.ts  # GET: 전체 클릭 수, POST: 클릭 1 증가
  components/           # ProfileHeader, LinkList, LinkCard
  lib/
    profile.ts          # 프로필과 링크 설정
    mongodb.ts          # MongoDB 연결 (개발 중 재사용)
public/                 # 프로필 사진 등 정적 파일
```

## 배포 (Vercel)

1. GitHub 저장소를 Vercel 프로젝트로 가져옵니다.
2. 환경변수 `MONGODB_URI`, `MONGODB_DB`(선택), `NEXT_PUBLIC_SITE_URL`(선택)을 설정합니다.
3. MongoDB Atlas의 네트워크 접근 목록에 Vercel 접근을 허용합니다.
4. 배포 후 링크를 눌러 클릭 수가 올라가는지 확인합니다.
