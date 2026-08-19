import { Component, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import { Layout } from "./Layout";

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function ClipboardGuard() {
  useEffect(() => {
    const isAllowed = (target) =>
      target instanceof Element &&
      Boolean(target.closest('[data-clipboard-allowed="true"]'));
    const block = (event) => {
      if (!isAllowed(event.target)) event.preventDefault();
    };
    const blockShortcut = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        ["c", "v", "x"].includes(event.key.toLowerCase()) &&
        !isAllowed(event.target)
      )
        event.preventDefault();
    };
    const events = ["copy", "cut", "paste", "contextmenu"];
    events.forEach((name) => document.addEventListener(name, block));
    document.addEventListener("keydown", blockShortcut);
    document.documentElement.classList.add("clipboard-locked");
    return () => {
      events.forEach((name) => document.removeEventListener(name, block));
      document.removeEventListener("keydown", blockShortcut);
      document.documentElement.classList.remove("clipboard-locked");
    };
  }, []);
  return null;
}

export class ErrorBoundary extends Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("Application error", error, info);
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center font-arabic dark:bg-[#101612] dark:text-white"
      >
        <div className="card max-w-lg p-9">
          <AlertTriangle className="mx-auto text-rose-600" size={44} />
          <h1 className="mt-5 text-2xl font-black">حدث خطأ غير متوقع</h1>
          <p className="mt-3 leading-7 text-slate-500 dark:text-slate-400">
            لم نفقد بياناتك المحلية. أعد تحميل الصفحة، وإن استمر الخطأ ارجع إلى
            الصفحة الرئيسية.
          </p>
          {import.meta.env.DEV && this.state.error && (
            <code
              dir="ltr"
              className="mt-4 block rounded-lg bg-rose-50 p-3 text-left text-xs text-rose-700"
            >
              {this.state.error.message}
            </code>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => location.reload()} className="btn-primary">
              <RefreshCw size={17} />
              إعادة التحميل
            </button>
            <a href="/" className="btn-secondary">
              <Home size={17} />
              الرئيسية
            </a>
            <button
              onClick={() => {
                localStorage.clear();
                location.href = "/";
              }}
              className="text-xs font-bold text-rose-600 underline"
            >
              إعادة ضبط بيانات العرض
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export function NotFound() {
  return (
    <Layout>
      <section className="container-app flex min-h-[65vh] items-center justify-center py-16 text-center">
        <div>
          <span className="text-8xl font-black text-gold-200 dark:text-gold-900">
            404
          </span>
          <h1 className="mt-4 text-3xl font-black text-olive-950 dark:text-white">
            الصفحة غير موجودة
          </h1>
          <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500 dark:text-slate-400">
            قد يكون الرابط تغير أو أن الصفحة التي تبحث عنها لم تعد متاحة.
          </p>
          <Link to="/" className="btn-primary mt-7">
            <Home size={18} />
            العودة إلى الرئيسية
          </Link>
        </div>
      </section>
    </Layout>
  );
}
