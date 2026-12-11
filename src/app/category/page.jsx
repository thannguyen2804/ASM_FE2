import Link from "next/link";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";
import ProductCollection from "@/components/productCollection";
import { products } from "@/lib/products";

export const metadata = {
  title: "Danh mục sản phẩm — Mộc Studio",
  description: "Khám phá các món đồ nội thất và trang trí được chọn lựa tại Mộc.",
};

export default function CategoriesPage() {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content">
        <section className="collection-hero">
          <p className="eyebrow">MỘC STUDIO — LIVING WITH CARE</p>
          <h1>
            Chọn món nhỏ,
            <br />
            thương <em>nhà mình.</em>
          </h1>
          <p>
            Từ ánh đèn ấm đến món gốm xinh, mỗi lựa chọn đều bắt đầu từ cảm giác
            muốn trở về nhà.
          </p>
        </section>
        <nav className="category-pills" aria-label="Chọn danh mục">
          <Link className="selected" href="/category/all">
            Tất cả
          </Link>
          <Link href="/category/furniture">Nội thất</Link>
          <Link href="/category/lighting">Đèn & chiếu sáng</Link>
          <Link href="/category/ceramics">Gốm & trang trí</Link>
          <Link href="/category/textiles">Vải vóc</Link>
        </nav>
        <section className="collection-page-products">
          <ProductCollection products={products} title="Tất cả sản phẩm" />
        </section>
      </main>
      <Footer />
    </>
  );
}
