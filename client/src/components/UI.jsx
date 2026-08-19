import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { statusMap } from "../data/services";
export function PageHero({ eyebrow, title, desc, children }) {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-olive-50 to-transparent py-14 dark:border-white/10 dark:from-olive-950">
      <div className="container-app">
        <p className="mb-3 text-sm font-bold text-gold-600 dark:text-gold-400">
          {eyebrow}
        </p>
        <h1 className="text-3xl font-black text-olive-950 md:text-4xl dark:text-white">
          {title}
        </h1>
        {desc && (
          <p className="mt-4 max-w-2xl leading-8 text-slate-600 dark:text-slate-300">
            {desc}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
export function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-gold-300 hover:shadow-gold">
      <div className="flex items-start justify-between">
        <div className="rounded-2xl bg-olive-50 p-3 text-olive-700 group-hover:bg-gold-100 group-hover:text-gold-700 dark:bg-white/5 dark:text-gold-400">
          <Icon size={26} />
        </div>
        <span className="chip bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300">
          {service.category}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-black text-olive-950 dark:text-white">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-500 dark:text-slate-400">
        {service.short}
      </p>
      <Link
        to={`/services/${service.id}`}
        className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-olive-700 dark:border-white/10 dark:text-gold-400"
      >
        <span>عرض التفاصيل</span>
        <ChevronLeft size={18} />
      </Link>
    </article>
  );
}
export function Status({ status }) {
  const s = statusMap[status] || statusMap.draft;
  return (
    <span className={`chip ${s.style}`}>
      <i className="h-1.5 w-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
}
export function Empty({ title = "لا توجد بيانات", desc }) {
  return (
    <div className="py-16 text-center">
      <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-slate-100 dark:bg-white/5" />
      <h3 className="font-black">{title}</h3>
      {desc && <p className="mt-2 text-sm text-slate-500">{desc}</p>}
    </div>
  );
}
