"use client";

import { useState } from "react";
import Link from "next/link";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function ItemProduct({ product, onAdd }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const detailsHref = `/details/${product.id}`;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link
          className={`product-image tone-${product.tone}`}
          href={detailsHref}
          aria-label={`Xem ${product.name}`}
          style={{ backgroundImage: `url("${product.image}")` }}
        />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          type="button"
          aria-label={
            isFavorite
              ? `Bỏ ${product.name} khỏi danh sách yêu thích`
              : `Thêm ${product.name} vào danh sách yêu thích`
          }
          aria-pressed={isFavorite}
          onClick={() => setIsFavorite((favorite) => !favorite)}
        >
          <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
        </button>
        {onAdd && (
          <button
            className="product-quick-add"
            type="button"
            onClick={() => onAdd(product)}
          >
            Thêm vào giỏ hàng <span aria-hidden="true">+</span>
          </button>
        )}
      </div>
      <div className="product-details">
        <div>
          <p className="product-category">{product.categoryName}</p>
          <h3 className="product-name">
            <Link href={detailsHref}>{product.name}</Link>
          </h3>
          <p className="product-price">
            {formatPrice(product.price)}
            {product.originalPrice && (
              <del>{formatPrice(product.originalPrice)}</del>
            )}
          </p>
          {onAdd && (
            <button
              className="mobile-add"
              type="button"
              onClick={() => onAdd(product)}
            >
              Thêm vào giỏ <span aria-hidden="true">+</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}