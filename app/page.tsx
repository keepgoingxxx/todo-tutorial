import Link from "next/link"

import { TodoApp } from "@/components/todo-app"

export default function Page() {
  return (
    <div className="min-h-svh bg-[radial-gradient(ellipse_at_top,var(--accent),transparent_60%)]">
      <main className="mx-auto flex w-full max-w-lg flex-col gap-8 px-5 pt-20 pb-16">
        <h1 className="bg-gradient-to-br from-primary to-violet-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
          해야할일
        </h1>
        <TodoApp />
        <Link
          href="/guide"
          className="text-center text-sm text-muted-foreground hover:text-foreground"
        >
          사용법 보기
        </Link>
      </main>
    </div>
  )
}
