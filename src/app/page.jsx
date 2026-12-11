"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Footer from "@/components/footer";
import Header from "@/components/header";
import ItemProduct from "@/components/itemProduct";
import Nav from "@/components/nav";
import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  changeQuantity,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from "@/store/cartSlice";
import {
  categories,
  formatPrice,
} from "@/lib/products";

export default function Home() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const cartTotal = useSelector(selectCartTotal);
  const heroSlides = [
    {
      image:
        "/images/hero-1.jpg",
      alt: "Phòng khách ấm cúng với nội thất gỗ và ánh nắng",
      caption: "GÓC NHỎ, NIỀM VUI TO",
    },
    {
      image:
        "/images/hero-2.jpg",
      alt: "Không gian phòng khách sáng với đồ trang trí tinh giản",
      caption: "CHẠM VÀO CHẤT MỘC",
    },
    {
      image:
        "/images/hero-3.jpg",
      alt: "Góc nhà thư thái với vật liệu và màu sắc tự nhiên",
      caption: "BÌNH YÊN TỪ NHỮNG ĐIỀU NHỎ",
    },
  ];
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [reloadProducts, setReloadProducts] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let timer;

    function updateTimer() {
      window.clearInterval(timer);
      if (heroPaused || motionPreference.matches) return;

      timer = window.setInterval(() => {
        setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
      }, 6000);
    }

    updateTimer();
    motionPreference.addEventListener("change", updateTimer);

    return () => {
      window.clearInterval(timer);
      motionPreference.removeEventListener("change", updateTimer);
    };
  }, [heroPaused, heroSlides.length]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const query = params.get("q");

    if (category && categories.some((item) => item.id === category)) {
      setActiveCategory(category);
    }
    if (query) {
      setSearch(query);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setProductsLoading(true);
      setProductsError("");

      try {
        const response = await fetch("/api/products", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Không thể tải sản phẩm (mã lỗi ${response.status}).`);
        }

        const result = await response.json();
        setProducts(result.data);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setProductsError(
          error instanceof Error
            ? error.message
            : "Đã xảy ra lỗi khi tải sản phẩm.",
        );
      } finally {
        if (!controller.signal.aborted) setProductsLoading(false);
      }
    }

    void loadProducts();
    return () => controller.abort();
  }, [reloadProducts]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("vi");

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        `${product.name} ${product.categoryName}`
          .toLocaleLowerCase("vi")
          .includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, products, search]);

  function addToCart(product) {
    dispatch(addItem(product));
    setAnnouncement(`${product.name} đã được thêm vào giỏ hàng.`);
  }

  function updateQuantity(productId, amount) {
    dispatch(changeQuantity({ productId, amount }));
  }

  return (
    <>
      <Header
        cartCount={cartCount}
        initialQuery={search}
        onCartClick={() => setCartOpen(true)}
        onSearch={setSearch}
      />
      <Nav
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">SỐNG CHẬM, SỐNG CÓ GU</p>
            <h1 id="hero-title">
              Nhà là nơi
              <br />
              mình <em>thuộc về.</em>
            </h1>
            <p className="hero-description">
              Những món đồ nhỏ, chọn lựa thật kỹ — để mỗi góc nhà đều kể câu
              chuyện của riêng bạn.
            </p>
            <a className="button button-dark" href="#products">
              Khám phá bộ sưu tập <span aria-hidden="true">↗</span>
            </a>
            <div className="hero-note">
              <span className="hero-note-mark" aria-hidden="true">
                ✳
              </span>
              <span>
                <strong>Chất liệu tự nhiên</strong>
                <small>Đẹp bền theo năm tháng</small>
              </span>
            </div>
          </div>
          <div
            className="hero-visual"
            role="region"
            aria-roledescription="carousel"
            aria-label="Ảnh không gian Mộc Studio"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
            onFocus={() => setHeroPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setHeroPaused(false);
              }
            }}
          >
            <div
              key={activeHeroSlide}
              className="hero-slide-image"
              role="img"
              aria-label={heroSlides[activeHeroSlide].alt}
              style={{
                backgroundImage: `url("${heroSlides[activeHeroSlide].image}")`,
              }}
            />
            <span className="hero-caption">
              {heroSlides[activeHeroSlide].caption}
            </span>
            <span className="hero-sticker">
              Made with
              <br />
              care <span aria-hidden="true">♡</span>
            </span>
            <div className="hero-controls">
              <button
                className="hero-arrow"
                type="button"
                aria-label="Ảnh trước"
                onClick={() =>
                  setActiveHeroSlide(
                    (current) =>
                      (current - 1 + heroSlides.length) % heroSlides.length,
                  )
                }
              >
                ←
              </button>
              <div className="hero-dots" aria-label="Chọn ảnh">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.image}
                    className={`hero-dot${index === activeHeroSlide ? " is-active" : ""}`}
                    type="button"
                    aria-label={`Ảnh ${index + 1}: ${slide.caption.toLocaleLowerCase("vi")}`}
                    aria-pressed={index === activeHeroSlide}
                    onClick={() => setActiveHeroSlide(index)}
                  />
                ))}
              </div>
              <button
                className="hero-arrow"
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={() =>
                  setActiveHeroSlide(
                    (current) => (current + 1) % heroSlides.length,
                  )
                }
              >
                →
              </button>
            </div>
            <span className="hero-index" aria-hidden="true">
              {String(activeHeroSlide + 1).padStart(2, "0")} <span />{" "}
              {String(heroSlides.length).padStart(2, "0")}
            </span>
          </div>
        </section>

        <section className="benefits" aria-label="Dịch vụ của Mộc Studio">
          <div>
            <span aria-hidden="true">✳</span>
            <p>
              <strong>Chọn lọc có tâm</strong>
              <small>Từ những xưởng thủ công nhỏ</small>
            </p>
          </div>
          <div>
            <span aria-hidden="true">↗</span>
            <p>
              <strong>Giao hàng toàn quốc</strong>
              <small>Gói ghém cẩn thận từng món</small>
            </p>
          </div>
          <div>
            <span aria-hidden="true">♡</span>
            <p>
              <strong>Đổi trả trong 7 ngày</strong>
              <small>An tâm chọn món mình yêu</small>
            </p>
          </div>
        </section>

        <section className="collection-section" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MÓN ĐỒ ĐƯỢC YÊU THÍCH</p>
              <h2>
                Một chút ấm áp <em>cho nhà.</em>
              </h2>
            </div>
            <p className="section-aside">
              Thiết kế tinh giản, chất liệu thân thiện và đủ khác biệt để thành
              món đồ bạn muốn giữ thật lâu.
            </p>
          </div>

          <div className="product-toolbar">
            <p aria-live="polite">
              {search ? (
                <>
                  Kết quả cho <strong>“{search}”</strong>
                </>
              ) : (
                "Những lựa chọn dành cho bạn"
              )}
              <span className="product-count">{visibleProducts.length}</span>
            </p>
            {search && (
              <button
                className="clear-search"
                type="button"
                onClick={() => setSearch("")}
              >
                Xóa tìm kiếm <span aria-hidden="true">×</span>
              </button>
            )}
          </div>

          {productsLoading ? (
            <p className="product-load-message">Đang tải sản phẩm...</p>
          ) : productsError ? (
            <div className="empty-products" role="alert">
              <h3>Chưa thể tải danh sách sản phẩm</h3>
              <p>{productsError}</p>
              <button
                className="button button-dark"
                type="button"
                onClick={() => setReloadProducts((version) => version + 1)}
              >
                Thử lại
              </button>
            </div>
          ) : visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ItemProduct
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}
            </div>
          ) : (
            <div className="empty-products">
              <span aria-hidden="true">⌕</span>
              <h3>Chưa tìm thấy món đồ phù hợp</h3>
              <p>Thử một từ khóa khác hoặc xem tất cả sản phẩm nhé.</p>
              <button
                className="button button-dark"
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          )}
        </section>

        <section className="story-banner">
          <div
            className="story-image"
            role="img"
            aria-label="Đồ thủ công và vật liệu tự nhiên"
          />
          <div className="story-copy">
            <p className="eyebrow">CÂU CHUYỆN CỦA MỘC</p>
            <h2>
              Đẹp không cần
              <br />
              phải <em>ồn ào.</em>
            </h2>
            <p>
              Chúng mình tin một món đồ tốt không chỉ đẹp — nó còn mang theo
              sự tử tế trong cách được làm ra.
            </p>
            <Link className="text-link" href="/about">
              Tìm hiểu về Mộc <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {cartOpen && (
        <div
          className="cart-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <section
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <div className="cart-heading">
              <div>
                <p className="eyebrow">ĐÃ CHỌN CHO NHÀ</p>
                <h2 id="cart-title">
                  Giỏ hàng <span>({cartCount})</span>
                </h2>
              </div>
              <button
                className="icon-button close-cart"
                type="button"
                aria-label="Đóng giỏ hàng"
                onClick={() => setCartOpen(false)}
              >
                ×
              </button>
            </div>
            {cart.length > 0 ? (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <div
                        className={`cart-item-image tone-${item.tone}`}
                        style={{ backgroundImage: `url("${item.image}")` }}
                        role="img"
                        aria-label={item.name}
                      />
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>{formatPrice(item.price)}</p>
                        <div className="quantity-control">
                          <button
                            type="button"
                            aria-label={`Giảm số lượng ${item.name}`}
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Tăng số lượng ${item.name}`}
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Tạm tính</span>
                  <strong>{formatPrice(cartTotal)}</strong>
                </div>
                <p className="cart-message">
                  Phí vận chuyển sẽ được tính khi xác nhận đơn hàng.
                </p>
                <button
                  className="button button-dark checkout-button"
                  type="button"
                  onClick={() => setCartOpen(false)}
                >
                  Tiếp tục mua sắm <span aria-hidden="true">↗</span>
                </button>
              </>
            ) : (
              <div className="cart-empty">
                <span aria-hidden="true">♡</span>
                <h3>Giỏ hàng đang trống</h3>
                <p>Mình cùng tìm một món thật hợp với nhà nhé.</p>
                <button
                  className="button button-dark"
                  type="button"
                  onClick={() => setCartOpen(false)}
                >
                  Khám phá sản phẩm
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
