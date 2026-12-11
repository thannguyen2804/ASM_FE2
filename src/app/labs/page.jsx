import Link from "next/link";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";

export const metadata = {
  title: "Labs 5–8 — Mộc Studio",
};

const labs = [
  {
    href: "/lab5",
    title: "Lab 5",
    description: "Quản lý danh mục và sản phẩm qua API.",
  },
  {
    href: "/lab6",
    title: "Lab 6",
    description: "Thêm, sửa, ẩn/hiện và xóa người dùng.",
  },
  {
    href: "/lab7",
    title: "Lab 7",
    description: "Đăng ký, đăng nhập và đăng xuất bằng React Context.",
  },
  {
    href: "/lab8",
    title: "Lab 8",
    description: "Quản lý sản phẩm với React Query và React Hook Form.",
  },
];

export default function LabsPage() {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content" className="labs-page">
        <div className="labs-hero">
          <div>
            <p className="eyebrow">BÀI THỰC HÀNH REACT</p>
            <h1>Học viện <em>Lab 5–8</em></h1>
          </div>
          <p className="labs-intro">
            Chọn một bài thực hành để mở trực tiếp. Mỗi Lab có dữ liệu, giao diện
            và thao tác riêng để luyện tập hoặc chấm điểm dễ dàng.
          </p>
        </div>
        <div className="labs-grid">
          {labs.map((lab, index) => (
            <Link className="lab-card" href={lab.href} key={lab.href}>
              <div className="lab-card-top">
                <span className="lab-number">0{index + 5}</span>
                <span className="lab-status">Mở lab</span>
              </div>
              <h2>{lab.title}</h2>
              <p>{lab.description}</p>
              <strong>Vào trang bài thực hành <span aria-hidden="true">→</span></strong>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
