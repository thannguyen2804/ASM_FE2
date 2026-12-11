import Link from "next/link";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";

export default function NotFoundPage() {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content" className="not-found-page">
        <p className="eyebrow">MỘC ƠI, MÌNH LẠC MẤT RỒI</p>
        <h1>
          Trang này chưa
          <br />
          <em>tìm thấy.</em>
        </h1>
        <p>
          Có thể đường dẫn đã đổi hoặc món đồ này không còn ở đây. Mình cùng
          quay về xem những góc nhà khác nhé.
        </p>
        <Link className="button button-dark" href="/category/all">
          Khám phá sản phẩm <span aria-hidden="true">↗</span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
