"use client";

import { useState, type FormEvent } from "react";
import AppHeader from "../components/AppHeader";
import TaskTracker from "../components/TaskTracker";
import { DEMO_CREDENTIALS } from "../lib/demoAuth";
import { useLanguage } from "../lib/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password;
    setHasError(!valid);
    if (valid) setAuthenticated(true);
  }

  function handleLogout() {
    setAuthenticated(false);
    setEmail("");
    setPassword("");
    setHasError(false);
  }

  if (authenticated) return <TaskTracker onLogout={handleLogout} />;

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <AppHeader />
        <section className="grid gap-10 py-12 md:grid-cols-[minmax(0,1fr)_420px] md:items-center md:py-20">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-medium tracking-wide text-[#66806e]">{t.login.eyebrow}</p>
            <h1 className="text-4xl font-semibold tracking-[-.055em] sm:text-5xl">{t.login.title}</h1>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-[#777d76]">{t.login.body}</p>
            <p className="mt-8 hidden text-sm text-[#858a84] sm:block">{t.header.tagline}</p>
          </div>

          <div className="rounded-3xl border border-[#e9ebe7] bg-white p-6 shadow-[0_10px_40px_rgba(32,35,33,.04)] sm:p-8">
            <form onSubmit={handleLogin} className="space-y-5">
              <label className="block text-sm font-medium text-[#424842]">
                {t.login.email}
                <input dir="ltr" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-[#e1e5df] bg-[#fcfcfb] px-4 py-3 text-start text-sm outline-none transition focus:border-[#72927b] focus:ring-2 focus:ring-[#72927b]/15" />
              </label>
              <label className="block text-sm font-medium text-[#424842]">
                {t.login.password}
                <input dir="ltr" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-[#e1e5df] bg-[#fcfcfb] px-4 py-3 text-start text-sm outline-none transition focus:border-[#72927b] focus:ring-2 focus:ring-[#72927b]/15" />
              </label>
              {hasError && <p role="alert" className="rounded-xl bg-[#fff1ee] px-4 py-3 text-sm text-[#a34735]">{t.login.invalid}</p>}
              <button type="submit" className="w-full rounded-xl bg-[#48775e] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#365f49]">{t.login.submit}</button>
            </form>

            <div className="mt-6 rounded-2xl bg-[#f2f5f1] p-4">
              <p className="text-sm font-semibold text-[#36473a]">{t.login.demoTitle}</p>
              <p className="mt-1 text-xs leading-5 text-[#657466]">{t.login.demoHelp}</p>
              <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-[auto_1fr] sm:items-center">
                <dt className="text-[#788078]">{t.login.email}</dt><dd><code dir="ltr" className="select-all rounded bg-white px-2 py-1 text-[#3b493e]">{DEMO_CREDENTIALS.email}</code></dd>
                <dt className="text-[#788078]">{t.login.password}</dt><dd><code dir="ltr" className="select-all rounded bg-white px-2 py-1 text-[#3b493e]">{DEMO_CREDENTIALS.password}</code></dd>
              </dl>
            </div>
            <p className="mt-4 text-center text-xs leading-5 text-[#9a9f98]">{t.login.session}</p>
          </div>
        </section>
        <footer className="border-t border-[#e9ebe7] py-5 text-center text-xs text-[#a0a59f]">{t.footer}</footer>
      </div>
    </main>
  );
}
