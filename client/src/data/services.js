// بيانات حالة التطبيق فقط. كتالوج الخدمات يُجلب من GET /api/services عبر Axios.
export const seedRequests = [
  {
    id: "REQ-2026-00421",
    serviceId: "civil-record",
    service: "إصدار بيان قيد فردي",
    date: "2026-08-13",
    status: "processing",
    progress: 60,
    userId: 1,
    applicant: "أحمد محمد الخطيب",
  },
  {
    id: "REQ-2026-00389",
    serviceId: "birth",
    service: "تسجيل واقعة ولادة",
    date: "2026-08-08",
    status: "needs_edit",
    progress: 35,
    userId: 1,
    applicant: "أحمد محمد الخطيب",
  },
  {
    id: "REQ-2026-00214",
    serviceId: "family",
    service: "إصدار بيان عائلي",
    date: "2026-07-28",
    status: "completed",
    progress: 100,
    userId: 1,
    applicant: "أحمد محمد الخطيب",
  },
];

export const statusMap = {
  draft: {
    label: "مسودة",
    style: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
  },
  submitted: {
    label: "مرسل",
    style: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  },
  processing: {
    label: "قيد المعالجة",
    style: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
  needs_edit: {
    label: "بحاجة لتعديل",
    style: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  },
  completed: {
    label: "مكتمل",
    style:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
  rejected: {
    label: "مرفوض",
    style: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  },
};
