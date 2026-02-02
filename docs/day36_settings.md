# Day 36 환경설정 가이드

## 프로젝트 정보

| 항목 | 내용 |
|------|------|
| Day | 36 |
| 목적 | 디자인 시스템 워크플로우 통합 테스트 |
| 앱 주제 | 한국 식당 웹사이트 |
| 난이도 | Level 2 (프로세스 검증 목적) |
| 기술 스택 | Next.js + TypeScript + Tailwind CSS |
| 테스트 대상 | frontend-design 스킬 + Design System First 접근법 |

---

## 1. 사전 준비

### 1-1. 프로젝트 폴더 생성

```bash
mkdir day36_restaurant_landing
cd day36_restaurant_landing
```

### 1-2. Next.js 프로젝트 초기화

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

선택 옵션:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- src/ directory: Yes
- App Router: Yes
- Turbopack: Yes (기본값)

### 1-3. 초기 빌드 확인

```bash
npm run build
```

> ✅ 빌드 성공 확인 후 다음 단계 진행

---

## 2. Claude Code 환경설정

### 2-1. Claude Code 실행

```bash
claude
```

### 2-2. frontend-design 스킬 설치

```bash
# Claude Code 내에서
/plugins
# → Add marketplace 선택
# → Anthropic 공식 마켓플레이스 URL 입력
# → frontend-design 스킬 설치 (I 키)
```

### 2-3. 스킬 설치 확인

```bash
/skills
# → frontend-design 스킬이 목록에 표시되는지 확인
```

> ⚠️ 스킬이 안 보이면 Claude Code 재시작 후 다시 확인

---

## 3. 레퍼런스 이미지 수집

### 3-1. 폴더 구조 생성

```bash
mkdir -p docs/design/references
```

### 3-2. Dribbble에서 레퍼런스 수집

1. https://dribbble.com 접속
2. 만들 앱 주제로 검색 (예: "restaurant", "cafe", "dashboard")
3. 마음에 드는 디자인 2~3개 선택
4. 이미지 저장 → `docs/design/references/1.png`, `2.png`, `3.png`

### 3-3. 레퍼런스 선택 기준

- 전체 레이아웃이 보이는 것 (상세 컴포넌트 X)
- 컬러 톤이 명확한 것
- 타이포그래피 스타일이 뚜렷한 것
- 2~3장이면 충분 (너무 많으면 방향성 혼란)

---

## 4. 프로젝트 폴더 구조

```
day36_restaurant_landing/
├── docs/
│   ├── design/
│   │   └── references/        ← 레퍼런스 이미지 (수동)
│   │   # 아래는 Step 1에서 자동 생성됨
│   │   # ├── style-guide.md
│   │   # ├── design-tokens.md
│   │   # └── component-specs.md
│   ├── SRS.md                 ← SRS 단계
│   ├── REQUIREMENTS.md        ← Clarify 후 생성
│   └── IMPLEMENTATION.md      ← Co-pilot 검증 후 생성
├── src/
│   └── app/                   ← Next.js App Router
├── public/                    ← 이미지 저장 (WebP 변환 후)
├── CLAUDE.md                  ← 60줄 이내
├── package.json
└── tsconfig.json
```

---

## 5. 워크플로우 맵핑

### 기존 Knack 50 프로세스 + 디자인 시스템 통합

```
[환경설정] ← 지금 이 단계
    ├── Next.js 세팅 ✅
    ├── frontend-design 스킬 설치 ✅
    └── 레퍼런스 이미지 수집 ✅
         ↓
[SRS] SRS.md 작성
    └── 기능 요구사항 + "디자인 방향: docs/design/references/ 참조" 명시
         ↓
[Clarify #1] 요구사항 확인
    └── 기능 Clarify + 디자인 톤앤매너 방향성 확인
         ↓
[Document Generate]
    ├── REQUIREMENTS.md (기능)
    └── ★ Design System 생성 (신규)
        └── 프롬프트: Step 1 실행
            "docs/design/references/에 있는 레퍼런스 이미지를 분석해줘.
             docs/design/에 스타일 가이드, 디자인 토큰, 컴포넌트 스펙을
             포함한 완전한 디자인 시스템을 만들어줘.
             frontend-design 스킬을 활용해서 작업해줘."
         ↓
[CLAUDE.md] 생성
    └── 디자인 시스템 경로 참조 추가
        "Design System: docs/design/ 의 토큰과 스펙을 반드시 따를 것"
         ↓
[IMPLEMENTATION.md] 작성
    └── 컴포넌트별 디자인 스펙 반영
         ↓
[Clarify #2] Co-pilot 검증 (유일한 검증 포인트)
    └── 기술 검증 + 디자인 시스템 정합성 확인
         ↓
[구현] 중단 없이 진행
    └── npm run build 각 페이즈 완료 시 검증
```

---

## 6. 검증 포인트 (이 테스트에서 확인할 것)

### 6-1. Design System 품질
- [ ] 레퍼런스 이미지의 톤이 디자인 토큰에 반영되었는가
- [ ] 컬러 팔레트가 일관성 있는가
- [ ] 타이포그래피 스케일이 합리적인가

### 6-2. 구현 반영도
- [ ] 생성된 디자인 토큰이 실제 구현에 적용되었는가
- [ ] 페이지 간 스타일 일관성이 유지되는가
- [ ] generic AI slop이 아닌 레퍼런스에 가까운 결과인가

### 6-3. 워크플로우 호환성
- [ ] 기존 프로세스에 자연스럽게 녹아드는가
- [ ] 추가 시간이 얼마나 드는가 (Document Generate에서 +몇 분)
- [ ] CLAUDE.md에 디자인 시스템 참조가 효과적인가

### 6-4. 빌드 안정성
- [ ] npm run build 에러 없음 (Day 12 이후 유지 중인 zero error)
- [ ] TypeScript 타입 에러 없음

---

## 7. 다음 단계

환경설정 완료 후:
1. **앱 주제: 한국 식당** → SRS.md 작성
2. **레퍼런스 이미지 수집** → docs/design/references/ (Dribbble에서 한식/Korean restaurant 검색)
3. **SRS → Clarify #1 진행**
4. **Document Generate + Design System 생성**
5. **나머지 프로세스 그대로 진행**

---

## 변경 이력

| 날짜 | 내용 |
|------|------|
| 2026-02-02 | 초안 작성 |