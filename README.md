# Persona Cards – Flip · Select · Print

카드 클릭 시 뒤집기(Flip), 체크로 다중 선택(1–6개), 선택 카드만 출력(Print) 할 수 있는 페르소나 카드 웹앱.
기본 테마는 핑크 계열 파스텔톤입니다. 🌸

## ✨ Features

- 🎴 **부드러운 3D 카드 플립 인터랙션**
- ✅ **체크 배지로 선택/해제** (최대 6개)
- 🎨 **팔레트 버튼으로 톤 변경** (파스텔 위주)
- 🖨️ **선택 카드만 프린트 레이아웃**
- ♿ **기본 접근성 라벨 및 키보드 포커스 고려**

## 🌈 Pastel Pink Theme

기본 팔레트(프로젝트에서 순환하여 사용):

- `from-rose-200 to-rose-100`
- `from-pink-300 to-pink-200`
- `from-fuchsia-200 to-fuchsia-100`

보조 색: `#FFD6E7`, `#FFC0CB`, `#F8BBD0`, `#FCE4EC`

Tailwind 예시:
```jsx
<div className="bg-gradient-to-br from-rose-200 to-rose-100 rounded-2xl p-6">
  {/* Card content */}
</div>
```

### 테마 토큰(선택): `src/styles/theme.css`

```css
:root {
  --pink-50:  #fff1f6;
  --pink-100: #ffe5ef;
  --pink-200: #ffd6e7;
  --pink-300: #ffc0cb; /* classic pink */
  --pink-400: #f8a1c4;
  --ink-900:  #111827; /* text */
}
```

## 📦 Tech Stack

- **React** + **Vite** + **TypeScript**
- **Tailwind CSS** (유틸리티 클래스)
- **Lucide Icons** (간결한 아이콘)

## 🚀 Quick Start

```bash
# 1) 설치
npm i

# 2) 개발 서버
npm run dev

# 3) 프로덕션 빌드
npm run build

# 4) 미리보기
npm run preview
```

### Tailwind 기본 설정(확인용):

```js
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

`src/index.css`:
```css
@import "tailwindcss";
```

## 🧭 App Structure

```
src/
├─ App.tsx            # 메인 UI (그리드/프린트 모드, 팔레트, 선택 상태)
├─ components/
│  └─ PersonaCard.tsx # 카드(앞/뒤) + Flip + Select
├─ data/personas.ts   # 카드 텍스트/불릿 정의
├─ index.css          # Tailwind 지시자
└─ main.tsx           # 엔트리
```

## 🧩 How to Customize

### 1) 카드 텍스트 변경

`src/App.tsx`에서 `BASE_PERSONAS` 배열의 `title`, `quote`, `bullets`만 수정하면 즉시 반영.

```typescript
const BASE_PERSONAS = [
  { 
    id: "hacker", 
    title: "Hacker", 
    quote: "작동하는 게 최고다.", 
    bullets: [...] 
  },
  // ...
];
```

### 2) 핑크 톤 강화

`PALETTES` 배열에 핑크 톤을 더 추가/교체:

```typescript
const PALETTES = [
  [
    "from-rose-200 to-rose-100",
    "from-pink-300 to-pink-200",
    "from-fuchsia-200 to-fuchsia-100",
    "from-rose-300 to-rose-200",
    "from-pink-200 to-pink-100",
    "from-rose-100 to-white",
  ],
  // 다른 팔레트도 유지 가능
];
```

### 3) 선택 개수 제한 변경

`toggleSelect` 내부 `if (next.size >= 6)` 값을 바꾸면 됨.

## 🖨️ Print Tips

- 브라우저 인쇄 미리보기에서 여백을 "좁게" 또는 "없음"으로 두면 카드가 크게 보입니다.
- 컬러 인쇄 시 프린터 설정에서 배경 그래픽을 켜야 그라데이션이 유지됩니다.

## 📸 Screenshots

실제 스크린샷 파일을 `docs/` 폴더에 넣고 경로만 바꿔 주세요.

| Grid (Pink) | Print View |
|-------------|------------|
| ![Grid View](./docs/grid-view.png) | ![Print View](./docs/print-view.png) |

## 🌐 Deploy

- **Vercel**: 리포지토리 연결 → Framework: Vite → 자동 배포
- **GitHub Pages**: `vite.config.ts`에 `base` 설정 후 `gh-pages` 사용

## 🤝 Contributing

이슈/PR 환영! 텍스트 수정, 새로운 카드 추가, 다크모드/애니메이션 개선 등 기여해 주세요.

## 📜 License

MIT © 2025 Lumi (Seohyeon Baek)