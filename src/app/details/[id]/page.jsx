import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/footer";
import Header from "@/components/header";
import ItemProduct from "@/components/itemProduct";
import Nav from "@/components/nav";
import { formatPrice, products } from "@/lib/products";

function getProduct(id) {
  return products.find((item) => item.id === Number(id));
}

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export const metadata = {
  title: "Chi tiết sản phẩm — Mộc Studio",
  description: "Xem thông tin chi tiết và chọn món đồ phù hợp cho ngôi nhà.",
};

export default function ProductDetailsPage({ params }) {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content" className="details-page">
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <ProductDetails params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function ProductDetails({ params }) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  const relatedProducts = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 3);

  return (
    <>
      <nav className="breadcrumb details-breadcrumb" aria-label="Đường dẫn">
        <Link href="/">Trang chủ</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/category/${product.category}`}>{product.categoryName}</Link>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>
      <section className="product-details-layout">
          <div
            className={`details-image tone-${product.tone}`}
            role="img"
            aria-label={product.name}
            style={{ backgroundImage: `url("${product.image}")` }}
          >
            {product.badge && (
              <span className="product-badge">{product.badge}</span>
            )}
          </div>
          <div className="details-copy">
            <p className="eyebrow">{product.categoryName}</p>
            <h1>{product.name}</h1>
            <p className="details-price">
              {formatPrice(product.price)}
              {product.originalPrice && (
                <del>{formatPrice(product.originalPrice)}</del>
              )}
            </p>
            <p className="details-description">{product.description}</p>
            <div className="details-availability">
              <span aria-hidden="true">●</span> Sẵn sàng làm đẹp cho ngôi nhà bạn
            </div>
            <Link
              className="button button-dark details-action"
              href={`/category/${product.category}`}
            >
              Khám phá thêm {product.categoryName.toLocaleLowerCase("vi")}
              <span aria-hidden="true">↗</span>
            </Link>
            <p className="details-note">
              Cần tư vấn thêm?{" "}
              <a href="mailto:hello@mocstudio.vn">Mộc luôn sẵn lòng trò chuyện.</a>
            </p>
            <div className="details-specs">
              <h2>Thông tin sản phẩm</h2>
              <dl>
                <div>
                  <dt>Chất liệu</dt>
                  <dd>{product.materials}</dd>
                </div>
                <div>
                  <dt>Kích thước</dt>
                  <dd>{product.dimensions}</dd>
                </div>
                <div>
                  <dt>Giao hàng</dt>
                  <dd>Gói ghém cẩn thận, giao hàng toàn quốc</dd>
                </div>
              </dl>
            </div>
          </div>
      </section>
      {relatedProducts.length > 0 && (
        <section className="related-products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CÙNG MỘT GÓC NHÀ</p>
              <h2>Có thể bạn cũng <em>thích.</em></h2>
            </div>
            <Link className="text-link" href={`/category/${product.category}`}>
              Xem tất cả <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="product-grid">
            {relatedProducts.map((relatedProduct) => (
              <ItemProduct key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
