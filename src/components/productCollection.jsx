"use client";

import { useMemo, useState } from "react";
import ItemProduct from "@/components/itemProduct";

export default function ProductCollection({ products, title }) {
  const [sortBy, setSortBy] = useState("featured");
  const sortedProducts = useMemo(() => {
    const items = [...products];

    if (sortBy === "price-asc") {
      return items.sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return items.sort((a, b) => b.price - a.price);
    }
    if (sortBy === "name") {
      return items.sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }

    return items;
  }, [products, sortBy]);

  return (
    <>
      <div className="collection-toolbar">
        <p>
          {title} <span>{products.length} sản phẩm</span>
        </p>
        <label className="sort-control">
          <span>Sắp xếp</span>
          <select
            aria-label="Sắp xếp sản phẩm"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="featured">Nổi bật</option>
            <option value="price-asc">Giá: thấp đến cao</option>
            <option value="price-desc">Giá: cao đến thấp</option>
            <option value="name">Tên sản phẩm</option>
          </select>
        </label>
      </div>
      {sortedProducts.length > 0 ? (
        <div className="product-grid">
          {sortedProducts.map((product) => (
            <ItemProduct key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-products">
          <span aria-hidden="true">⌕</span>
          <h2>Danh mục đang được cập nhật</h2>
          <p>Hiện chưa có sản phẩm trong danh mục này.</p>
        </div>
      )}
    </>
  );
}
