export const allowedTransitions = {
  submitted: ["processing", "needs_edit", "rejected"],
  processing: ["needs_edit", "completed", "rejected"],
  needs_edit: [],
  draft: [],
  completed: [],
  rejected: [],
};

export const canTransition = (from, to) =>
  Boolean(allowedTransitions[from]?.includes(to));

const fallbackUuid = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
export const makeRequestReference = (
  date = new Date(),
  uuid = globalThis.crypto?.randomUUID?.() || fallbackUuid(),
) =>
  `REQ-${date.getFullYear()}-${uuid.replaceAll("-", "").slice(0, 10).toUpperCase()}`;

export function validateUpload(file) {
  if (!file) return { ok: false, message: "لم يتم اختيار ملف" };
  const allowed = ["application/pdf", "image/jpeg", "image/png"];
  if (!allowed.includes(file.type))
    return { ok: false, message: "الملف غير مدعوم. استخدم PDF أو JPG أو PNG" };
  if (file.size > 5 * 1024 * 1024)
    return { ok: false, message: "حجم الملف يتجاوز 5MB" };
  return { ok: true };
}

export const roleLabels = { citizen: "مواطن", employee: "موظف", admin: "مدير" };
