"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import AppHeader from "./AppHeader";
import { useLanguage } from "../lib/LanguageProvider";
import { makeUser, readStoredTasks, writeStoredTasks, type AppUser, type UserRole } from "../lib/userStore";
import { type SampleTaskKey, type TaskCategoryKey } from "../lib/translations";
import ModulesWorkspace from "./ModulesWorkspace";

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

type TaskTrackerProps = {
  user: AppUser;
  users: AppUser[];
  onUsersChange: (users: AppUser[]) => void;
  onLogout: () => void;
};

export default function TaskTracker({ user, users, onUsersChange, onLogout }: TaskTrackerProps) {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [tasksReady, setTasksReady] = useState(false);
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState<UserRole>("employee");
  const [userError, setUserError] = useState("");
  const [activeModule, setActiveModule] = useState<"dashboard" | "users" | "calendar" | "instructions">("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isAdmin = user.role === "admin";

  useEffect(() => { if (!isAdmin && activeModule === "users") setActiveModule("dashboard"); }, [isAdmin, activeModule]);

  useEffect(() => {
    setTasks(readStoredTasks<Task[]>(initialTasks));
    setTasksReady(true);
  }, []);

  useEffect(() => {
    if (tasksReady) writeStoredTasks(tasks);
  }, [tasks, tasksReady]);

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
    if (!isAdmin) return;
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: Date.now(), customTitle: title, category: "personal", done: false }]);
    setDraft("");
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  async function addUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isAdmin) return;
    const cleanUsername = newUsername.trim();
    if (!cleanUsername) { setUserError(t.management.emptyUsername); return; }
    if (newPassword.length < 8) { setUserError(t.management.shortPassword); return; }
    if (users.some((item) => item.username.toLocaleLowerCase() === cleanUsername.toLocaleLowerCase())) { setUserError(t.management.duplicate); return; }
    const created = await makeUser(cleanUsername, newPassword, newRole);
    onUsersChange([...users, created]);
    setNewUsername("");
    setNewPassword("");
    setNewRole("employee");
    setUserError("");
  }

  function changeRole(userId: string, role: UserRole) {
    if (!isAdmin) return;
    const target = users.find((item) => item.id === userId);
    const adminCount = users.filter((item) => item.role === "admin").length;
    if (target?.role === "admin" && role === "employee" && adminCount <= 1) {
      setUserError(t.management.lastAdmin);
      return;
    }
    onUsersChange(users.map((item) => item.id === userId ? { ...item, role } : item));
    setUserError("");
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <AppHeader showTagline user={user} onLogout={onLogout} sidebarOpen={sidebarOpen} onSidebarToggle={() => setSidebarOpen((open) => !open)} />

        <div className={`mt-6 grid gap-6 ${sidebarOpen ? "lg:grid-cols-[230px_minmax(0,1fr)]" : "grid-cols-1"}`}>
        {sidebarOpen && <nav aria-label={t.modules.title} className="h-fit rounded-2xl border border-[#e9ebe7] bg-white p-3">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#929790]">{t.modules.title}</p>
          {(["dashboard", ...(isAdmin ? ["users"] : []), "calendar", "instructions"] as ("dashboard" | "users" | "calendar" | "instructions")[]).map((module) => <button key={module} onClick={() => setActiveModule(module)} aria-current={activeModule === module ? "page" : undefined} className={`mb-1 block w-full rounded-xl px-3 py-2.5 text-start text-sm ${activeModule === module ? "bg-[#edf2ed] font-medium text-[#365f49]" : "text-[#59645b] hover:bg-[#f7f8f5]"}`}>{t.modules[module]}</button>)}
        </nav>}
        <div className="min-w-0">

        {activeModule === "users" && isAdmin ? <section className="rounded-2xl border border-[#e9ebe7] bg-white p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-lg font-semibold">{t.management.title}</h2><p className="mt-1 text-sm text-[#858a84]">{t.management.description}</p></div>
            <span className="rounded-full bg-[#edf2ed] px-3 py-1 text-xs font-medium text-[#55705c]">{t.management.adminBadge}</span>
          </div>
          <form onSubmit={addUser} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_180px_auto] lg:items-end">
            <label className="block text-xs font-medium text-[#697169]">{t.management.username}
              <input required value={newUsername} onChange={(event) => setNewUsername(event.target.value)} autoComplete="off" className="mt-1.5 w-full rounded-xl border border-[#e1e5df] px-3 py-2.5 text-sm outline-none focus:border-[#72927b]" />
            </label>
            <label className="block text-xs font-medium text-[#697169]">{t.management.password}
              <input required minLength={8} type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" className="mt-1.5 w-full rounded-xl border border-[#e1e5df] px-3 py-2.5 text-sm outline-none focus:border-[#72927b]" />
            </label>
            <label className="block text-xs font-medium text-[#697169]">{t.management.role}
              <select value={newRole} onChange={(event) => setNewRole(event.target.value as UserRole)} className="mt-1.5 w-full rounded-xl border border-[#e1e5df] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#72927b]">
                <option value="employee">{t.management.employee}</option><option value="admin">{t.management.admin}</option>
              </select>
            </label>
            <button className="rounded-xl bg-[#48775e] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#365f49]">{t.management.create}</button>
          </form>
          {userError && <p role="alert" className="mt-3 text-sm text-[#a34735]">{userError}</p>}
          <div className="mt-6 border-t border-[#eff0ed] pt-4">
            <h3 className="mb-3 text-sm font-semibold">{t.management.users} <span className="font-normal text-[#929790]">({users.length})</span></h3>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {users.map((item) => {
                const isOnlyAdmin = item.role === "admin" && users.filter((candidate) => candidate.role === "admin").length === 1;
                return <li key={item.id} className="flex min-w-0 items-center justify-between gap-3 rounded-xl bg-[#f7f8f5] px-3 py-2.5">
                  <span className="truncate text-sm font-medium text-[#424842]">{item.username}</span>
                  <select aria-label={t.management.changeRole(item.username)} value={item.role} onChange={(event) => changeRole(item.id, event.target.value as UserRole)} className="shrink-0 rounded-lg border border-[#e1e5df] bg-white px-2 py-1.5 text-xs" disabled={isOnlyAdmin} title={isOnlyAdmin ? t.management.lastAdmin : undefined}>
                    <option value="employee">{t.management.employee}</option><option value="admin">{t.management.admin}</option>
                  </select>
                </li>;
              })}
            </ul>
          </div>
        </section> : null}

        {activeModule === "calendar" || activeModule === "instructions" ? <ModulesWorkspace isAdmin={isAdmin} /> : null}

        {activeModule === "dashboard" && <>
        <section className="grid gap-10 pb-12 pt-10 md:grid-cols-[1fr_270px] md:items-end md:pt-14">
          <div><p className="mb-3 text-sm font-medium text-[#66806e]">{today}</p><h1 className="text-4xl font-semibold tracking-[-.055em] sm:text-5xl">{t.hero.makeToday} <span className="font-normal italic text-[#78917f]">{t.hero.count}</span></h1><p className="mt-4 max-w-md text-[15px] leading-7 text-[#777d76]">{t.hero.intro}</p></div>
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
              <div className="flex rounded-xl bg-[#edeee9] p-1">{filterKeys.map((key) => <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key} className={`rounded-lg px-3 py-2 text-xs transition ${filter === key ? "bg-white font-medium text-[#303630] shadow-sm" : "text-[#858a84] hover:text-[#303630]"}`}>{t.tasks.filters[key]}</button>)}</div>
            </div>

            {isAdmin ? <form onSubmit={addTask} className="mb-3 flex gap-2 rounded-2xl border border-[#e9ebe7] bg-white p-2 shadow-[0_2px_10px_rgba(32,35,33,.025)]">
              <span aria-hidden="true" className="flex w-10 items-center justify-center text-xl text-[#9ba49b]">＋</span>
              <input dir="auto" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={t.tasks.addPlaceholder} aria-label={t.tasks.addLabel} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a5aaa3]" />
              <button className="shrink-0 rounded-xl bg-[#48775e] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#365f49]">{t.tasks.addButton}</button>
            </form> : null}

            <label className="mb-3 flex items-center gap-2 rounded-xl border border-[#e9ebe7] bg-white px-4 py-3 text-[#858a84]"><span aria-hidden="true">⌕</span><input dir="auto" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.tasks.searchPlaceholder} aria-label={t.tasks.searchPlaceholder} className="w-full bg-transparent text-sm text-[#303630] outline-none placeholder:text-[#a5aaa3]" /></label>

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
            <div className="rounded-2xl border border-[#e9ebe7] bg-white p-5"><div className="mb-4 flex items-center justify-between gap-3"><div><p className="text-sm font-semibold">{t.note.title}</p><p className="mt-1 text-xs text-[#969b94]">{t.note.subtitle}</p></div><span aria-hidden="true" className="text-lg">✳</span></div><p className="text-[14px] leading-6 text-[#747a73]">“{t.note.quote}”</p><p className="mt-3 text-xs text-[#9ba098]">{t.note.author}</p></div>
            <div className="rounded-2xl bg-[#e9eee8] p-5"><p className="text-sm font-semibold text-[#36473a]">{t.reminder.title}</p><p className="mt-2 text-sm leading-6 text-[#657466]">{t.reminder.body}</p><div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#59715e]"><span aria-hidden="true">☼</span>{t.reminder.footer}</div></div>
          </aside>
        </section>
        </>}
        </div>
        </div>
        <footer className="mt-12 border-t border-[#e9ebe7] py-5 text-center text-xs text-[#a0a59f]">{t.footer}</footer>
      </div>
    </main>
  );
}


