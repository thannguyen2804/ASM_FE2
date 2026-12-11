import Link from "next/link";
import AuthForm from "@/components/authForm";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";

export const metadata = {
  title: "Tạo tài khoản — Mộc Studio",
  description: "Tạo tài khoản Mộc Studio để lưu lại những món đồ bạn yêu thích.",
};

export default function RegisterPage() {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content" className="auth-page auth-page-register">
        <section className="auth-card">
          <Link className="breadcrumb" href="/">
            ← Trở về trang chủ
          </Link>
          <p className="eyebrow">MỘC CÓ MỘT CHỖ DÀNH CHO BẠN</p>
          <h1>Bắt đầu từ <em>một lời chào.</em></h1>
          <p className="auth-intro">
            Tạo tài khoản để lưu lại những món đồ khiến bạn mỉm cười.
          </p>
          <AuthForm mode="register" />
        </section>
        <div className="auth-aside">
          <div className="auth-aside-image" role="img" aria-label="Không gian sống tối giản cùng chất liệu tự nhiên" />
          <p>Chọn ít thôi. Chọn món mình thật sự thương.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
