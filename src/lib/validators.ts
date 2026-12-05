export type FieldErrors = Record<string, string>;

const USERNAME = /^[\p{L}\p{N}_]{3,20}$/u;
const PHONE = /^1\d{10}$/;

export type RegisterInput = {
  username: string;
  nickname: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

export type RegisterData = {
  username: string;
  nickname: string;
  phone: string;
  password: string;
};

export function validateRegister(
  input: RegisterInput,
): { ok: true; data: RegisterData } | { ok: false; fieldErrors: FieldErrors } {
  const fieldErrors: FieldErrors = {};
  const username = input.username.trim();
  const nickname = input.nickname.trim();
  const phone = input.phone.trim();
  const password = input.password;

  if (!USERNAME.test(username)) {
    fieldErrors.username = "用户名需要 3 到 20 位，可以是中文、字母、数字或下划线";
  }
  if (nickname.length < 1 || nickname.length > 20) {
    fieldErrors.nickname = "昵称需要 1 到 20 个字";
  }
  if (phone && !PHONE.test(phone)) {
    fieldErrors.phone = "手机号需要是 11 位，并以 1 开头";
  }
  if (password.length < 6 || password.length > 64) {
    fieldErrors.password = "密码需要 6 到 64 位";
  }
  if (password !== input.confirmPassword) {
    fieldErrors.confirmPassword = "两次输入的密码不一致";
  }

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };
  return { ok: true, data: { username, nickname, phone, password } };
}

export type LoginData = { username: string; password: string };

export function validateLogin(
  input: LoginData,
): { ok: true; data: LoginData } | { ok: false; fieldErrors: FieldErrors } {
  const fieldErrors: FieldErrors = {};
  const username = input.username.trim();
  const password = input.password;
  if (!username) fieldErrors.username = "请填写用户名";
  if (!password) fieldErrors.password = "请填写密码";
  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };
  return { ok: true, data: { username, password } };
}

export type CheckoutData = {
  contactName: string;
  phone: string;
  address: string;
  note: string;
};

export function validateCheckout(
  input: CheckoutData,
): { ok: true; data: CheckoutData } | { ok: false; fieldErrors: FieldErrors } {
  const fieldErrors: FieldErrors = {};
  const contactName = input.contactName.trim();
  const phone = input.phone.trim();
  const address = input.address.trim();
  const note = input.note.trim();

  if (contactName.length < 1 || contactName.length > 20) {
    fieldErrors.contactName = "请填写收货人，20 个字以内";
  }
  if (!PHONE.test(phone)) {
    fieldErrors.phone = "请填写 11 位手机号";
  }
  if (address.length < 4 || address.length > 80) {
    fieldErrors.address = "地址需要 4 到 80 个字，例如宿舍楼和房间号";
  }
  if (note.length > 100) {
    fieldErrors.note = "备注最多 100 个字";
  }

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };
  return { ok: true, data: { contactName, phone, address, note } };
}

export function parseId(value: unknown): number | null {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
}
