# 명운 AI (Myeongun AI)

사주 계산 엔진과 OpenAI 해석을 분리한 AI 사주 상담 웹 서비스 MVP입니다.



## 기능

- 출생 정보 입력 (양력/음력, 윤달, 출생 시간 모름 지원)
- 사주 명식 계산 (년·월·일·시주, 십성, 십이운성, 합충, 대운·세운)
- 3가지 상담: 기본 사주 / 연애 / 성공운
- 2가지 상담가: 냉철형 / 공감형
- OpenAI 구조화 JSON 분석 + 추가 질문 채팅

## 시작하기

```bash
cd myeongun-ai
npm install
cp .env.example .env.local
# .env.local에 OPENAI_API_KEY 설정 (없으면 데모 분석 표시)
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 계산 정책 (MVP)

- 표준시 기준 (태양시 보정 없음)
- 일주 23시 변경
- 용신/희신 참고값 (confidence 포함)

## API


| Route                 | 설명         |
| --------------------- | ---------- |
| `POST /api/calculate` | 사주 계산만     |
| `POST /api/analyze`   | 계산 + AI 분석 |
| `POST /api/chat`      | 추가 질문      |




## 테스트

```bash
npm run test
npm run build
```



## 배포 (Vercel)

1. GitHub에 푸시
2. Vercel에서 Import
3. 환경 변수 `OPENAI_API_KEY` 설정



## 프로젝트 구조

```
app/           # 페이지 및 API Routes
lib/saju/      # 사주 계산 엔진
lib/ai/        # OpenAI 연동
components/    # UI 컴포넌트
```

