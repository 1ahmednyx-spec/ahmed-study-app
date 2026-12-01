import { createAuthClient } from "https://esm.sh/@neon/auth@0.8.2?bundle";

const AUTH_URL = "https://ep-empty-glade-bgxqaygy.neonauth.c-9.eu-central-1.aws.neon.tech/ahmed_study_platform/auth";
const auth = createAuthClient(AUTH_URL);
const $ = selector => document.querySelector(selector);
const statusBox = $("#authStatus");
const emailKey = "ahmed-study-auth-email";
let lastEmail = sessionStorage.getItem(emailKey) || "";

function setStatus(message, kind = "info") {
  statusBox.textContent = message;
  statusBox.dataset.kind = kind;
  statusBox.hidden = !message;
}
function clearStatus() {
  statusBox.textContent = "";
  statusBox.hidden = true;
}
function rememberEmail(email) {
  lastEmail = String(email || "").trim().toLowerCase();
  if (lastEmail) sessionStorage.setItem(emailKey, lastEmail);
}
function showPanel(name) {
  document.querySelectorAll("[data-auth-panel]").forEach(panel => {
    panel.hidden = panel.dataset.authPanel !== name;
  });
  const tabs = $("[data-auth-tabs]");
  if (tabs) tabs.hidden = !["signin", "signup"].includes(name);
  document.querySelectorAll("[data-auth-tab]").forEach(tab => {
    const active = tab.dataset.authTab === name;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  if (name === "verify") $("#verifyEmail").value = lastEmail;
  if (name === "forgot") $("#forgotEmail").value = lastEmail;
  if (name === "reset") $("#resetEmail").value = lastEmail;
  if (name === "signin") $("#signInEmail").value = lastEmail;
  if (name === "signup") $("#signUpEmail").value = lastEmail;
  clearStatus();
}
function describeError(error) {
  const raw = String(error?.message || error?.code || error || "").toLowerCase();
  if (raw.includes("invalid email") || raw.includes("email is invalid")) return "البريد الإلكتروني غير صحيح.";
  if (raw.includes("invalid email or password") || raw.includes("invalid credentials") || raw.includes("incorrect password")) return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  if (raw.includes("email not verified") || raw.includes("not verified") || raw.includes("unverified")) return "البريد الإلكتروني غير مؤكد. افتح خيار تأكيد البريد وأدخل الرمز المرسل إليك.";
  if (raw.includes("already exists") || raw.includes("already registered") || raw.includes("user already")) return "هذا البريد مسجل بالفعل. جرّب تسجيل الدخول أو استعادة كلمة المرور.";
  if (raw.includes("invalid otp") || raw.includes("otp is invalid") || raw.includes("expired")) return "رمز التحقق غير صحيح أو انتهت صلاحيته. اطلب رمزًا جديدًا.";
  if (raw.includes("password") && (raw.includes("length") || raw.includes("short"))) return "كلمة المرور يجب أن تكون 8 أحرف على الأقل.";
  if (raw.includes("rate limit") || raw.includes("too many")) return "تم تجاوز عدد المحاولات المسموح. انتظر قليلًا ثم حاول مرة أخرى.";
  return "تعذر إتمام العملية الآن. راجع البيانات وحاول مرة أخرى.";
}
function throwOnError(result) {
  if (result?.error) throw result.error;
  return result?.data;
}
function setBusy(form, busy) {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;
  if (busy) {
    button.dataset.originalLabel = button.textContent;
    button.textContent = "جارٍ التنفيذ…";
    button.disabled = true;
  } else {
    button.textContent = button.dataset.originalLabel || button.textContent;
    button.disabled = false;
  }
}
function extractUser(result) {
  const data = result?.data;
  return data?.user || data?.session?.user || null;
}
async function currentUser() {
  const result = await auth.getSession();
  throwOnError(result);
  return extractUser(result);
}
function showAccount(user) {
  $("#accountName").textContent = user?.name || "حساب الطالب";
  $("#accountEmail").textContent = user?.email || "";
  $("#accountAvatar").textContent = (user?.name || user?.email || "ط").trim().charAt(0).toUpperCase();
  $("#accountVerification").textContent = user?.emailVerified ? "مؤكد" : "قيد التأكيد";
  showPanel("account");
}
function emailOtp() {
  if (!auth.emailOtp) throw new Error("Email verification is not available on this auth client.");
  return auth.emailOtp;
}

document.querySelectorAll("[data-auth-tab]").forEach(button => {
  button.addEventListener("click", () => showPanel(button.dataset.authTab));
});
document.querySelectorAll("[data-auth-view]").forEach(button => {
  button.addEventListener("click", () => showPanel(button.dataset.authView));
});

$("#signInForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const email = form.elements.email.value.trim().toLowerCase();
  rememberEmail(email);
  setBusy(form, true);
  try {
    throwOnError(await auth.signIn.email({ email, password: form.elements.password.value }));
    const user = await currentUser();
    if (!user) throw new Error("Session not restored after sign in.");
    showAccount(user);
    setStatus("تم تسجيل الدخول بنجاح.", "success");
  } catch (error) {
    setStatus(describeError(error), "error");
  } finally {
    setBusy(form, false);
  }
});

$("#signUpForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  if (password !== form.elements.confirm.value) {
    setStatus("كلمتا المرور غير متطابقتين.", "error");
    return;
  }
  rememberEmail(email);
  setBusy(form, true);
  try {
    throwOnError(await auth.signUp.email({ name, email, password }));
    showPanel("verify");
    setStatus("تم إنشاء الحساب. أدخل رمز التأكيد الذي أُرسل إلى بريدك الإلكتروني.", "success");
  } catch (error) {
    setStatus(describeError(error), "error");
  } finally {
    setBusy(form, false);
  }
});

$("#verifyEmailForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const email = form.elements.email.value.trim().toLowerCase();
  const otp = form.elements.otp.value.trim();
  rememberEmail(email);
  setBusy(form, true);
  try {
    throwOnError(await emailOtp().verifyEmail({ email, otp }));
    const user = await currentUser();
    if (user) {
      showAccount(user);
      setStatus("تم تأكيد البريد وتسجيل الدخول بنجاح.", "success");
    } else {
      showPanel("signin");
      setStatus("تم تأكيد البريد بنجاح. سجّل الدخول للمتابعة.", "success");
    }
  } catch (error) {
    setStatus(describeError(error), "error");
  } finally {
    setBusy(form, false);
  }
});

$("#resendVerification").addEventListener("click", async () => {
  const email = $("#verifyEmail").value.trim().toLowerCase();
  if (!email) {
    setStatus("اكتب بريدك الإلكتروني أولًا.", "error");
    return;
  }
  rememberEmail(email);
  const button = $("#resendVerification");
  button.disabled = true;
  try {
    throwOnError(await emailOtp().sendVerificationOtp({ email, type: "email-verification" }));
    setStatus("تم إرسال رمز تحقق جديد إلى بريدك.", "success");
  } catch (error) {
    setStatus(describeError(error), "error");
  } finally {
    button.disabled = false;
  }
});

$("#forgotPasswordForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const email = form.elements.email.value.trim().toLowerCase();
  rememberEmail(email);
  setBusy(form, true);
  try {
    throwOnError(await emailOtp().requestPasswordReset({ email }));
    showPanel("reset");
    setStatus("تم إرسال رمز استعادة كلمة المرور إلى بريدك الإلكتروني.", "success");
  } catch (error) {
    setStatus(describeError(error), "error");
  } finally {
    setBusy(form, false);
  }
});

$("#resetPasswordForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const email = form.elements.email.value.trim().toLowerCase();
  rememberEmail(email);
  setBusy(form, true);
  try {
    throwOnError(await emailOtp().resetPassword({
      email,
      otp: form.elements.otp.value.trim(),
      password: form.elements.password.value
    }));
    showPanel("signin");
    setStatus("تم تغيير كلمة المرور. سجّل الدخول باستخدام كلمة المرور الجديدة.", "success");
  } catch (error) {
    setStatus(describeError(error), "error");
  } finally {
    setBusy(form, false);
  }
});

$("#signOutButton").addEventListener("click", async () => {
  const button = $("#signOutButton");
  button.disabled = true;
  try {
    throwOnError(await auth.signOut());
    showPanel("signin");
    setStatus("تم تسجيل الخروج من حسابك.", "success");
  } catch (error) {
    setStatus(describeError(error), "error");
  } finally {
    button.disabled = false;
  }
});

async function init() {
  try {
    const user = await currentUser();
    $("#authLoading").hidden = true;
    $("#authForms").hidden = false;
    if (user) showAccount(user);
    else showPanel("signin");
  } catch {
    $("#authLoading").hidden = true;
    $("#authForms").hidden = false;
    showPanel("signin");
    setStatus("تعذر الاتصال بخدمة الحسابات. تأكد من اتصال الإنترنت ثم أعد تحميل الصفحة.", "error");
  }
}
init();
