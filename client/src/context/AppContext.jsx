import { createContext, useContext, useEffect, useState } from "react";
import { seedRequests } from "../data/services";
import { canTransition, makeRequestReference } from "../utils/workflow";

const C = createContext();
const seededAccounts = [
  {
    id: 1,
    name: "أحمد محمد الخطيب",
    role: "citizen",
    nationalId: "02010012345",
    email: "citizen@demo.sy",
    password: "Demo@123",
    isActive: true,
  },
  {
    id: 2,
    name: "ليلى حسن",
    role: "employee",
    nationalId: null,
    email: "employee@demo.sy",
    password: "Demo@123",
    isActive: true,
  },
  {
    id: 3,
    name: "سامر الإدارة",
    role: "admin",
    nationalId: null,
    email: "admin@demo.sy",
    password: "Demo@123",
    isActive: true,
  },
];
const safeUser = ({ id, name, role, nationalId, email }) => ({
  id,
  name,
  role,
  nationalId,
  email,
});

const migrateRequest = (r) => ({
  ...r,
  userId: r.userId ?? (r.applicant === "أحمد محمد الخطيب" ? 1 : null),
  serviceId: r.serviceId,
  form: r.form || {
    name: r.applicant,
    nationalId: "02010012345",
    phone: "0991234567",
    governorate: "دمشق",
    copyType: "نسخة إلكترونية",
    purpose: "استخدام شخصي",
    notes: "طلب تجريبي محفوظ من إصدار سابق.",
    files: {
      "صورة الهوية الشخصية": {
        name: "identity-document.pdf",
        size: 248000,
        type: "application/pdf",
      },
    },
  },
  history: r.history || [
    {
      status: "submitted",
      date: r.date,
      note: "تم إرسال الطلب من المواطن",
      by: r.applicant,
    },
    ...(r.status !== "submitted"
      ? [
          {
            status: r.status,
            date: r.date,
            note: "آخر حالة محفوظة للطلب",
            by: "النظام",
          },
        ]
      : []),
  ],
});

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );
  const [accounts, setAccounts] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("accounts")) || seededAccounts
      ).map((a) => ({ ...a, isActive: a.isActive !== false }));
    } catch {
      return seededAccounts;
    }
  });
  const [user, setUser] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("user"));
      return saved &&
        typeof saved.name === "string" &&
        ["citizen", "employee", "admin"].includes(saved.role)
        ? saved
        : null;
    } catch {
      return null;
    }
  });
  const [requests, setRequests] = useState(() => {
    try {
      return (JSON.parse(localStorage.getItem("requests")) || seedRequests).map(
        migrateRequest,
      );
    } catch {
      return seedRequests.map(migrateRequest);
    }
  });
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const dark = theme === "dark";
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    localStorage.setItem("theme", theme);
  }, [theme]);
  useEffect(() => {
    localStorage.setItem("accounts", JSON.stringify(accounts));
  }, [accounts]);
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);
  useEffect(() => {
    localStorage.setItem("requests", JSON.stringify(requests));
  }, [requests]);

  const notify = (message, type = "success") => {
    const id = Date.now();
    setToasts((v) => [...v, { id, message, type }]);
    setTimeout(() => setToasts((v) => v.filter((t) => t.id !== id)), 3200);
  };

  const login = (email, password) => {
    const account = accounts.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase(),
    );
    if (!account || account.password !== password)
      return {
        ok: false,
        message: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      };
    if (account.isActive === false)
      return { ok: false, message: "هذا الحساب موقوف. تواصل مع إدارة النظام" };
    const logged = safeUser(account);
    setUser(logged);
    notify(`مرحبًا ${logged.name}`);
    return { ok: true, user: logged };
  };

  const register = ({ name, nationalId, email, password }) => {
    const normalized = email.trim().toLowerCase();
    if (accounts.some((a) => a.email.toLowerCase() === normalized))
      return { ok: false, message: "البريد الإلكتروني مسجل مسبقًا" };
    if (accounts.some((a) => a.nationalId && a.nationalId === nationalId))
      return { ok: false, message: "الرقم الوطني مسجل مسبقًا" };
    const account = {
      id: Date.now(),
      name: name.trim(),
      nationalId,
      email: normalized,
      password,
      role: "citizen",
      isActive: true,
    };
    setAccounts((v) => [...v, account]);
    const logged = safeUser(account);
    setUser(logged);
    notify("تم إنشاء الحساب وإضافته بنجاح");
    return { ok: true, user: logged };
  };

  const logout = () => {
    setUser(null);
    notify("تم تسجيل الخروج", "info");
  };
  const toggleAccountStatus = (id) => {
    if (user?.id === id) {
      notify("لا يمكنك إيقاف حسابك الحالي", "error");
      return;
    }
    setAccounts((v) =>
      v.map((a) =>
        a.id === id ? { ...a, isActive: a.isActive === false } : a,
      ),
    );
    notify("تم تحديث حالة الحساب");
  };
  const addRequest = (data) => {
    const date = new Date().toISOString().slice(0, 10);
    const req = {
      ...data,
      id: makeRequestReference(),
      date,
      status: "submitted",
      progress: 15,
      userId: user?.id,
      applicant: user?.name || "مستخدم تجريبي",
      history: [
        {
          status: "submitted",
          date,
          note: "تم إرسال الطلب من المواطن",
          by: user?.name,
        },
      ],
    };
    setRequests((v) => [req, ...v]);
    notify("تم إرسال الطلب بنجاح");
    return req;
  };
  const resubmitRequest = (id, file) => {
    const current = requests.find((r) => r.id === id);
    if (
      !current ||
      current.userId !== user?.id ||
      current.status !== "needs_edit"
    ) {
      notify("لا يمكن إعادة إرسال هذا الطلب في حالته الحالية", "error");
      return false;
    }
    const date = new Date().toISOString();
    setRequests((v) =>
      v.map((r) =>
        r.id === id
          ? {
              ...r,
              status: "submitted",
              progress: 20,
              reviewNote: null,
              form: {
                ...r.form,
                files: { ...(r.form?.files || {}), "مرفق التصحيح": file },
              },
              history: [
                ...(r.history || []),
                {
                  status: "submitted",
                  date,
                  note: "أكمل المواطن التعديلات المطلوبة وأعاد إرسال الطلب",
                  by: user.name,
                },
              ],
            }
          : r,
      ),
    );
    notify("تم إرفاق التصحيح وإعادة إرسال الطلب");
    return true;
  };
  const updateRequest = (id, status, note = "", reviewData = {}) => {
    const current = requests.find((r) => r.id === id);
    if (!current || !canTransition(current.status, status)) {
      notify("هذا الانتقال غير مسموح لحالة الطلب الحالية", "error");
      return false;
    }
    const date = new Date().toISOString();
    setRequests((v) =>
      v.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              reviewNote: note || r.reviewNote,
              reviewedBy: user?.name,
              reviewData: { ...(r.reviewData || {}), ...reviewData },
              progress:
                status === "completed"
                  ? 100
                  : status === "needs_edit"
                    ? 40
                    : status === "rejected"
                      ? 100
                      : status === "processing"
                        ? 60
                        : 70,
              history: [
                ...(r.history || []),
                {
                  status,
                  date,
                  note: note || "تم تحديث حالة الطلب",
                  by: user?.name,
                },
              ],
            }
          : r,
      ),
    );
    notify("تم حفظ قرار المراجعة وتحديث حالة الطلب");
    return true;
  };

  return (
    <C.Provider
      value={{
        theme,
        setTheme,
        user,
        accounts,
        login,
        register,
        logout,
        toggleAccountStatus,
        requests,
        addRequest,
        resubmitRequest,
        updateRequest,
        toasts,
        notify,
      }}
    >
      {children}
    </C.Provider>
  );
}
export const useApp = () => useContext(C);
