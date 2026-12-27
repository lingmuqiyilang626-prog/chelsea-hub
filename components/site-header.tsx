"use client";

import Link from "next/link";
import { useRef } from "react";
import { ThemeButton } from "./theme-button";
import { sections } from "@/data/navigation";

export function SiteHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <header className="border-b border-white/15 bg-[#001489] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-1 px-3 py-2 sm:gap-3 sm:px-5">
        <Link href="/" className="py-2 text-base sm:text-xl font-bold tracking-tight">Chelsea Hub</Link>
        <nav className="hidden gap-6 text-sm font-semibold lg:flex" aria-label="主要ページ">
          <Link className="py-3" href="/players">選手図鑑</Link>
          <Link className="py-3" href="/lineup">ベスト11</Link>
          <Link className="py-3" href="/captains">歴代主将</Link>
          <Link className="py-3" href="/rankings">ランキング</Link>
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link href="/search" aria-label="サイト内検索" className="grid size-11 place-items-center rounded-xl hover:bg-white/10">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
            </svg>
          </Link>
          <ThemeButton />
        <button aria-label="メニュー" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}
          className="min-h-11 rounded-xl border border-white/30 px-3 text-sm font-bold hover:bg-white/10">
          <span aria-hidden="true">☰</span><span className="ml-2 hidden sm:inline">メニュー</span>
        </button>
        </div>
      </div>
      <dialog ref={menu} aria-label="サイトメニュー"
        className="m-auto max-h-[90dvh] w-[min(94vw,56rem)] rounded-2xl border border-white/20 bg-slate-950 text-white backdrop:bg-slate-950/80">
        <div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-slate-950 px-5 py-2">
          <Link className="py-3 font-bold" href="/" onClick={() => menu.current?.close()}>トップへ戻る</Link>
          <button className="min-h-11 px-3 text-blue-200" onClick={() => menu.current?.close()}>閉じる ×</button>
        </div>
        <nav className="grid gap-5 p-5 md:grid-cols-3" aria-label="すべてのページ">
          {sections.map(section => (
            <div key={section.title}>
              <h2 className="mb-2 text-sm font-bold text-blue-300">{section.title}</h2>
              {section.items.map(([title, href]) => (
                <a key={href} href={href} onClick={() => menu.current?.close()}
                  className="block border-t border-white/10 py-3 text-sm hover:text-blue-300">{title}</a>
              ))}
            </div>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
