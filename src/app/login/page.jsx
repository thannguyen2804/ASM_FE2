import Link from "next/link";
import AuthForm from "@/components/authForm";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";

export const metadata = {
  title: "Đăng nhập — Mộc Studio",
  description: "Đăng nhập tài khoản Mộc Studio.",
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content" className="auth-page">
        <section className="auth-card">
          <Link className="breadcrumb" href="/">
            ← Trở về trang chủ
          </Link>
          <p className="eyebrow">MỪNG BẠN TRỞ LẠI</p>
          <h1>Chào bạn <em>thân quen.</em></h1>
          <p className="auth-intro">
            Đăng nhập để tiếp tục hành trình làm đẹp cho ngôi nhà của mình.
          </p>
          <div className="demo-account">
            <span>Tài khoản quản trị demo</span>
            <strong>admin@moc.vn</strong>
            <strong>admin123</strong>
          </div>
          <AuthForm mode="login" />
        </section>
        <div className="auth-aside">
          <div className="auth-aside-image" role="img" aria-label="Một góc nhà ấm cúng và yên bình" />
          <p>“Nhà là nơi mình có thể thở ra thật nhẹ.”</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
