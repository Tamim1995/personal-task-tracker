"use client";

import { languageOptions, type Language } from "../lib/translations";
import { useLanguage } from "../lib/LanguageProvider";

type AppHeaderProps = { showTagline?: boolean; onLogout?: () => void };

export default function AppHeader({ showTagline = false, onLogout }: AppHeaderProps) {
  const { language, setLanguage, t, direction } = useLanguage();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9ebe7] pb-5">
      <a href="#" className="flex items-center gap-2.5 text-[18px] font-semibold tracking-[-.04em]">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#48775e] text-sm text-white">d</span>
        <span>daymark</span><span className="ms-1 text-xs font-normal tracking-normal text-[#929790]">{t.header.personal}</span>
      </a>
      <div className="flex flex-wrap items-center gap-3">
        {showTagline && <span className="hidden text-sm text-[#858a84] sm:block">{t.header.tagline}</span>}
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
