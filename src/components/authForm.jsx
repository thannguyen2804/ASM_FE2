"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/authContext";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const [message, setMessage] = useState("");
  const { register, login } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const email = String(formData.get("email") ?? "");

    if (isRegister) {
      const confirmation = String(formData.get("confirmPassword") ?? "");
      if (password !== confirmation) {
        setMessage("Mật khẩu xác nhận chưa khớp. Bạn kiểm tra lại nhé.");
        setSubmitting(false);
        return;
      }

      const error = await register({
        name: String(formData.get("name") ?? ""),
        email,
        password,
      });
      if (error) {
        setMessage(error);
        setSubmitting(false);
        return;
      }
      sessionStorage.setItem("moc_login_success", "Tạo tài khoản thành công. Chào mừng bạn đến Mộc!");
      router.push("/");
      router.refresh();
      return;
    }

    const error = await login({ email, password });
    if (error) {
      setMessage(error);
      setSubmitting(false);
      return;
    }
    sessionStorage.setItem("moc_login_success", "Đăng nhập thành công. Chào mừng bạn trở lại!");
    router.push("/");
    router.refresh();
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {isRegister && (
        <label className="form-field">
          <span>Tên của bạn</span>
          <input
            autoComplete="name"
            name="name"
            placeholder="Tên bạn muốn Mộc gọi"
            required
          />
        </label>
      )}
      <label className="form-field">
        <span>Email</span>
        <input
          autoComplete="email"
          name="email"
          placeholder="ban@email.com"
          required
          type="email"
        />
      </label>
      <label className="form-field">
        <span>Mật khẩu</span>
        <input
          autoComplete={isRegister ? "new-password" : "current-password"}
          minLength={8}
          name="password"
          placeholder="Ít nhất 8 ký tự"
          required
          type="password"
        />
      </label>
      {isRegister && (
        <label className="form-field">
          <span>Nhập lại mật khẩu</span>
          <input
            autoComplete="new-password"
            minLength={8}
            name="confirmPassword"
            placeholder="Nhập lại mật khẩu của bạn"
            required
            type="password"
          />
        </label>
      )}
      {!isRegister && (
        <div className="auth-options">
          <label className="remember-option">
            <input name="remember" type="checkbox" />
            <span>Ghi nhớ đăng nhập</span>
          </label>
          <span className="auth-help">Quên mật khẩu?</span>
        </div>
      )}
      <button className="button button-dark auth-submit" disabled={submitting} type="submit">
        {submitting
          ? "Đang xử lý..."
          : isRegister
            ? "Tạo tài khoản"
            : "Đăng nhập"}{" "}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="auth-message" aria-live="polite" role="status">
        {message}
      </p>
      <p className="auth-switch">
        {isRegister ? "Đã có tài khoản?" : "Lần đầu ghé Mộc?"}{" "}
        <Link href={isRegister ? "/login" : "/register"}>
          {isRegister ? "Đăng nhập" : "Tạo tài khoản"}
        </Link>
      </p>
    </form>
  );
}
