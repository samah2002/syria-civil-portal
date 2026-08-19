import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Search,
  WalletCards,
  ChevronDown,
  Headphones,
  Users,
  Check,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { PageHero, ServiceCard, Status } from "../components/UI";
import { useServices } from "../context/ServicesContext";
import { useApp } from "../context/AppContext";
function LoadingServices() {
  return (
    <Layout>
      <div className="container-app py-24 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-olive-100 border-t-gold-500 dark:border-white/10 dark:border-t-gold-400" />
        <p className="mt-4 text-sm text-slate-500">
          جارٍ تحميل الخدمات من API...
        </p>
      </div>
    </Layout>
  );
}
function ServicesError({ message, retry }) {
  return (
    <Layout>
      <div className="container-app py-24 text-center">
        <h1 className="text-2xl font-black">تعذر تحميل الخدمات</h1>
        <p className="mt-3 text-slate-500">{message}</p>
        <button onClick={retry} className="btn-primary mt-6">
          إعادة المحاولة
        </button>
      </div>
    </Layout>
  );
}
export function Home() {
  const { services, loading, error, refresh } = useServices();
  return (
    <Layout>
      <section className="relative overflow-hidden bg-olive-950 py-20 text-white md:py-28">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%,#dcb979 0,transparent 25%),radial-gradient(circle at 80% 60%,#627c5c 0,transparent 28%)",
          }}
        />
        <div className="container-app relative grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <span className="chip border border-gold-400/30 bg-gold-400/10 text-gold-300">
              <ShieldCheck size={15} />
              خدمات مدنية رقمية موثوقة
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.4] md:text-6xl">
              معاملتك المدنية
              <br />
              <span className="text-gold-300">أقرب وأسهل.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-9 text-slate-300">
              قدّم طلباتك، ارفع الوثائق، وتابع حالة معاملتك من مكان واحد بتجربة
              واضحة وآمنة.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="btn !bg-gold-400 !text-olive-950 hover:!-translate-y-0.5 hover:!bg-gold-300"
                to="/services"
              >
                استعراض الخدمات
                <ArrowLeft size={19} />
              </Link>
              <Link
                className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10"
                to="/track"
              >
                <Search size={18} />
                تتبع طلب
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-gold-400" size={18} />
                متاح على مدار الساعة
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-gold-400" size={18} />
                متوافق مع الجوال
              </span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-full bg-gold-400/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <img
                src="/syria-emblem.jpeg"
                alt="شعار الجمهورية العربية السورية"
                className="aspect-square w-full rounded-3xl object-cover shadow-2xl"
              />
              <div className="absolute -bottom-5 -right-5 rounded-2xl border border-white/10 bg-olive-900/95 p-4 shadow-2xl">
                <b className="block text-gold-300">
                  {loading ? "..." : services.length} خدمات رقمية
                </b>
                <span className="text-xs text-slate-400">
                  متاحة في النسخة التجريبية
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-app py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold text-gold-600">
              الخدمات الأكثر طلبًا
            </p>
            <h2 className="mt-2 text-3xl font-black text-olive-950 dark:text-white">
              ابدأ معاملتك الآن
            </h2>
          </div>
          <Link
            to="/services"
            className="flex items-center gap-2 text-sm font-bold text-olive-700 dark:text-gold-400"
          >
            جميع الخدمات <ArrowLeft size={17} />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {loading ? (
            Array.from({ length: 4 }, (_, i) => (
              <div
                key={i}
                className="card h-64 animate-pulse bg-slate-100 dark:bg-white/5"
              />
            ))
          ) : error ? (
            <div className="card p-6 text-center md:col-span-2 lg:col-span-4">
              <p className="font-bold text-rose-600">{error}</p>
              <button onClick={refresh} className="btn-primary mt-4">
                إعادة تحميل الخدمات
              </button>
            </div>
          ) : (
            services
              .slice(0, 4)
              .map((s) => <ServiceCard key={s.id} service={s} />)
          )}
        </div>
      </section>
      <section className="bg-olive-50 py-20 dark:bg-white/[.03]">
        <div className="container-app">
          <div className="text-center">
            <p className="font-bold text-gold-600">كيف تعمل البوابة؟</p>
            <h2 className="mt-2 text-3xl font-black text-olive-950 dark:text-white">
              أربع خطوات فقط
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              [Users, "أنشئ حسابك", "سجّل بياناتك وتحقق من هويتك"],
              [FileText, "اختر الخدمة", "اطلع على الشروط والوثائق"],
              [WalletCards, "أرسل الطلب", "أكمل البيانات وارفع الملفات"],
              [CheckCircle2, "تابع النتيجة", "استلم الإشعارات والوثيقة"],
            ].map(([I, t, d], i) => (
              <div className="relative text-center" key={t}>
                <span className="absolute left-4 top-0 text-6xl font-black text-olive-100 dark:text-white/5">
                  {i + 1}
                </span>
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-olive-700 shadow-soft dark:bg-[#19221c] dark:text-gold-400">
                  <I />
                </div>
                <h3 className="mt-5 font-black">{t}</h3>
                <p className="mt-2 text-sm text-slate-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-app py-20">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-l from-olive-950 to-olive-800 p-8 text-white md:p-12">
          <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-black md:text-3xl">
                لديك معاملة سابقة؟
              </h2>
              <p className="mt-3 text-slate-300">
                أدخل رقم الطلب للاطلاع على آخر تحديث لحالته.
              </p>
            </div>
            <Link to="/track" className="btn !bg-gold-400 !text-olive-950">
              تتبع طلبك
              <Search size={18} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
export function Services() {
  const { services, loading, error, refresh } = useServices();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("الكل");
  if (loading) return <LoadingServices />;
  if (error) return <ServicesError message={error} retry={refresh} />;
  const cats = ["الكل", ...new Set(services.map((s) => s.category))];
  const filtered = services.filter(
    (s) =>
      (cat === "الكل" || s.category === cat) &&
      (s.title.includes(q) || s.short.includes(q)),
  );
  return (
    <Layout>
      <PageHero
        eyebrow="دليل الخدمات"
        title="الخدمات الإلكترونية"
        desc="اختر الخدمة المناسبة واطلع على المتطلبات والرسوم والمدة المتوقعة قبل البدء."
      />
      <div className="container-app py-10">
        <div className="card flex flex-col gap-3 p-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute right-4 top-3.5 text-slate-400"
              size={19}
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="field pr-11"
              placeholder="ابحث باسم الخدمة..."
            />
          </div>
          <select
            className="field md:w-56"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          >
            {cats.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <p className="my-6 text-sm text-slate-500">
          تم العثور على{" "}
          <b className="text-olive-800 dark:text-gold-400">{filtered.length}</b>{" "}
          خدمات
        </p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
export function ServiceDetails() {
  const { id } = useParams();
  const { getService, loading, error, refresh } = useServices();
  if (loading) return <LoadingServices />;
  if (error) return <ServicesError message={error} retry={refresh} />;
  const s = getService(id);
  if (!s)
    return (
      <Layout>
        <div className="container-app py-24 text-center">
          <h1 className="text-2xl font-black">الخدمة غير موجودة</h1>
          <Link className="btn-primary mt-5" to="/services">
            العودة للخدمات
          </Link>
        </div>
      </Layout>
    );
  const Icon = s.icon;
  return (
    <Layout>
      <PageHero eyebrow={s.category} title={s.title} desc={s.short}>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-olive-700 dark:text-gold-400"
        >
          <ArrowRight size={17} />
          العودة إلى الخدمات
        </Link>
      </PageHero>
      <div className="container-app grid gap-7 py-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="card p-7">
            <h2 className="text-xl font-black">عن الخدمة</h2>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              تتيح هذه الخدمة تقديم الطلب إلكترونيًا وإرفاق الوثائق المطلوبة، ثم
              متابعة مراحل المعالجة حتى اكتمال المعاملة. ستصل إشعارات عند كل
              تحديث مهم.
            </p>
          </section>
          <section className="card p-7">
            <h2 className="text-xl font-black">الوثائق المطلوبة</h2>
            {s.docs.length ? (
              <div className="mt-5 space-y-3">
                {s.docs.map((d, i) => (
                  <div
                    key={d}
                    className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-white/5"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-olive-100 text-xs font-black text-olive-700 dark:bg-gold-900 dark:text-gold-300">
                      {i + 1}
                    </span>
                    <span className="text-sm font-bold">{d}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-slate-500">لا تتطلب هذه الخدمة وثائق.</p>
            )}
          </section>
          <section className="card p-7">
            <h2 className="text-xl font-black">مراحل الطلب</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.steps.map((st) => (
                <div className="flex items-center gap-3" key={st}>
                  <Check
                    className="rounded-full bg-emerald-100 p-1 text-emerald-700"
                    size={24}
                  />
                  <span className="text-sm">{st}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <aside>
          <div className="card sticky top-28 p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-100 text-gold-700 dark:bg-gold-900/40 dark:text-gold-300">
              <Icon size={28} />
            </div>
            <div className="mt-6 space-y-4 border-y border-slate-100 py-5 text-sm dark:border-white/10">
              <div className="flex justify-between">
                <span className="text-slate-500">المدة المتوقعة</span>
                <b>{s.duration}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">الرسوم</span>
                <b>{s.fee}</b>
              </div>
            </div>
            <Link to={`/apply/${s.id}`} className="btn-primary mt-6 w-full">
              ابدأ طلب الخدمة
              <ArrowLeft size={18} />
            </Link>
            <p className="mt-4 text-center text-xs text-slate-400">
              يتطلب تسجيل الدخول وإكمال الملف الشخصي
            </p>
          </div>
        </aside>
      </div>
    </Layout>
  );
}
export function Track() {
  const { requests } = useApp();
  const [id, setId] = useState("");
  const [result, setResult] = useState(null);
  const search = (e) => {
    e.preventDefault();
    setResult(
      requests.find((r) => r.id.toLowerCase() === id.trim().toLowerCase()) ||
        false,
    );
  };
  return (
    <Layout>
      <PageHero
        eyebrow="الاستعلامات"
        title="تتبع حالة طلب"
        desc="أدخل رقم الطلب الكامل كما يظهر في رسالة تأكيد الإرسال."
      />
      <div className="container-app max-w-3xl py-12">
        <form onSubmit={search} className="card p-6 md:p-8">
          <label className="label">رقم الطلب</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              required
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="field"
              placeholder="مثال: REQ-2026-00421"
            />
            <button className="btn-primary shrink-0">
              <Search size={18} />
              استعلام
            </button>
          </div>
          <button
            type="button"
            onClick={() => setId("REQ-2026-00421")}
            className="mt-3 text-xs font-bold text-gold-600"
          >
            استخدام رقم تجريبي
          </button>
        </form>
        {result === false && (
          <div className="mt-5 rounded-xl bg-rose-50 p-5 text-rose-700">
            لم نعثر على طلب بهذا الرقم. تحقق من الرقم وحاول مجددًا.
          </div>
        )}
        {result && (
          <div className="card mt-5 p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs text-slate-500">{result.id}</span>
                <h2 className="mt-1 text-xl font-black">{result.service}</h2>
              </div>
              <Status status={result.status} />
            </div>
            <div className="mt-7 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-gold-500"
                style={{ width: `${result.progress}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-slate-500">
              نسبة تقدم المعاملة: {result.progress}%
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
export function Help() {
  const [open, setOpen] = useState(0);
  const { notify } = useApp();
  const qs = [
    [
      "هل هذه بوابة حكومية فعلية؟",
      "لا، هذه نسخة تجريبية أكاديمية صُممت كمشروع نهائي وقابلة للتحويل لاحقًا إلى نظام إنتاجي.",
    ],
    [
      "كيف أعرف الوثائق المطلوبة؟",
      "ستجد في صفحة كل خدمة قائمة كاملة بالوثائق والرسوم والمدة المتوقعة.",
    ],
    [
      "هل يمكن تعديل الطلب بعد إرساله؟",
      "يمكن التعديل عندما يعيد الموظف الطلب بحالة «بحاجة لتعديل»، أو قبل الإرسال عندما يكون مسودة.",
    ],
    [
      "كيف أتابع طلبي؟",
      "من لوحة المواطن أو صفحة تتبع طلب باستخدام الرقم المرجعي.",
    ],
  ];
  return (
    <Layout>
      <PageHero
        eyebrow="مركز المساعدة"
        title="كيف يمكننا مساعدتك؟"
        desc="إجابات سريعة عن استخدام النسخة التجريبية."
      />
      <div className="container-app grid gap-8 py-12 lg:grid-cols-[1fr_300px]">
        <div className="space-y-3">
          {qs.map((q, i) => (
            <div className="card overflow-hidden" key={q[0]}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between p-5 text-right font-black"
              >
                {q[0]}
                <ChevronDown
                  className={`transition ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <p className="border-t border-slate-100 p-5 leading-8 text-slate-600 dark:border-white/10 dark:text-slate-300">
                  {q[1]}
                </p>
              )}
            </div>
          ))}
        </div>
        <aside className="card h-fit p-6 text-center">
          <Headphones className="mx-auto text-gold-600" size={34} />
          <h3 className="mt-4 font-black">تحتاج إلى مساعدة؟</h3>
          <p className="mt-2 text-sm text-slate-500">
            فريق الدعم التجريبي متاح للإجابة.
          </p>
          <button
            className="btn-secondary mt-5 w-full"
            onClick={() =>
              notify(
                `تم إنشاء تذكرة الدعم رقم SUP-${String(Date.now()).slice(-6)}`,
              )
            }
          >
            إنشاء تذكرة دعم
          </button>
        </aside>
      </div>
    </Layout>
  );
}
