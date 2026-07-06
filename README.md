# AI Calendar

회의 시간을 잡는 과정에서 빈 시간이 아니라 **가장 참석하기 좋은 시간을 추천**하는 AI Calendar.

## Problem

PM은 팀원들의 캘린더를 확인하고, 비어있는 시간을 찾은 후에도 Slack에서 "이 시간 괜찮으세요?"를 반복해서 물어봐야 합니다. 캘린더는 일정만 보여줄 뿐, 회의 참석 여부를 결정하는 **맥락(Context)**을 제공하지 못합니다.

## Solution

캘린더에 **참석 가능성(Context)**을 추가합니다. AI는 일정, 업무 집중도, 이동 가능한 일정, 참석 상태를 분석하여 회의 시간을 추천합니다.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Zustand
- **Animation**: Framer Motion
- **Icons**: Lucide Icons
- **Data**: Mock Data (no backend)

## Features

### 1. Calendar
- 월간/주간 캘린더 뷰
- 일정 카드 (이동 가능 토글 포함)
- Floating "+" 버튼

### 2. AI Meeting Creation
- **Step 1**: 회의 제목, 길이 입력
- **Step 2**: 참석자 선택
- **Step 3**: AI 추천 시간 리스트 (순차적 로딩 애니메이션)
- **Step 4**: 추천 상세 (참석자별 상태, 일정 이동 가능 여부)
- **Step 5**: 참석 확인 / 회의 생성

### 3. AI Recommendation
- 참석 가능성 점수 (★★★★★)
- 참석자별 상태 분석 (가능 / 조정 가능 / 어려움)
- 일정 이동 가능 여부 반영
- 업무 집중도 고려

### 4. Meetings
- 내가 만든 회의 목록
- 참석 요청 목록 (참석 / 조정 요청 버튼)

### 5. Profile
- 근무시간 설정
- 회의 선호시간 선택
- 알림 설정

## Design Principles

- Google Calendar, Linear, Notion 미니멀 디자인 참고
- 화이트 기반, Rounded, 8px Grid
- Soft Shadow, Card UI
- Primary Blue / Success Green / Warning Orange / Danger Red
- Dark Mode 지원
- iOS 375px~393px 반응형

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── calendar/           # Calendar page + create flow
│   ├── meetings/           # Meetings page
│   └── profile/            # Profile page
├── components/
│   ├── ui/                 # Base UI components
│   ├── layout/             # App shell, Bottom Nav
│   ├── calendar/           # Calendar components
│   ├── meeting/            # Meeting creation components
│   └── shared/             # Shared components
├── lib/
│   ├── types.ts            # TypeScript types
│   ├── mock-data.ts        # Mock data
│   ├── ai-algorithm.ts     # AI recommendation algorithm
│   ├── store.ts            # Zustand store
│   └── utils.ts            # Utility functions
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## AI Algorithm Logic

1. 겹치는 일정 제거
2. 이동 가능한 일정 제외
3. 집중 업무 제외
4. 참석 부담 계산
5. 추천 점수 생성
6. 추천 순위 생성

각 추천 결과에는 **이유**(reason)를 함께 표시합니다.
