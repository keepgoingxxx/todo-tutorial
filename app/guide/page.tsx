import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "사용법 안내 | 해야할일",
}

const STEPS = [
  {
    title: "할 일 추가",
    body: "입력창에 할 일을 적고 Enter를 누르면 목록에 추가됩니다. 빈 내용은 추가되지 않습니다.",
  },
  {
    title: "완료 표시",
    body: "항목 왼쪽의 체크박스를 누르면 완료 처리되고 취소선이 그어집니다. 다시 누르면 되돌릴 수 있습니다.",
  },
  {
    title: "내용 수정",
    body: "항목 글자를 더블클릭하면 수정할 수 있습니다. Enter 또는 다른 곳을 누르면 저장되고, Esc를 누르면 취소됩니다.",
  },
  {
    title: "삭제",
    body: "항목 오른쪽의 휴지통 버튼으로 삭제합니다. 데스크톱에서는 항목에 마우스를 올리면 나타납니다.",
  },
  {
    title: "필터로 모아 보기",
    body: "전체 · 진행중 · 완료 탭으로 원하는 상태의 할 일만 볼 수 있습니다.",
  },
  {
    title: "완료한 일 한 번에 지우기",
    body: "완료한 항목이 있으면 목록 아래에 “완료한 일 지우기” 버튼이 나타나 한꺼번에 삭제할 수 있습니다.",
  },
  {
    title: "저장",
    body: "할 일은 이 브라우저(localStorage)에 자동 저장되어 새로고침해도 유지됩니다. 다른 브라우저나 기기와는 공유되지 않습니다.",
  },
]

export default function GuidePage() {
  return (
    <div className="min-h-svh bg-[radial-gradient(ellipse_at_top,var(--accent),transparent_60%)]">
      <main className="mx-auto flex w-full max-w-lg flex-col gap-8 px-5 pt-20 pb-16">
        <Link
          href="/"
          className="-mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          할 일로 돌아가기
        </Link>
        <h1 className="bg-gradient-to-br from-primary to-violet-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
          사용법
        </h1>
        <ol className="flex flex-col gap-3">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border bg-card p-4 shadow-sm"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-semibold">{step.title}</h2>
                <p className="text-sm text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </div>
  )
}
