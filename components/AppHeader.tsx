"use client";

import { languageOptions, type Language } from "../lib/translations";
import type { UserRole } from "../lib/userStore";
import { useLanguage } from "../lib/LanguageProvider";

type AppHeaderProps = { showTagline?: boolean; user?: { username: string; role: UserRole }; onLogout?: () => void; sidebarOpen?: boolean; onSidebarToggle?: () => void };

export default function AppHeader({ showTagline = false, user, onLogout, sidebarOpen, onSidebarToggle }: AppHeaderProps) {
  const { language, setLanguage, t, direction } = useLanguage();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9ebe7] pb-5">
      <a href="#" className="flex items-center gap-2.5 text-[18px] font-semibold tracking-[-.04em]">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#48775e] text-sm text-white">d</span>
        <span>daymark</span><span className="ms-1 text-xs font-normal tracking-normal text-[#929790]">{t.header.personal}</span>
      </a>
      <div className="flex flex-wrap items-center gap-3">
        {onSidebarToggle && <button type="button" aria-expanded={sidebarOpen} aria-label={sidebarOpen ? t.modules.close : t.modules.open} onClick={onSidebarToggle} className="rounded-xl border border-[#e9ebe7] bg-white px-3 py-2 text-sm text-[#59645b]">☰ <span className="hidden sm:inline">{sidebarOpen ? t.modules.close : t.modules.open}</span></button>}
        {showTagline && <span className="hidden text-sm text-[#858a84] sm:block">{t.header.tagline}</span>}
        {user && <div className="flex items-center gap-2 text-xs"><span className="font-medium text-[#424842]">{user.username}</span><span className="rounded-full bg-[#edf2ed] px-2.5 py-1 text-[#55705c]">{user.role === "admin" ? t.management.admin : t.management.employee}</span></div>}
        <label className="flex items-center gap-2 rounded-xl border border-[#e9ebe7] bg-white px-3 py-2 text-sm text-[#59645b]">
          <span aria-hidden="true">◎</span><span className="sr-only">{t.header.language}</span>
          <select aria-label={t.header.language} value={language} onChange={(event) => setLanguage(event.target.value as Language)} dir={direction} className="max-w-28 cursor-pointer bg-transparent outline-none">
            {languageOptions.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
          </select>
        </label>
        {onLogout && <button type="button" onClick={onLogout} className="rounded-xl border border-[#e9ebe7] bg-white px-3 py-2 text-sm text-[#59645b] transition hover:bg-[#f3f4f0]">{t.header.logout}</button>}
      </div>
    </header>
  );
}
