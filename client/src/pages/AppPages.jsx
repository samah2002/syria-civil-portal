import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  FilePlus2,
  FileText,
  LockKeyhole,
  LogIn,
  Search,
  Send,
  Upload,
  UserPlus,
  Users,
  AlertTriangle,
  ClipboardCheck,
  Files,
  UserCheck,
  XCircle,
  PlayCircle,
  MessageSquare,
  FileSearch,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { PageHero, Status } from "../components/UI";
import { statusMap } from "../data/services";
import { useServices } from "../context/ServicesContext";
import { validateUpload, roleLabels } from "../utils/workflow";
import { useApp } from "../context/AppContext";
export function Login() {
  const { user, login, register } = useApp();
  const nav = useNavigate();
  const [showRegister, setShowRegister] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    nationalId: "",
    email: "",
    password: "",
  });
  if (user)
    return (
      <Navigate
        to={
          user.role === "citizen"
            ? "/dashboard"
            : user.role === "employee"
              ? "/employee"
              : "/admin"
        }
      />
    );
  const destination = (u) =>
    u.role === "citizen"
      ? "/dashboard"
      : u.role === "employee"
        ? "/employee"
        : "/admin";
  const submit = (e) => {
    e.preventDefault();
    setError("");
    const result = showRegister
      ? register(form)
      : login(form.email, form.password);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    nav(destination(result.user));
  };
  const fillDemo = (email) => {
    setShowRegister(false);
    setError("");
    setForm({ name: "", nationalId: "", email, password: "Demo@123" });
  };
  return (
    <Layout>
      <div className="container-app grid min-h-[70vh] items-center gap-10 py-12 lg:grid-cols-2">
        <div className="hidden lg:block">
          <span className="chip bg-gold-100 text-gold-800 dark:bg-gold-900/30 dark:text-gold-300">
            <LockKeyhole size={15} />
            دخول آمن حسب الحساب
          </span>
          <h1 className="mt-5 text-4xl font-black leading-[1.5] text-olive-950 dark:text-white">
            بوابتك الموحدة
            <br />
            للخدمات المدنية
          </h1>
          <p className="mt-5 max-w-md leading-8 text-slate-500 dark:text-slate-300">
            يُحدّد الدور من الحساب الموثق، ولا يمكن للمستخدم اختياره يدويًا.
            استخدم أحد الحسابات التجريبية أو أنشئ حساب مواطن جديدًا.
          </p>
          <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
            {[
              ["مواطن", Users, "citizen@demo.sy"],
              ["موظف", FileText, "employee@demo.sy"],
              ["مدير", BarChart3, "admin@demo.sy"],
            ].map(([x, I, email]) => (
              <button
                type="button"
                onClick={() => fillDemo(email)}
                key={x}
                className="card p-4 text-center transition hover:-translate-y-1 hover:border-gold-400"
              >
                <I className="mx-auto text-gold-600 dark:text-gold-400" />
                <b className="mt-2 block text-sm">{x}</b>
                <span className="mt-1 block text-[10px] text-slate-400">
                  ملء بيانات الدخول
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="card mx-auto w-full max-w-md p-7 md:p-9">
          <div className="text-center">
            <img
              src="/syria-emblem.jpeg"
              className="mx-auto h-20 w-20 rounded-full border-2 border-gold-400 object-cover"
            />
            <h2 className="mt-4 text-2xl font-black">
              {showRegister ? "إنشاء حساب مواطن" : "تسجيل الدخول"}
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {showRegister
                ? "ستتم إضافة الحساب وحفظه على هذا الجهاز"
                : "أدخل بيانات الحساب المسجل"}
            </p>
          </div>
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-bold text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
            >
              {error}
            </div>
          )}
          <form onSubmit={submit} className="mt-7 space-y-4">
            {showRegister && (
              <>
                <div>
                  <label className="label">الاسم الثلاثي</label>
                  <input
                    required
                    minLength="3"
                    className="field"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="الاسم كما في الهوية"
                  />
                </div>
                <div>
                  <label className="label">الرقم الوطني</label>
                  <input
                    required
                    className="field"
                    inputMode="numeric"
                    pattern="[0-9]{11}"
                    value={form.nationalId}
                    onChange={(e) =>
                      setForm({ ...form, nationalId: e.target.value })
                    }
                    placeholder="11 رقمًا"
                  />
                </div>
              </>
            )}
            <div>
              <label className="label">البريد الإلكتروني</label>
              <input
                required
                type="email"
                className="field"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@example.sy"
              />
            </div>
            <div>
              <label className="label">كلمة المرور</label>
              <input
                required
                minLength="8"
                type="password"
                className="field"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="8 محارف على الأقل"
              />
            </div>
            <button className="btn-primary w-full">
              {showRegister ? (
                <>
                  <UserPlus size={18} />
                  إنشاء الحساب وإضافته
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  دخول إلى البوابة
                </>
              )}
            </button>
          </form>
          {!showRegister && (
            <div className="mt-5 rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-500 dark:bg-white/5 dark:text-slate-400">
              <span className="hidden lg:inline">
                للتجربة السريعة اضغط على نوع الحساب في الجهة المقابلة.
                <br />
              </span>
              <div className="mb-2 grid grid-cols-3 gap-2 lg:hidden">
                {[
                  ["مواطن", "citizen@demo.sy"],
                  ["موظف", "employee@demo.sy"],
                  ["مدير", "admin@demo.sy"],
                ].map(([label, email]) => (
                  <button
                    type="button"
                    key={email}
                    onClick={() => fillDemo(email)}
                    className="rounded-lg border border-slate-200 px-2 py-2 font-bold dark:border-white/10"
                  >
                    {label}
                  </button>
                ))}
              </div>
              كلمة مرور الحسابات التجريبية: <b dir="ltr">Demo@123</b>
            </div>
          )}
          <button
            onClick={() => {
              setShowRegister(!showRegister);
              setError("");
              setForm({ name: "", nationalId: "", email: "", password: "" });
            }}
            className="mt-5 w-full text-center text-sm font-bold text-olive-700 dark:text-gold-400"
          >
            {showRegister
              ? "لدي حساب بالفعل — تسجيل الدخول"
              : "ليس لديك حساب؟ أنشئ حساب مواطن"}
          </button>
        </div>
      </div>
    </Layout>
  );
}
function Metric({ icon: I, label, value, color = "text-olive-700" }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-4">
        <div className={`rounded-xl bg-slate-50 p-3 dark:bg-white/5 ${color}`}>
          <I />
        </div>
        <div>
          <span className="text-xs text-slate-500">{label}</span>
          <b className="mt-1 block text-2xl">{value}</b>
        </div>
      </div>
    </div>
  );
}
function RequestTable({ requests, actions = false }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-right text-sm">
        <thead className="border-b border-slate-100 text-xs text-slate-500 dark:border-white/10">
          <tr>
            <th className="p-4">رقم الطلب</th>
            <th className="p-4">الخدمة</th>
            <th className="p-4">مقدم الطلب</th>
            <th className="p-4">التاريخ</th>
            <th className="p-4">الحالة</th>
            <th className="p-4">إجراء</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr
              key={r.id}
              className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/[.03]"
            >
              <td className="p-4 font-bold text-olive-700 dark:text-gold-400">
                {r.id}
              </td>
              <td className="p-4 font-bold">{r.service}</td>
              <td className="p-4 text-slate-500 dark:text-slate-400">
                {r.applicant}
              </td>
              <td className="p-4 text-slate-500 dark:text-slate-400">
                {r.date}
              </td>
              <td className="p-4">
                <Status status={r.status} />
              </td>
              <td className="p-4">
                {actions ? (
                  <Link
                    to={`/employee/requests/${r.id}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-olive-50 px-3 py-2 text-xs font-bold text-olive-700 transition hover:bg-olive-100 dark:bg-white/5 dark:text-gold-300 dark:hover:bg-white/10"
                  >
                    <FileSearch size={16} />
                    دراسة الطلب
                  </Link>
                ) : (
                  <Link
                    aria-label={`عرض الطلب ${r.id}`}
                    to={`/requests/${r.id}`}
                    className="inline-flex rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    <Eye size={18} />
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function CitizenDashboard() {
  const { user, requests } = useApp();
  const { services } = useServices();
  const ownRequests = requests.filter((r) => r.userId === user.id);
  return (
    <Layout>
      <div className="container-app py-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              مرحبًا بك،
            </p>
            <h1 className="mt-1 text-3xl font-black text-olive-950 dark:text-white">
              {user.name}
            </h1>
          </div>
          <Link to="/services" className="btn-primary">
            <FilePlus2 size={18} />
            طلب خدمة جديدة
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Metric
            icon={FileText}
            label="إجمالي الطلبات"
            value={ownRequests.length}
          />
          <Metric
            icon={Clock3}
            label="قيد المعالجة"
            value={ownRequests.filter((r) => r.status === "processing").length}
            color="text-amber-600"
          />
          <Metric
            icon={AlertTriangle}
            label="تحتاج تعديل"
            value={ownRequests.filter((r) => r.status === "needs_edit").length}
            color="text-rose-600"
          />
          <Metric
            icon={CheckCircle2}
            label="مكتملة"
            value={ownRequests.filter((r) => r.status === "completed").length}
            color="text-emerald-600"
          />
        </div>
        <div className="card mt-7">
          <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-white/10">
            <h2 className="text-lg font-black">طلباتي الأخيرة</h2>
            <Link
              to="/services"
              className="text-sm font-bold text-gold-600 dark:text-gold-400"
            >
              خدمة جديدة
            </Link>
          </div>
          {ownRequests.length ? (
            <RequestTable requests={ownRequests} />
          ) : (
            <div className="p-10 text-center">
              <FileText className="mx-auto text-slate-300" size={38} />
              <h3 className="mt-4 font-black">لا توجد طلبات بعد</h3>
              <p className="mt-2 text-sm text-slate-500">
                ابدأ باختيار إحدى الخدمات الإلكترونية.
              </p>
              <Link to="/services" className="btn-primary mt-5">
                استعراض الخدمات
              </Link>
            </div>
          )}
        </div>
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          <div className="card p-6 lg:col-span-2">
            <h2 className="font-black">إجراءات سريعة</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {services.slice(0, 3).map((s) => (
                <Link
                  key={s.id}
                  to={`/apply/${s.id}`}
                  className="rounded-xl border border-slate-100 p-4 text-sm font-bold transition hover:border-gold-400 hover:bg-gold-50 dark:border-white/10 dark:hover:bg-white/5"
                >
                  {s.title}
                  <ArrowLeft
                    className="mt-3 text-gold-600 dark:text-gold-400"
                    size={17}
                  />
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-olive-800 p-6 text-white">
            <Bell className="text-gold-300" />
            <h2 className="mt-4 font-black">مركز الإشعارات</h2>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              {ownRequests.some((r) => r.status === "needs_edit")
                ? "يوجد طلب يحتاج إلى تعديل. افتح تفاصيله لمعرفة المطلوب."
                : "لا توجد إجراءات عاجلة على حسابك."}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export function Apply() {
  const { id } = useParams();
  const { getService, loading, error } = useServices();
  const service = getService(id);
  const { user, addRequest, notify } = useApp();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: user?.name || "",
    nationalId: user?.nationalId || "",
    phone: "",
    governorate: "دمشق",
    copyType: "نسخة إلكترونية",
    purpose: "استخدام شخصي",
    notes: "",
    files: {},
  });
  if (loading)
    return (
      <Layout>
        <div className="container-app py-24 text-center">
          جارٍ تحميل بيانات الخدمة...
        </div>
      </Layout>
    );
  if (error)
    return (
      <Layout>
        <div className="container-app py-24 text-center text-rose-600">
          {error}
        </div>
      </Layout>
    );
  if (!service) return <Navigate to="/services" />;
  const fileInput = (doc, file) => {
    const validation = validateUpload(file);
    if (!validation.ok) {
      notify(validation.message, "error");
      return;
    }
    setData((v) => ({
      ...v,
      files: {
        ...v.files,
        [doc]: { name: file.name, size: file.size, type: file.type },
      },
    }));
    notify("تم إرفاق الملف");
  };
  const next = (e) => {
    e.preventDefault();
    if (
      step === 3 &&
      service.docs.length &&
      service.docs.some((d) => !data.files[d])
    ) {
      notify("يرجى إرفاق جميع الوثائق المطلوبة", "error");
      return;
    }
    if (step < 4) setStep((v) => v + 1);
    else {
      const r = addRequest({
        service: service.title,
        serviceId: service.id,
        form: data,
      });
      nav(`/requests/${r.id}`);
    }
  };
  return (
    <Layout>
      <PageHero
        eyebrow="طلب خدمة جديد"
        title={service.title}
        desc="أكمل الخطوات التالية. تُراجع البيانات قبل الإرسال النهائي."
      />
      <div className="container-app max-w-4xl py-10">
        <div className="mb-8 flex items-start">
          {service.steps.map((x, i) => (
            <div key={x} className="flex flex-1 items-start last:flex-none">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black ${step > i + 1 ? "bg-emerald-600 text-white" : step === i + 1 ? "bg-gold-500 text-white" : "bg-slate-200 text-slate-500 dark:bg-white/10"}`}
                >
                  {step > i + 1 ? <CheckCircle2 size={18} /> : i + 1}
                </span>
                <span className="mt-2 hidden max-w-24 text-center text-xs sm:block">
                  {x}
                </span>
              </div>
              {i < service.steps.length - 1 && (
                <div
                  className={`mx-2 mt-4 h-0.5 flex-1 ${step > i + 1 ? "bg-emerald-500" : "bg-slate-200 dark:bg-white/10"}`}
                />
              )}
            </div>
          ))}
        </div>
        <form onSubmit={next} className="card p-6 md:p-8">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-black">البيانات الأساسية</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                تأكد من مطابقة البيانات للوثائق الرسمية.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label">الاسم الكامل</label>
                  <input
                    required
                    minLength="3"
                    className="field"
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">الرقم الوطني</label>
                  <input
                    required
                    inputMode="numeric"
                    pattern="[0-9]{11}"
                    title="يجب أن يتكون الرقم الوطني من 11 رقمًا"
                    className="field"
                    value={data.nationalId}
                    onChange={(e) =>
                      setData({ ...data, nationalId: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label">رقم الهاتف</label>
                  <input
                    required
                    inputMode="tel"
                    pattern="09[0-9]{8}"
                    title="أدخل رقمًا يبدأ بـ 09 ويتكون من 10 أرقام"
                    className="field"
                    placeholder="09xxxxxxxx"
                    value={data.phone}
                    onChange={(e) =>
                      setData({ ...data, phone: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label">المحافظة</label>
                  <select
                    className="field"
                    value={data.governorate}
                    onChange={(e) =>
                      setData({ ...data, governorate: e.target.value })
                    }
                  >
                    {[
                      "دمشق",
                      "ريف دمشق",
                      "حلب",
                      "حمص",
                      "حماة",
                      "اللاذقية",
                      "طرطوس",
                      "درعا",
                      "السويداء",
                      "إدلب",
                      "دير الزور",
                      "الرقة",
                      "الحسكة",
                      "القنيطرة",
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-black">تفاصيل الطلب</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label">نوع النسخة</label>
                  <select
                    className="field"
                    value={data.copyType}
                    onChange={(e) =>
                      setData({ ...data, copyType: e.target.value })
                    }
                  >
                    <option>نسخة إلكترونية</option>
                    <option>نسخة ورقية</option>
                  </select>
                </div>
                <div>
                  <label className="label">الغرض من الطلب</label>
                  <select
                    className="field"
                    value={data.purpose}
                    onChange={(e) =>
                      setData({ ...data, purpose: e.target.value })
                    }
                  >
                    <option>استخدام شخصي</option>
                    <option>جهة حكومية</option>
                    <option>جهة تعليمية</option>
                    <option>غرض قانوني</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label">ملاحظات إضافية</label>
                  <textarea
                    maxLength="1000"
                    className="field min-h-28"
                    value={data.notes}
                    onChange={(e) =>
                      setData({ ...data, notes: e.target.value })
                    }
                  />
                  <span className="mt-1 block text-left text-xs text-slate-400">
                    {data.notes.length}/1000
                  </span>
                </div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h2 className="text-xl font-black">الوثائق المطلوبة</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                الصيغ المدعومة: PDF, JPG, PNG — حد أقصى 5MB لكل ملف.
              </p>
              <div className="mt-6 space-y-3">
                {(service.docs.length
                  ? service.docs
                  : ["مستند داعم اختياري"]
                ).map((doc) => (
                  <label
                    key={doc}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border border-dashed p-5 transition hover:border-gold-500 ${data.files[doc] ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20" : "border-slate-300 dark:border-white/20"}`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {data.files[doc] ? (
                        <CheckCircle2 className="shrink-0 text-emerald-600" />
                      ) : (
                        <Upload className="shrink-0 text-gold-600" />
                      )}
                      <div className="min-w-0">
                        <b className="text-sm">{doc}</b>
                        <span className="mt-1 block truncate text-xs text-slate-400">
                          {data.files[doc]?.name || "اضغط لاختيار الملف"}
                        </span>
                      </div>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                      className="hidden"
                      onChange={(e) => fileInput(doc, e.target.files?.[0])}
                    />
                  </label>
                ))}
              </div>
            </div>
          )}
          {step === 4 && (
            <div>
              <h2 className="text-xl font-black">مراجعة وإرسال</h2>
              <div className="mt-6 divide-y rounded-xl bg-slate-50 px-5 dark:divide-white/10 dark:bg-white/5">
                {[
                  ["الخدمة", service.title],
                  ["مقدم الطلب", data.name],
                  ["الرقم الوطني", data.nationalId],
                  ["الهاتف", data.phone],
                  ["المحافظة", data.governorate],
                  ["نوع النسخة", data.copyType],
                  ["المرفقات", `${Object.keys(data.files).length} ملف`],
                  ["الرسوم", service.fee],
                ].map(([a, b]) => (
                  <div
                    className="flex justify-between gap-5 py-4 text-sm"
                    key={a}
                  >
                    <span className="text-slate-500 dark:text-slate-400">
                      {a}
                    </span>
                    <b className="text-left">{b}</b>
                  </div>
                ))}
              </div>
              <label className="mt-6 flex items-start gap-3 text-sm">
                <input
                  required
                  type="checkbox"
                  className="mt-1 accent-olive-700"
                />
                أقر بأن جميع البيانات والوثائق المقدمة صحيحة وأتحمل مسؤوليتها.
              </label>
            </div>
          )}
          <div className="mt-8 flex justify-between border-t border-slate-100 pt-6 dark:border-white/10">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((v) => v - 1)}
              className="btn-secondary"
            >
              <ArrowRight size={18} />
              السابق
            </button>
            <button className="btn-primary">
              {step === 4 ? (
                <>
                  <Send size={18} />
                  إرسال الطلب
                </>
              ) : (
                <>
                  التالي
                  <ArrowLeft size={18} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

export function RequestDetails() {
  const { id } = useParams();
  const { requests, user, notify, resubmitRequest } = useApp();
  const [correctionFile, setCorrectionFile] = useState(null);
  const r = requests.find((x) => x.id === id);
  const home =
    user.role === "citizen"
      ? "/dashboard"
      : user.role === "employee"
        ? "/employee"
        : "/admin";
  if (!r || (user.role === "citizen" && r.userId !== user.id))
    return <Navigate to={home} />;
  const download = () => {
    const text = `بوابة السجل المدني السوري\nوثيقة تجريبية غير رسمية\nرقم الطلب: ${r.id}\nالخدمة: ${r.service}\nمقدم الطلب: ${r.applicant}\nتاريخ الطلب: ${r.date}`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${r.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify("تم تنزيل النتيجة التجريبية");
  };
  return (
    <Layout>
      <div className="container-app max-w-4xl py-12">
        <Link
          to={home}
          className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowRight size={17} />
          العودة للوحة التحكم
        </Link>
        <div className="card mt-5 overflow-hidden">
          <div className="bg-olive-900 p-7 text-white">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <span className="text-xs text-slate-300">{r.id}</span>
                <h1 className="mt-2 text-2xl font-black">{r.service}</h1>
              </div>
              <Status status={r.status} />
            </div>
          </div>
          <div className="p-7">
            <h2 className="font-black">تقدم المعاملة</h2>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div
                className="h-full bg-gold-500"
                style={{ width: `${r.progress}%` }}
              />
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-white/5">
                <span className="text-xs text-slate-500">تاريخ التقديم</span>
                <b className="mt-1 block">{r.date}</b>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-white/5">
                <span className="text-xs text-slate-500">مقدم الطلب</span>
                <b className="mt-1 block">{r.applicant}</b>
              </div>
            </div>
            {r.status === "needs_edit" && (
              <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-5 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
                <b>مطلوب تعديل</b>
                <p className="mt-2 text-sm">
                  {r.reviewNote ||
                    "يرجى استكمال التعديلات المطلوبة ثم إعادة الإرسال."}
                </p>
                {user.role === "citizen" && (
                  <div className="mt-4">
                    <label className="block cursor-pointer rounded-xl border border-dashed border-rose-300 bg-white/60 p-4 text-sm dark:bg-white/5">
                      <b>إرفاق المستند المصحح</b>
                      <span className="mt-1 block text-xs opacity-70">
                        PDF أو JPG أو PNG — بحد أقصى 5MB
                      </span>
                      <input
                        className="hidden"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          const check = validateUpload(file);
                          if (!check.ok) {
                            notify(check.message, "error");
                            return;
                          }
                          setCorrectionFile({
                            name: file.name,
                            size: file.size,
                            type: file.type,
                          });
                        }}
                      />
                    </label>
                    {correctionFile && (
                      <p className="mt-2 text-xs font-bold" dir="ltr">
                        {correctionFile.name}
                      </p>
                    )}
                    <button
                      disabled={!correctionFile}
                      onClick={() => {
                        if (resubmitRequest(r.id, correctionFile))
                          setCorrectionFile(null);
                      }}
                      className="btn mt-3 !bg-rose-600 !text-white disabled:opacity-50"
                    >
                      إعادة إرسال الطلب للمراجعة
                    </button>
                  </div>
                )}
              </div>
            )}
            {r.status === "completed" && (
              <button className="btn-primary mt-6" onClick={download}>
                <Download size={18} />
                تنزيل النتيجة
              </button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export function EmployeeRequestReview() {
  const { id } = useParams();
  const { requests, updateRequest, notify } = useApp();
  const nav = useNavigate();
  const r = requests.find((x) => x.id === id);
  const [note, setNote] = useState("");
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [checks, setChecks] = useState({
    identity: false,
    data: false,
    documents: false,
  });
  if (!r) return <Navigate to="/employee" />;
  const form = r.form || {};
  const documents = Object.entries(form.files || {});
  const allChecked = Object.values(checks).every(Boolean);
  const decide = (status) => {
    if (status === "completed" && !allChecked) {
      notify("يجب إتمام قائمة التحقق قبل قبول الطلب", "error");
      return;
    }
    if (
      ["needs_edit", "rejected"].includes(status) &&
      note.trim().length < 10
    ) {
      notify("اكتب سببًا واضحًا من 10 محارف على الأقل", "error");
      return;
    }
    if (updateRequest(r.id, status, note.trim(), checks)) nav("/employee");
  };
  const fields = [
    ["الاسم الكامل", form.name || r.applicant],
    ["الرقم الوطني", form.nationalId || "غير متوفر"],
    ["رقم الهاتف", form.phone || "غير متوفر"],
    ["المحافظة", form.governorate || "غير محددة"],
    ["نوع النسخة", form.copyType || "غير محدد"],
    ["الغرض من الطلب", form.purpose || "غير محدد"],
  ];
  return (
    <Layout>
      <div className="container-app py-10">
        <Link
          to="/employee"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowRight size={17} />
          العودة إلى قائمة الطلبات
        </Link>
        <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <p className="text-sm font-bold text-gold-600 dark:text-gold-400">
              دراسة معاملة
            </p>
            <h1 className="mt-2 text-2xl font-black md:text-3xl">
              {r.service}
            </h1>
            <p className="mt-2 font-mono text-sm text-slate-500">{r.id}</p>
          </div>
          <Status status={r.status} />
        </div>
        <div className="mt-7 grid gap-6 xl:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <section className="card overflow-hidden">
              <div className="flex items-center gap-3 border-b p-5 dark:border-white/10">
                <UserCheck className="text-gold-600 dark:text-gold-400" />
                <div>
                  <h2 className="font-black">بيانات المواطن والطلب</h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    راجع البيانات وقارنها بالوثائق قبل اتخاذ أي قرار.
                  </p>
                </div>
              </div>
              <div className="grid gap-px bg-slate-100 sm:grid-cols-2 dark:bg-white/10">
                {fields.map(([label, value]) => (
                  <div key={label} className="bg-white p-5 dark:bg-[#19221c]">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {label}
                    </span>
                    <b className="mt-2 block">{value}</b>
                  </div>
                ))}
              </div>
              {form.notes && (
                <div className="border-t p-5 dark:border-white/10">
                  <span className="text-xs text-slate-500">
                    ملاحظات المواطن
                  </span>
                  <p className="mt-2 leading-7">{form.notes}</p>
                </div>
              )}
            </section>
            <section className="card overflow-hidden">
              <div className="flex items-center justify-between border-b p-5 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <Files className="text-gold-600 dark:text-gold-400" />
                  <div>
                    <h2 className="font-black">الوثائق المرفقة</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {documents.length} وثائق مرفقة
                    </p>
                  </div>
                </div>
              </div>
              {documents.length ? (
                <div className="divide-y dark:divide-white/10">
                  {documents.map(([label, file]) => (
                    <div
                      key={label}
                      className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <b className="block text-sm">{label}</b>
                        <span
                          className="mt-1 block truncate text-xs text-slate-400"
                          dir="ltr"
                        >
                          {file.name} · {(file.size / 1024).toFixed(0)} KB
                        </span>
                      </div>
                      <button
                        onClick={() => setSelectedDoc({ label, ...file })}
                        className="btn-secondary !px-3 !py-2"
                      >
                        <Eye size={16} />
                        معاينة البيانات
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-sm text-rose-600">
                  لا توجد وثائق مرفقة بهذا الطلب.
                </div>
              )}
              {selectedDoc && (
                <div className="border-t bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[.03]">
                  <div className="flex justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-gold-600">
                        معاينة بيانات الملف
                      </span>
                      <h3 className="mt-2 font-black">{selectedDoc.label}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedDoc(null)}
                      className="text-slate-400"
                    >
                      <XCircle />
                    </button>
                  </div>
                  <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center dark:border-white/20">
                    <FileText
                      className="mx-auto text-olive-600 dark:text-gold-400"
                      size={36}
                    />
                    <p className="mt-3 text-sm font-bold" dir="ltr">
                      {selectedDoc.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      في نظام الإنتاج يُعرض الملف المشفّر هنا بعد التحقق من
                      الصلاحية.
                    </p>
                  </div>
                </div>
              )}
            </section>
            <section className="card p-6">
              <div className="flex items-center gap-3">
                <Clock3 className="text-gold-600" />
                <h2 className="font-black">سجل المعاملة</h2>
              </div>
              <div className="mt-6 space-y-0">
                {(r.history || []).map((h, i) => (
                  <div
                    key={`${h.date}-${i}`}
                    className="relative flex gap-4 pb-6 last:pb-0"
                  >
                    <div className="relative z-10 mt-1 h-3 w-3 shrink-0 rounded-full bg-gold-500 ring-4 ring-gold-100 dark:ring-gold-950" />
                    {i < (r.history || []).length - 1 && (
                      <div className="absolute right-[5px] top-4 h-full w-px bg-slate-200 dark:bg-white/10" />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <b className="text-sm">
                          {statusMap[h.status]?.label || h.status}
                        </b>
                        <span className="text-xs text-slate-400">
                          {new Date(h.date).toLocaleString("ar-SY")}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {h.note}
                      </p>
                      {h.by && (
                        <span className="mt-1 block text-xs text-slate-400">
                          بواسطة: {h.by}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <aside className="space-y-5">
            <section className="card p-6">
              <div className="flex items-center gap-3">
                <ClipboardCheck className="text-gold-600 dark:text-gold-400" />
                <h2 className="font-black">قائمة التحقق</h2>
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                لا يمكن قبول الطلب قبل استكمال عناصر المراجعة الثلاثة.
              </p>
              <div className="mt-5 space-y-3">
                {[
                  ["identity", "مطابقة الهوية مع بيانات المواطن"],
                  ["data", "التحقق من صحة واكتمال البيانات"],
                  ["documents", "فحص الوثائق ووضوحها وصلاحيتها"],
                ].map(([key, label]) => (
                  <label
                    key={key}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm transition ${checks[key] ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30" : "border-slate-200 dark:border-white/10"}`}
                  >
                    <input
                      disabled={r.status !== "processing"}
                      type="checkbox"
                      checked={checks[key]}
                      onChange={(e) =>
                        setChecks({ ...checks, [key]: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 accent-emerald-600"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div
                  className="h-full bg-emerald-500 transition-all"
                  style={{
                    width: `${(Object.values(checks).filter(Boolean).length / 3) * 100}%`,
                  }}
                />
              </div>
            </section>
            <section className="card p-6">
              <div className="flex items-center gap-3">
                <MessageSquare className="text-gold-600 dark:text-gold-400" />
                <h2 className="font-black">قرار المراجعة</h2>
              </div>
              {r.status === "submitted" && (
                <>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    افتح الطلب للمراجعة الرسمية أولًا. سيُسجل اسم الموظف ووقت
                    بدء الدراسة.
                  </p>
                  <button
                    onClick={() => decide("processing")}
                    className="btn-primary mt-5 w-full"
                  >
                    <PlayCircle size={18} />
                    بدء دراسة الطلب
                  </button>
                </>
              )}
              {r.status === "processing" && (
                <>
                  <label className="label mt-5">ملاحظات الموظف</label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    maxLength="1000"
                    className="field min-h-28"
                    placeholder="دوّن نتيجة الدراسة أو سبب طلب التعديل/الرفض..."
                  />
                  <span className="mt-1 block text-left text-xs text-slate-400">
                    {note.length}/1000
                  </span>
                  <div className="mt-5 grid gap-2">
                    <button
                      disabled={!allChecked}
                      onClick={() => decide("completed")}
                      className="btn-primary w-full"
                    >
                      <CheckCircle2 size={18} />
                      قبول الطلب وإكماله
                    </button>
                    <button
                      onClick={() => decide("needs_edit")}
                      className="btn-secondary w-full !border-amber-300 !text-amber-700"
                    >
                      طلب تعديل من المواطن
                    </button>
                    <button
                      onClick={() => decide("rejected")}
                      className="btn-secondary w-full !border-rose-300 !text-rose-700"
                    >
                      <XCircle size={18} />
                      رفض الطلب
                    </button>
                  </div>
                </>
              )}
              {r.status === "needs_edit" && (
                <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-7 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
                  الطلب بانتظار استجابة المواطن للتعديلات المطلوبة.
                  <br />
                  <b>{r.reviewNote}</b>
                </div>
              )}
              {["completed", "rejected"].includes(r.status) && (
                <div
                  className={`mt-4 rounded-xl p-4 text-sm leading-7 ${r.status === "completed" ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300" : "bg-rose-50 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300"}`}
                >
                  تم إغلاق دراسة هذا الطلب.
                  <br />
                  {r.reviewNote && <b>{r.reviewNote}</b>}
                </div>
              )}
            </section>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-6 text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-300">
              كل قرار يُحفظ في سجل المعاملة مع اسم الموظف والتاريخ، ولا يمكن
              التراجع عن الطلب المكتمل أو المرفوض.
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}

export function EmployeeDashboard() {
  const { requests } = useApp();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const list = requests.filter(
    (r) =>
      (r.id.toLowerCase().includes(q.toLowerCase()) ||
        r.applicant.includes(q) ||
        r.service.includes(q)) &&
      (status === "all" || r.status === status),
  );
  return (
    <Layout>
      <div className="container-app py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold text-gold-600 dark:text-gold-400">
              مساحة الموظف
            </p>
            <h1 className="mt-2 text-3xl font-black">الطلبات الواردة</h1>
          </div>
          <div className="chip bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            <Clock3 size={15} />
            {
              requests.filter((r) =>
                ["submitted", "processing"].includes(r.status),
              ).length
            }{" "}
            طلبات في قائمة العمل
          </div>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <Metric
            icon={FileText}
            label="إجمالي الطلبات"
            value={requests.length}
          />
          <Metric
            icon={Clock3}
            label="بانتظار المراجعة"
            value={
              requests.filter(
                (r) => !["completed", "rejected"].includes(r.status),
              ).length
            }
            color="text-amber-600"
          />
          <Metric
            icon={CheckCircle2}
            label="الطلبات المكتملة"
            value={requests.filter((r) => r.status === "completed").length}
            color="text-emerald-600"
          />
        </div>
        <div className="card mt-7">
          <div className="flex flex-col gap-4 border-b p-5 lg:flex-row lg:items-center lg:justify-between dark:border-white/10">
            <div>
              <h2 className="font-black">قائمة المعاملات</h2>
              <p className="mt-1 text-xs text-slate-400">
                تظهر {list.length} من {requests.length} معاملات
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  className="absolute right-3 top-2.5 text-slate-400"
                  size={17}
                />
                <input
                  aria-label="البحث في الطلبات"
                  className="field !py-2 pr-9"
                  placeholder="رقم، اسم أو خدمة..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>
              <select
                aria-label="تصفية حسب الحالة"
                className="field !py-2 sm:w-44"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="all">جميع الحالات</option>
                {Object.entries(statusMap).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {list.length ? (
            <RequestTable requests={list} actions />
          ) : (
            <div className="p-12 text-center">
              <Search className="mx-auto text-slate-300" size={38} />
              <h3 className="mt-4 font-black">لا توجد نتائج مطابقة</h3>
              <button
                onClick={() => {
                  setQ("");
                  setStatus("all");
                }}
                className="mt-3 text-sm font-bold text-gold-600"
              >
                مسح عوامل التصفية
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
export function AdminDashboard() {
  const { requests, accounts, toggleAccountStatus } = useApp();
  const completed = requests.filter((r) => r.status === "completed").length;
  const completionRate = requests.length
    ? Math.round((completed / requests.length) * 100)
    : 0;
  const activity = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const iso = d.toISOString().slice(0, 10);
    return {
      label: new Intl.DateTimeFormat("ar-SY", { weekday: "short" }).format(d),
      count: requests.filter((r) => r.date === iso).length,
    };
  });
  const maxActivity = Math.max(1, ...activity.map((x) => x.count));
  return (
    <Layout>
      <div className="container-app py-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold text-gold-600 dark:text-gold-400">
              لوحة الإدارة
            </p>
            <h1 className="mt-2 text-3xl font-black">نظرة عامة على المنصة</h1>
          </div>
          <span className="chip bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <i className="h-2 w-2 animate-pulse rounded-full bg-current" />
            الأنظمة تعمل بصورة طبيعية
          </span>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Metric icon={Users} label="المستخدمون" value={accounts.length} />
          <Metric icon={FileText} label="الطلبات" value={requests.length} />
          <Metric
            icon={CheckCircle2}
            label="نسبة الإنجاز"
            value={`${completionRate}%`}
            color="text-emerald-600"
          />
          <Metric
            icon={Clock3}
            label="قيد المعالجة"
            value={
              requests.filter((r) =>
                ["submitted", "processing"].includes(r.status),
              ).length
            }
            color="text-amber-600"
          />
        </div>
        <div className="mt-7 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-black">نشاط الطلبات — آخر 7 أيام</h2>
              <span className="text-xs text-slate-400">
                بيانات فعلية من النسخة التجريبية
              </span>
            </div>
            <div className="mt-8 flex h-56 items-end gap-3">
              {activity.map((item, i) => (
                <div
                  key={`${item.label}-${i}`}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-bold text-slate-500">
                    {item.count}
                  </span>
                  <div
                    title={`${item.count} طلب`}
                    className="w-full rounded-t-lg bg-gradient-to-t from-olive-700 to-gold-400 transition-all"
                    style={{
                      height: `${Math.max(4, (item.count / maxActivity) * 82)}%`,
                    }}
                  />
                  <span className="text-xs text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h2 className="font-black">توزيع الحالات</h2>
            <div className="mt-6 space-y-5">
              {Object.entries(statusMap)
                .filter(([k]) => k !== "draft")
                .map(([k, v]) => {
                  const n = requests.filter((r) => r.status === k).length;
                  return (
                    <div key={k}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>{v.label}</span>
                        <b>{n}</b>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-gold-500"
                          style={{
                            width: `${n ? Math.max(8, (n / Math.max(1, requests.length)) * 100) : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
        <div className="card mt-7">
          <div className="flex items-center justify-between border-b p-5 dark:border-white/10">
            <h2 className="font-black">أحدث الطلبات</h2>
            <Link
              to="/employee"
              className="text-sm font-bold text-gold-600 dark:text-gold-400"
            >
              إدارة الطلبات
            </Link>
          </div>
          <RequestTable requests={requests} />
        </div>
        <div className="card mt-7 overflow-hidden">
          <div className="border-b p-5 dark:border-white/10">
            <h2 className="font-black">إدارة المستخدمين</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              استعراض الحسابات وتفعيلها أو إيقافها.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-right text-sm">
              <thead className="border-b border-slate-100 text-xs text-slate-500 dark:border-white/10">
                <tr>
                  <th className="p-4">المستخدم</th>
                  <th className="p-4">البريد الإلكتروني</th>
                  <th className="p-4">الدور</th>
                  <th className="p-4">الحالة</th>
                  <th className="p-4">إجراء</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-slate-100 last:border-0 dark:border-white/5"
                  >
                    <td className="p-4 font-bold">{a.name}</td>
                    <td className="p-4 text-slate-500" dir="ltr">
                      {a.email}
                    </td>
                    <td className="p-4">
                      <span className="chip bg-olive-50 text-olive-700 dark:bg-white/5 dark:text-gold-300">
                        {roleLabels[a.role]}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`chip ${a.isActive === false ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"}`}
                      >
                        {a.isActive === false ? "موقوف" : "نشط"}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => toggleAccountStatus(a.id)}
                        className={`rounded-lg border px-3 py-2 text-xs font-bold ${a.isActive === false ? "border-emerald-200 text-emerald-700" : "border-rose-200 text-rose-700"}`}
                      >
                        {a.isActive === false ? "تفعيل" : "إيقاف"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
