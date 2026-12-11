import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";
import ProductCollection from "@/components/productCollection";
import { categories, products } from "@/lib/products";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.id }));
}

export const metadata = {
  title: "Danh mục sản phẩm — Mộc Studio",
  description: "Khám phá các món đồ nội thất và trang trí được chọn lựa tại Mộc.",
};

export default function CategoryPage({ params }) {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content">
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <CategoryContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function CategoryContent({ params }) {
  const { slug } = await params;
  const category = categories.find((item) => item.id === slug);

  if (!category) notFound();

  const categoryProducts =
    slug === "all" ? products : products.filter((item) => item.category === slug);

  return (
    <>
      <nav className="category-pills" aria-label="Chọn danh mục">
        {categories.map((item) => (
          <Link
            className={item.id === slug ? "selected" : ""}
            href={`/category/${item.id}`}
            key={item.id}
          >
            {item.id === "all" ? "Tất cả" : item.name}
          </Link>
        ))}
      </nav>
      <section className="collection-page-products">
        <ProductCollection products={categoryProducts} title={category.name} />
      </section>
    </>
  );
}
