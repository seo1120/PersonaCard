import React, { useMemo, useState } from "react";
import { Check, Printer, ArrowLeft, Palette } from "lucide-react";

// ─────────────────────────────────────────────────────────────
// Persona data (feel free to edit text)
// ─────────────────────────────────────────────────────────────
const BASE_PERSONAS = [
  {
    id: "solo",
    title: "Solo Entrepreneur",
    quote: '"내가 만든 건 언젠가 서비스가 된다."',
    bullets: [
      "작은 기능도 창업 서비스의 씨앗",
      "혼자서도 기획·개발·디자인까지 책임지는 태도",
      "완벽보다 실행 우선",
    ],
  },
  {
    id: "hacker",
    title: "Hacker",
    quote: '"작동하는 게 최고다."',
    bullets: [
      "문제를 만나면 끝까지 해결한다 (AI, 구글링 등 활용)",
      "빠르게 프로토타입을 만든다",
      "완벽한 코드보다 돌아가는 코드를 우선한다",
    ],
  },
  {
    id: "designer",
    title: "Designer",
    quote: '"사람이 쓰기 편해야 진짜 완성이다."',
    bullets: [
      "일관된 UX 패턴과 접근성",
      "타깃 사용자의 여정에 집중",
      "픽셀보다 흐름(Flow) 우선",
    ],
  },
  {
    id: "engineer",
    title: "Engineer",
    quote: '"안정된 구조가 좋은 서비스의 힘이다."',
    bullets: [
      "데이터 흐름과 기능 구현 책임",
      "버그를 잡고, 안정적인 코드 유지",
      "팀의 기술적 신뢰를 만든다",
    ],
  },
  {
    id: "storyteller",
    title: "Storyteller",
    quote: '"이 서비스는 왜 필요한가?"',
    bullets: [
      "문제 → 해결책 → 임팩트 내러티브",
      "Before/After를 시각적으로 설명",
      "데이터로 가설 검증",
    ],
  },
  {
    id: "explorer",
    title: "Explorer",
    quote: '"새로운 도구와 길을 두려워하지 않는다."',
    bullets: [
      "미지 영역을 탐색하는 실험 문화",
      "러닝 로그와 회고 습관",
      "작게 시작해 점진적 확장",
    ],
  },
] as const;

// 3개의 팔레트(색상 변경 버튼으로 순환)
const PALETTES: string[][] = [
  [
    "from-pink-200 to-pink-100",
    "from-rose-200 to-rose-100",
    "from-fuchsia-200 to-fuchsia-100",
    "from-purple-200 to-purple-100",
    "from-pink-300 to-pink-200",
    "from-rose-300 to-rose-200",
  ],
  [
    "from-amber-300 to-amber-200",
    "from-emerald-300 to-emerald-200",
    "from-violet-300 to-violet-200",
    "from-sky-300 to-sky-200",
    "from-pink-300 to-pink-200",
    "from-yellow-300 to-yellow-200",
  ],
  [
    "from-zinc-200 to-zinc-100",
    "from-zinc-200 to-zinc-100",
    "from-zinc-200 to-zinc-100",
    "from-zinc-200 to-zinc-100",
    "from-zinc-200 to-zinc-100",
    "from-zinc-200 to-zinc-100",
  ],
];

// 타입
type Persona = (typeof BASE_PERSONAS)[number];

type ViewMode = "grid" | "print";

export default function App() {
  // 색상 팔레트 인덱스
  const [paletteIdx, setPaletteIdx] = useState(0);
  // 선택된 카드 집합
  const [selected, setSelected] = useState<Set<string>>(new Set());
  // 각 카드 뒤집힘 상태
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  // 화면 모드 (그리드 / 프린트)
  const [mode, setMode] = useState<ViewMode>("grid");

  const personasWithTone: (Persona & { tone: string })[] = useMemo(() => {
    const tones = PALETTES[paletteIdx % PALETTES.length];
    return BASE_PERSONAS.map((p, i) => ({ ...p, tone: tones[i] }));
  }, [paletteIdx]);

  const toggleFlip = (id: string) =>
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (next.size >= 6) return prev; // 최대 6개
        next.add(id);
      }
      return next;
    });
  };

  const selectedList = personasWithTone.filter((p) => selected.has(p.id));

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {mode === "grid" ? (
        <main className="mx-auto max-w-6xl px-6 py-10">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold">페르소나 카드 선택</h1>
              <p className="text-neutral-500">당신에게 맞는 페르소나 카드를 선택하고 출력하세요</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPaletteIdx((i) => (i + 1) % PALETTES.length)}
                className="inline-flex items-center gap-2 rounded-xl border bg-white px-3 py-2 shadow-sm hover:bg-neutral-50"
              >
                <Palette size={18} /> 색상 변경
              </button>
            </div>
          </header>

          {/* 카드 그리드 */}
          <section className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {personasWithTone.map((p) => (
              <PersonaCard
                key={p.id}
                persona={p}
                flipped={!!flipped[p.id]}
                onFlip={() => toggleFlip(p.id)}
                selected={selected.has(p.id)}
                onSelect={() => toggleSelect(p.id)}
              />
            ))}
          </section>

          {/* 하단 바 */}
          <footer className="sticky bottom-4 mt-10 rounded-2xl border bg-white/80 p-4 shadow backdrop-blur">
            <div className="mx-auto flex max-w-3xl items-center justify-between">
              <div className="text-sm text-neutral-600">
                선택된 카드: <b>{selected.size}</b> (최대 6개)
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-white disabled:opacity-40"
                  onClick={() => setMode("print")}
                  disabled={selected.size === 0}
                >
                  <Printer size={18} /> 카드 출력하기
                </button>
              </div>
            </div>
          </footer>
        </main>
      ) : (
        <PrintView
          items={selectedList}
          onBack={() => setMode("grid")}
          onPrint={() => window.print()}
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Card (flip on click, checkbox-style select)
// ─────────────────────────────────────────────────────────────
function PersonaCard({
  persona,
  flipped,
  onFlip,
  selected,
  onSelect,
}: {
  persona: Persona & { tone: string };
  flipped: boolean;
  onFlip: () => void;
  selected: boolean;
  onSelect: () => void;
}) {
  const gradient = `bg-gradient-to-br ${persona.tone}`;

  return (
    <div className="relative">
      {/* 선택 토글 버튼 */}
      <button
        aria-label={selected ? `${persona.title} 선택 해제` : `${persona.title} 선택`}
        onClick={onSelect}
        className={`absolute -left-3 -top-3 z-20 grid h-9 w-9 place-items-center rounded-xl border bg-white shadow transition ${
          selected ? "border-neutral-900" : "border-neutral-200"
        }`}
      >
        <span
          className={`grid h-6 w-6 place-items-center rounded-md border text-white ${
            selected
              ? "border-neutral-900 bg-neutral-900"
              : "border-neutral-300 bg-white"
          }`}
        >
          {selected && <Check size={16} />}
        </span>
      </button>

      {/* 플립 카드 */}
      <div className="h-56 w-full [perspective:1000px]" onClick={onFlip}>
        <div
          className={`relative h-full w-full rounded-2xl border shadow transition-transform duration-500 [transform-style:preserve-3d] ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* 앞면 */}
          <div className={`absolute inset-0 ${gradient} rounded-2xl p-5 [backface-visibility:hidden]`}>
            <h3 className="mb-2 text-xl font-extrabold">{persona.title}</h3>
            <p className="mb-8 text-center text-lg font-semibold text-neutral-800">
              {persona.quote}
            </p>
            <p className="mt-auto text-center text-neutral-500">클릭하여 뒷면 보기</p>
          </div>

          {/* 뒷면 */}
          <div className="absolute inset-0 rounded-2xl bg-white p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <h3 className="mb-3 text-xl font-extrabold">{persona.title}</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {persona.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <p className="mt-5 text-center text-neutral-500">클릭하여 앞면 보기</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Print View (only selected cards, expanded)
// ─────────────────────────────────────────────────────────────
function PrintView({
  items,
  onBack,
  onPrint,
}: {
  items: (Persona & { tone: string })[];
  onBack: () => void;
  onPrint: () => void;
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8 print:px-0">
      {/* 상단 바 (print 숨김) */}
      <div className="mb-6 flex items-center justify-between print:hidden">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border bg-white px-3 py-2 shadow-sm hover:bg-neutral-50"
        >
          <ArrowLeft size={18} /> 돌아가기
        </button>
        <div className="text-lg font-bold">선택된 카드: {items.length}개</div>
        <button
          onClick={onPrint}
          className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-white"
        >
          <Printer size={18} /> 출력하기
        </button>
      </div>

      <h2 className="mb-6 text-center text-2xl font-extrabold">나의 페르소나 카드</h2>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {items.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-2xl border bg-white shadow">
            <div className={`border-b ${`bg-gradient-to-b ${p.tone}`} p-8`}>
              <h3 className="text-2xl font-extrabold">{p.title}</h3>
              <p className="mt-3 text-lg font-semibold text-neutral-800">{p.quote}</p>
            </div>
            <div className="p-8">
              <h4 className="mb-2 font-bold">행동 가이드:</h4>
              <ul className="list-disc space-y-1 pl-5">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* 인쇄 시에만 여백 추가 */}
      <div className="h-10 print:h-0" />
    </div>
  );
}