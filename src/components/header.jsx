"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/authContext";

/**
 * @param {{
 *   cartCount?: number,
 *   initialQuery?: string,
 *   onCartClick?: () => void,
 *   onSearch?: (query: string) => void
 * }} props
 */
export default function Header({
  cartCount = 0,
  initialQuery = "",
  onSearch = undefined,
  onCartClick = undefined,
}) {
  const [query, setQuery] = useState(initialQuery);
  const { user, logout } = useAuth();
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const message = sessionStorage.getItem("moc_login_success");
    if (!message) return;

    setSuccessMessage(message);
    sessionStorage.removeItem("moc_login_success");
    const timer = window.setTimeout(() => setSuccessMessage(""), 4000);
    return () => window.clearTimeout(timer);
  }, []);

  function submitSearch(event) {
    if (!onSearch) return;

    event.preventDefault();
    onSearch(query.trim());
  }

  return (
    <>
    {successMessage && (
      <div className="account-toast" role="status">
        <span aria-hidden="true">✓</span>
        {successMessage}
      </div>
    )}
    <header className="site-header">
      <div className="announcement-bar">
        GỬI TẶNG MỘT CHÚT ẤM ÁP — MIỄN PHÍ VẬN CHUYỂN CHO ĐƠN TỪ 1 TRIỆU
      </div>
      <div className="header-main">
        <Link className="brand" href="/" aria-label="Mộc Studio - Trang chủ">
          <span className="brand-name">mộc</span>
          <span className="brand-note">LIVING WITH CARE</span>
        </Link>

        <form className="search-form header-search" action="/" method="get" onSubmit={submitSearch}>
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="10.8" cy="10.8" r="6.8" fill="none" stroke="currentColor" />
            <path d="m16 16 4.2 4.2" fill="none" stroke="currentColor" />
          </svg>
          <input
            aria-label="Tìm sản phẩm"
            name="q"
            placeholder="Tìm một món đồ cho nhà..."
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button
            className="search-submit"
            type="submit"
            aria-label="Tìm kiếm"
          >
            <span aria-hidden="true">↗</span>
          </button>
        </form>

        <div className="header-actions">
          {user ? (
            <div className="account-menu">
              <div className="account-avatar" aria-hidden="true">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="account-copy">
                <span className="header-user">{user.name}</span>
                <button type="button" onClick={logout}>Đăng xuất</button>
              </div>
              {user.role === "admin" && (
                <Link className="account-admin" href="/admin">Quản trị</Link>
              )}
            </div>
          ) : (
            <Link className="icon-button" href="/login" aria-label="Đăng nhập">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.3" />
                <path d="M5.5 20c.4-3.5 2.8-5.5 6.5-5.5s6.1 2 6.5 5.5" />
              </svg>
            </Link>
          )}
          {onCartClick ? (
            <button
              className="icon-button cart-action"
              type="button"
              onClick={onCartClick}
              aria-label={`Mở giỏ hàng, ${cartCount} sản phẩm`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 8h14l1.2 12H3.8L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span>Giỏ hàng</span>
              <span className="cart-count" aria-hidden="true">{cartCount}</span>
            </button>
          ) : (
            <Link
              className="icon-button cart-action"
              href="/#products"
              aria-label="Khám phá sản phẩm"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 8h14l1.2 12H3.8L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span>Sản phẩm</span>
            </Link>
          )}
        </div>
      </div>
    </header>
    </>
  );
}