# 우리 반 급식 데이터 실험실

Ⅱ. 인공지능과 학습 · 데이터 3차시 활동용 웹앱입니다.
흐름: 급식표(2차 자료) 확인 → 메뉴를 범주로 나누기 → 데이터 종류 고르기 → 설문 만들기 → 설문 응답(1차 자료) → 계획서·발표·평가

## 파일
- `index.html` 화면 전체
- `api/meal.js` 급식 조회 서버 함수 (나이스 인증키를 숨겨서 호출)
- `supabase.sql` 설문·응답·평가를 저장할 표
- `.env.example` 환경변수 예시

## 배포
1. 이 폴더를 깃허브에 올립니다. (인증키는 절대 올리지 않기)
2. Vercel에서 저장소를 가져온 뒤 Settings → Environment Variables에
   `NEIS_KEY`(인증키), `NEIS_ATPT`(D10), `NEIS_SCHUL`(7251020)을 넣고 Redeploy.
3. (선택) Supabase에서 `supabase.sql`을 실행하고, `index.html` 맨 위의
   `SUPABASE_URL`, `SUPABASE_ANON_KEY`를 채우면 반 전체 응답이 모입니다.
   비워 두면 각 기기에만 저장되는 연습 모드로 동작합니다.

글꼴: 오뮤 다예쁨체(눈누, CDN으로만 불러옴 — 글꼴 파일을 저장소에 넣지 않음), Pretendard.
