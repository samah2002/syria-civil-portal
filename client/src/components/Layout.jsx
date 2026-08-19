import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  LogIn,
  LogOut,
  ShieldCheck,
  Phone,
  Mail,
} from "lucide-react";
import { useApp } from "../context/AppContext";
const roleHome = {
  citizen: "/dashboard",
  employee: "/employee",
  admin: "/admin",
};
export function Logo({ compact = false, inverse = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-gold-400 shadow-gold">
        <img
          src="/syria-emblem.jpeg"
          className="h-full w-full object-cover"
          alt="شعار الجمهورية العربية السورية"
        />
      </div>
      {!compact && (
        <div>
          <b
            className={`block text-sm ${inverse ? "text-white" : "text-olive-900 dark:text-white"}`}
          >
            الجمهورية العربية السورية
          </b>
          <span
            className={`text-xs ${inverse ? "text-slate-400" : "text-slate-500 dark:text-slate-400"}`}
          >
            بوابة خدمات السجل المدني
          </span>
        </div>
      )}
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme, user, logout } = useApp();
  const nav = useNavigate();
  const links = [
    ["/", "الرئيسية"],
    ["/services", "الخدمات"],
    ["/track", "تتبع طلب"],
    ["/help", "المساعدة"],
  ];
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#131b16]/90">
        <div className="container-app flex h-20 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-bold transition ${isActive ? "bg-olive-50 text-olive-800 dark:bg-white/10 dark:text-gold-300" : "text-slate-600 hover:text-olive-800 dark:text-slate-300"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <button
              aria-label="تبديل المظهر"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-xl border border-slate-200 p-3 hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/10"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {user ? (
              <>
                <button
                  onClick={() => nav(roleHome[user.role])}
                  className="btn-secondary !px-4"
                >
                  <ShieldCheck size={17} />
                  {user.name.split(" ")[0]}
                </button>
                <button
                  aria-label="تسجيل الخروج"
                  title="تسجيل الخروج"
                  onClick={() => {
                    logout();
                    nav("/");
                  }}
                  className="rounded-xl p-3 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                >
                  <LogOut size={19} />
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-primary">
                <LogIn size={18} />
                تسجيل الدخول
              </Link>
            )}
          </div>
          <button
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-xl p-2 lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="container-app border-t py-4 lg:hidden dark:border-white/10">
            {links.map(([to, label]) => (
              <NavLink
                onClick={() => setOpen(false)}
                key={to}
                to={to}
                className="block rounded-lg px-3 py-3 font-bold"
              >
                {label}
              </NavLink>
            ))}
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="btn-secondary !px-4"
              >
                {theme === "dark" ? <Sun /> : <Moon />}
              </button>
              <Link
                onClick={() => setOpen(false)}
                to={user ? roleHome[user.role] : "/login"}
                className="btn-primary flex-1"
              >
                {user ? "لوحة التحكم" : "تسجيل الدخول"}
              </Link>
              {user && (
                <button
                  aria-label="تسجيل الخروج"
                  onClick={() => {
                    logout();
                    setOpen(false);
                    nav("/");
                  }}
                  className="btn-secondary !px-4"
                >
                  <LogOut size={18} />
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="mt-20 bg-olive-950 text-slate-300">
      <div className="container-app grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo inverse />
          <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">
            منصة تجريبية أكاديمية لتسهيل الوصول إلى خدمات السجل المدني ومتابعة
            الطلبات إلكترونيًا بوضوح وأمان.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-gold-300">
            <ShieldCheck size={15} />
            نسخة تدريبية غير مخصصة للمعاملات الرسمية
          </div>
        </div>
        <div>
          <b className="text-white">روابط مهمة</b>
          <div className="mt-4 space-y-3 text-sm">
            <Link className="block hover:text-gold-300" to="/services">
              دليل الخدمات
            </Link>
            <Link className="block hover:text-gold-300" to="/track">
              تتبع طلب
            </Link>
            <Link className="block hover:text-gold-300" to="/help">
              الأسئلة الشائعة
            </Link>
          </div>
        </div>
        <div>
          <b className="text-white">تواصل معنا</b>
          <div className="mt-4 space-y-3 text-sm">
            <p className="flex gap-2">
              <Phone size={16} /> 1993
            </p>
            <p className="flex gap-2">
              <Mail size={16} /> support@civil.gov.sy
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-app flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} بوابة السجل المدني — مشروع تدريبي
          </span>
          <span>الخصوصية · شروط الاستخدام · سهولة الوصول</span>
        </div>
      </div>
    </footer>
  );
}
export function Layout({ children, hideFooter = false }) {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="fixed right-4 top-2 z-[60] -translate-y-20 rounded-lg bg-gold-400 px-4 py-2 font-bold text-olive-950 transition focus:translate-y-0"
      >
        تجاوز إلى المحتوى
      </a>
      <Header />
      <main id="main-content" tabIndex="-1">
        {children}
      </main>
      {!hideFooter && <Footer />}
      <Toasts />
    </div>
  );
}
export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="fixed bottom-5 left-5 z-50 space-y-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`min-w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border px-4 py-3 text-sm font-bold shadow-xl ${t.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : t.type === "error" ? "border-rose-200 bg-rose-50 text-rose-800" : "border-blue-200 bg-blue-50 text-blue-800"}`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
