"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/products";
import { useAuth } from "@/context/authContext";

export default function Nav({
  activeCategory = "all",
  onCategoryChange = undefined,
}) {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <nav className="category-nav" aria-label="Danh mục sản phẩm">
      {categories.map((category) =>
        onCategoryChange ? (
          <button
            className={activeCategory === category.id ? "active" : ""}
            type="button"
            key={category.id}
            aria-pressed={activeCategory === category.id}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.name}
          </button>
        ) : (
          <Link
            className={
              pathname === `/category/${category.id}` ? "active" : undefined
            }
            href={`/category/${category.id}`}
            key={category.id}
          >
            {category.name}
          </Link>
        ),
      )}
      <Link className="nav-about" href="/about">
        Câu chuyện Mộc
      </Link>
      {user?.role === "admin" && (
        <Link className={pathname === "/admin" ? "active nav-about" : "nav-about"} href="/admin">
          Quản trị
        </Link>
      )}
      <Link className="nav-about" href="/labs">
        Labs 5–8
      </Link>
    </nav>
  );
}