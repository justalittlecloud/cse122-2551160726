const form = document.getElementById("form-dang-ky");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const summaryEl = document.getElementById("tb-tong");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(input, msgEl, isValid, message) {
  input.classList.remove("ok", "loi");
  msgEl.classList.remove("ok", "loi");

  if (isValid) {
    input.classList.add("ok");
    msgEl.classList.add("ok");
    msgEl.textContent = "✓ Hợp lệ";
  } else {
    input.classList.add("loi");
    msgEl.classList.add("loi");
    msgEl.textContent = `✗ ${message}`;
  }
}

function validateFullname() {
  const msgEl = document.getElementById("tb-fullname");
  const value = fullnameInput.value.trim();

  if (value.length < 2) {
    setFieldState(fullnameInput, msgEl, false, "Họ và tên phải có ít nhất 2 ký tự.");
    return false;
  }
  setFieldState(fullnameInput, msgEl, true, "");
  return true;
}

function validateEmail() {
  const msgEl = document.getElementById("tb-email");
  const value = emailInput.value.trim();

  if (!value) {
    setFieldState(emailInput, msgEl, false, "Email không được để trống.");
    return false;
  }
  if (!emailRegex.test(value)) {
    setFieldState(emailInput, msgEl, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn).");
    return false;
  }
  setFieldState(emailInput, msgEl, true, "");
  return true;
}

function validatePassword() {
  const msgEl = document.getElementById("tb-password");
  const value = passwordInput.value;

  if (value.length < 6) {
    setFieldState(passwordInput, msgEl, false, "Mật khẩu phải có ít nhất 6 ký tự.");
    return false;
  }
  setFieldState(passwordInput, msgEl, true, "");
  return true;
}

function validateConfirmPassword() {
  const msgEl = document.getElementById("tb-confirm-password");
  const value = confirmPasswordInput.value;

  if (!value) {
    setFieldState(confirmPasswordInput, msgEl, false, "Vui lòng xác nhận mật khẩu.");
    return false;
  }
  if (value !== passwordInput.value) {
    setFieldState(confirmPasswordInput, msgEl, false, "Mật khẩu nhập lại không khớp.");
    return false;
  }
  setFieldState(confirmPasswordInput, msgEl, true, "");
  return true;
}

fullnameInput.addEventListener("input", validateFullname);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", () => {
  validatePassword();
  if (confirmPasswordInput.value.length > 0) {
    validateConfirmPassword();
  }
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const okName = validateFullname();
  const okEmail = validateEmail();
  const okPass = validatePassword();
  const okConfirm = validateConfirmPassword();

  summaryEl.classList.remove("ok", "loi");

  if (okName && okEmail && okPass && okConfirm) {
    summaryEl.classList.add("ok");
    summaryEl.textContent = "Đăng ký thành công! Tất cả thông tin đều hợp lệ.";
  } else {
    summaryEl.classList.add("loi");
    summaryEl.textContent = "Vui lòng kiểm tra lại các trường báo lỗi ở trên.";
  }
});
