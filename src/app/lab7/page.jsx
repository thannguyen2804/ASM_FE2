import Link from "next/link";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";

export const metadata = {
  title: "Lab 7 — Đăng nhập và đăng ký",
};

export default function Lab7Page() {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content" className="lab7-page">
        <section className="lab7-card">
          <p className="eyebrow">BÀI THỰC HÀNH 7</p>
          <h1>Đăng nhập bằng React Context</h1>
          <p>
            Tạo tài khoản mới, đăng nhập, rồi xem trạng thái tài khoản ở đầu
            trang. Bạn có thể đăng xuất bằng nút bên cạnh tên.
          </p>
          <div className="lab7-actions">
            <Link className="button button-dark" href="/register">
              Đăng ký
            </Link>
            <Link className="button button-light" href="/login">
              Đăng nhập
            </Link>
          </div>
          <Link className="breadcrumb" href="/labs">
            ← Danh sách Lab 5–8
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
