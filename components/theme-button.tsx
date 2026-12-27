"use client";

export function ThemeButton() {
  return (
    <button className="theme-button grid size-11 shrink-0 place-items-center rounded-xl border border-white/30 text-xl hover:bg-white/10"
      onClick={() => {
        const root = document.documentElement;
        const theme = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = theme;
        try { localStorage.setItem("chelsea-hub:theme", theme); } catch { /* Session only. */ }
      }}>
      <span className="sun"><span aria-hidden="true">☀</span><span className="sr-only">ライトモードに切り替え</span></span>
      <span className="moon"><span aria-hidden="true">☾</span><span className="sr-only">ダークモードに切り替え</span></span>
    </button>
  );
}
