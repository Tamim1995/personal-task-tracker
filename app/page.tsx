"use client";

import { useMemo, useState, type FormEvent } from "react";
import { languageOptions, type Language, type SampleTaskKey, type TaskCategoryKey } from "../lib/translations";
import { useLanguage } from "../lib/LanguageProvider";

type Task = {
  id: number;
  sampleKey?: SampleTaskKey;
  customTitle?: string;
  category?: TaskCategoryKey;
  time?: string;
  done: boolean;
};
type TaskFilter = "all" | "progress" | "completed";

const initialTasks: Task[] = [
  { id: 1, sampleKey: "proposal", done: true },
  { id: 2, sampleKey: "followUp", done: true },
  { id: 3, sampleKey: "groceries", done: false },
  { id: 4, sampleKey: "lunch", done: false },
  { id: 5, sampleKey: "wireframes", done: false },
  { id: 6, sampleKey: "walk", done: false },
];
const filterKeys: TaskFilter[] = ["all", "progress", "completed"];

export default function Home() {
  const { language, setLanguage, t, direction } = useLanguage();
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const completed = tasks.filter((task) => task.done).length;
  const remaining = tasks.length - completed;
  const today = new Intl.DateTimeFormat(t.locale, { weekday: "long", month: "long", day: "numeric" }).format(new Date());

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === "all" || (filter === "completed" ? task.done : !task.done);
    const sample = task.sampleKey ? t.tasks.sampleTasks[task.sampleKey] : undefined;
    const title = task.customTitle ?? sample?.title ?? "";
    return matchesFilter && title.toLocaleLowerCase(t.locale).includes(query.toLocaleLowerCase(t.locale));
  }), [tasks, filter, query, t]);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: Date.now(), customTitle: title, category: "personal", done: false }]);
    setDraft("");
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9ebe7] pb-5">
          <a href="#" className="flex items-center gap-2.5 text-[18px] font-semibold tracking-[-.04em]">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#48775e] text-sm text-white">d</span>
            <span>daymark</span><span className="ms-1 text-xs font-normal tracking-normal text-[#929790]">{t.header.personal}</span>
          </a>
          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden text-sm text-[#858a84] sm:block">{t.header.tagline}</span>
            <label className="flex items-center gap-2 rounded-xl border border-[#e9ebe7] bg-white px-3 py-2 text-sm text-[#59645b]">
              <span aria-hidden="true">◎</span>
              <span className="sr-only">{t.header.language}</span>
              <select aria-label={t.header.language} value={language} onChange={(event) => setLanguage(event.target.value as Language)} dir={direction} className="max-w-28 cursor-pointer bg-transparent outline-none">
                {languageOptions.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
              </select>
            </label>
            <div aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8e6dc] text-xs font-semibold text-[#5e625b]">JD</div>
          </div>
        </header>

        <section className="grid gap-10 pb-16 pt-12 md:grid-cols-[1fr_270px] md:items-end md:pt-16">
          <div>
            <p className="mb-3 text-sm font-medium text-[#66806e]">{today}</p>
            <h1 className="text-4xl font-semibold tracking-[-.055em] sm:text-5xl">{t.hero.makeToday} <span className="font-normal italic text-[#78917f]">{t.hero.count}</span></h1>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-[#777d76]">{t.hero.intro}</p>
          </div>
          <div className="rounded-2xl border border-[#e9ebe7] bg-white p-5">
            <div className="mb-3 flex items-center justify-between gap-3"><span className="text-sm font-medium">{t.progress.title}</span><span className="text-xs text-[#8b9089]">{t.progress.completed(completed, tasks.length)}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-[#edf0eb]"><div className="h-full rounded-full bg-[#64866e] transition-all" style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }} /></div>
            <p className="mt-3 text-xs text-[#8b9089]">{remaining === 0 ? t.progress.allDone : t.progress.remaining(remaining)}</p>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div><h2 className="text-xl font-semibold tracking-tight">{t.tasks.title}</h2><p className="mt-1 text-sm text-[#898e87]">{t.tasks.subtitle}</p></div>
              <div className="flex rounded-xl bg-[#edeee9] p-1">
                {filterKeys.map((key) => <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key} className={`rounded-lg px-3 py-2 text-xs transition ${filter === key ? "bg-white font-medium text-[#303630] shadow-sm" : "text-[#858a84] hover:text-[#303630]"}`}>{t.tasks.filters[key]}</button>)}
              </div>
            </div>

            <form onSubmit={addTask} className="mb-3 flex gap-2 rounded-2xl border border-[#e9ebe7] bg-white p-2 shadow-[0_2px_10px_rgba(32,35,33,.025)]">
              <span aria-hidden="true" className="flex w-10 items-center justify-center text-xl text-[#9ba49b]">＋</span>
              <input dir="auto" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={t.tasks.addPlaceholder} aria-label={t.tasks.addLabel} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a5aaa3]" />
              <button className="shrink-0 rounded-xl bg-[#48775e] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#365f49]">{t.tasks.addButton}</button>
            </form>

            <label className="mb-3 flex items-center gap-2 rounded-xl border border-[#e9ebe7] bg-white px-4 py-3 text-[#858a84]">
              <span aria-hidden="true">⌕</span><input dir="auto" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.tasks.searchPlaceholder} aria-label={t.tasks.searchPlaceholder} className="w-full bg-transparent text-sm text-[#303630] outline-none placeholder:text-[#a5aaa3]" />
            </label>

            <div className="overflow-hidden rounded-2xl border border-[#e9ebe7] bg-white">
              {visibleTasks.length ? visibleTasks.map((task, index) => {
                const sample = task.sampleKey ? t.tasks.sampleTasks[task.sampleKey] : undefined;
                const title = task.customTitle ?? sample?.title ?? "";
                const category = task.category ?? sample?.category ?? "personal";
                const time = task.time ?? sample?.time ?? t.tasks.anytime;
                return <article key={task.id} className={`group flex items-center gap-4 px-4 py-4 sm:px-5 ${index ? "border-t border-[#eff0ed]" : ""}`}>
                  <button onClick={() => toggleTask(task.id)} aria-label={task.done ? t.tasks.markIncomplete(title) : t.tasks.complete(title)} aria-pressed={task.done} className={`flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full border transition ${task.done ? "border-[#73917b] bg-[#73917b] text-white" : "border-[#d5dad3] hover:border-[#64866e]"}`}>{task.done && <span aria-hidden="true" className="text-[12px]">✓</span>}</button>
                  <div className="min-w-0 flex-1"><p dir="auto" className={`truncate text-sm font-medium ${task.done ? "text-[#a0a59f] line-through" : "text-[#363b36]"}`}>{title}</p><div className="mt-1.5 flex flex-wrap items-center gap-2"><span className="rounded-md bg-[#f3f4f0] px-2 py-0.5 text-[10px] text-[#7f857d]">{t.tasks.categories[category]}</span><span className="text-[11px] text-[#a0a59f]">{time}</span></div></div>
                  <span className="hidden shrink-0 text-xs text-[#a4aaa2] sm:block">{task.done ? t.tasks.done : t.tasks.today}</span>
                </article>;
              }) : <div className="px-6 py-12 text-center"><p className="text-sm font-medium">{t.tasks.emptyTitle}</p><p className="mt-1 text-sm text-[#898e87]">{t.tasks.emptyDescription}</p></div>}
            </div>
            <p className="mt-3 px-1 text-xs text-[#a1a69f]">{t.tasks.shown(visibleTasks.length)} · {t.tasks.session}</p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-[#e9ebe7] bg-white p-5">
              <div className="mb-4 flex items-center justify-between gap-3"><div><p className="text-sm font-semibold">{t.note.title}</p><p className="mt-1 text-xs text-[#969b94]">{t.note.subtitle}</p></div><span aria-hidden="true" className="text-lg">✳</span></div>
              <p className="text-[14px] leading-6 text-[#747a73]">“{t.note.quote}”</p><p className="mt-3 text-xs text-[#9ba098]">{t.note.author}</p>
            </div>
            <div className="rounded-2xl bg-[#e9eee8] p-5"><p className="text-sm font-semibold text-[#36473a]">{t.reminder.title}</p><p className="mt-2 text-sm leading-6 text-[#657466]">{t.reminder.body}</p><div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#59715e]"><span aria-hidden="true">☼</span>{t.reminder.footer}</div></div>
          </aside>
        </section>
        <footer className="mt-12 border-t border-[#e9ebe7] py-5 text-center text-xs text-[#a0a59f]">{t.footer}</footer>
      </div>
    </main>
  );
}

