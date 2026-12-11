import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand" href="/" aria-label="Mộc Studio - Trang chủ">
            <span className="brand-name">mộc</span>
            <span className="brand-note">LIVING WITH CARE</span>
          </Link>
          <p className="footer-description">
            Đồ nhà có gu, được chọn lựa bằng sự tử tế và một chút yêu thương.
          </p>
        </div>
        <div className="footer-column">
          <h3>KHÁM PHÁ</h3>
          <Link href="/category/all">Sản phẩm</Link>
          <Link href="/category/furniture">Nội thất</Link>
          <Link href="/category/ceramics">Gốm & trang trí</Link>
          <Link href="/about">Câu chuyện Mộc</Link>
        </div>
        <div className="footer-column">
          <h3>HỖ TRỢ</h3>
          <a href="mailto:hello@mocstudio.vn">Liên hệ với Mộc</a>
          <p>Đổi trả trong 7 ngày</p>
          <p>Giao hàng toàn quốc</p>
          <p>Thứ 2 – Thứ 7, 9:00 – 18:00</p>
        </div>
        <div className="footer-column">
          <h3>GỬI MỘC MỘT LỜI CHÀO</h3>
          <p>Hỏi han, góp ý hay chỉ là một lời chào — Mộc luôn đọc thư.</p>
          <a href="mailto:hello@mocstudio.vn">hello@mocstudio.vn ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Mộc Studio. Được làm bằng sự tử tế.</span>
        <span>Chậm một chút, thương nhiều hơn.</span>
      </div>
    </footer>
  );
}