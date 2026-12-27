import type { ReactNode } from "react";

export function Directory({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
        <h1 className="mb-5 text-3xl font-bold sm:text-5xl">{title}</h1>
        {children}
      </section>
    </main>
  );
}
