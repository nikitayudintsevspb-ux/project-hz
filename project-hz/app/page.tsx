import Link from "next/link";
import { Activity, ShieldCheck, Database } from "lucide-react";

export default function Home() {
  return <main className="min-h-screen px-6 py-8 md:px-16">
    <nav className="mx-auto flex max-w-6xl items-center justify-between">
      <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-hz-gold/50 text-hz-gold"><Activity /></span><span className="text-lg tracking-[.18em]">PROJECT HZ</span></div>
      <Link href="/login" className="rounded-full border border-hz-gold/50 px-5 py-2 text-sm text-hz-cream hover:bg-hz-gold/10">Войти</Link>
    </nav>
    <section className="mx-auto max-w-6xl pb-24 pt-28">
      <p className="mb-6 text-xs tracking-[.35em] text-hz-gold">DATA • DISCIPLINE • CLARITY</p>
      <h1 className="max-w-3xl font-serif text-5xl leading-tight text-hz-cream md:text-7xl">Точность начинается с данных.</h1>
      <p className="mt-8 max-w-xl text-lg leading-8 text-hz-muted">Рабочее пространство для изучения рыночных данных, дисциплины и анализа. Без обещаний результата и автоматической торговли.</p>
      <Link href="/register" className="mt-10 inline-flex rounded-full bg-hz-gold px-7 py-3 font-medium text-black hover:brightness-110">Создать аккаунт</Link>
    </section>
    <section className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
      {[
        [Database, "Сначала котировка. Затем сценарий.", "Учебный сценарий рассматривается только при наличии актуальных исходных данных."],
        [ShieldCheck, "История без ретуши", "Наблюдаемые значения и их источник важнее красивой реконструкции."],
        [Activity, "Решение и результат — отдельно", "Параметры учебного наблюдения сохраняются до последующей оценки."]
      ].map(([Icon, title, body]: any) => <article key={title} className="rounded-2xl border border-hz-gold/20 bg-hz-panel p-7"><Icon className="mb-6 text-hz-gold" /><h2 className="font-serif text-2xl">{title}</h2><p className="mt-4 leading-7 text-hz-muted">{body}</p></article>)}
    </section>
    <footer className="mx-auto mt-20 max-w-6xl border-t border-white/10 pt-6 text-xs text-hz-muted">PROJECT HZ · Учебная аналитическая платформа</footer>
  </main>;
}
