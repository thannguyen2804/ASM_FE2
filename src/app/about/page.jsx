import Link from "next/link";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Nav from "@/components/nav";

export const metadata = {
  title: "Câu chuyện Mộc — Đồ nhà có gu",
  description:
    "Tìm hiểu câu chuyện và cách Mộc Studio lựa chọn những món đồ tử tế cho ngôi nhà.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <Nav />
      <main id="main-content">
        <section className="about-hero">
          <p className="eyebrow">MỘC STUDIO — LIVING WITH CARE</p>
          <h1>
            Một ngôi nhà,
            <br />
            nhiều điều <em>thương.</em>
          </h1>
          <p>
            Mộc bắt đầu từ một câu hỏi giản dị: điều gì khiến một căn nhà thật
            sự trở thành nhà?
          </p>
        </section>
        <section className="about-content">
          <div
            className="about-image"
            role="img"
            aria-label="Không gian sống tối giản cùng những món đồ thủ công"
          />
          <div className="about-copy">
            <p className="eyebrow">CHÚNG MÌNH LÀ MỘC</p>
            <h2>Những món đồ nhỏ, chọn bằng sự tử tế.</h2>
            <p>
              Mộc tin rằng một ngôi nhà đẹp không cần thật nhiều đồ. Chỉ cần
              những món mình yêu, được làm ra cẩn thận và đủ bền để ở lại cùng
              những câu chuyện qua năm tháng.
            </p>
            <p>
              Vì vậy, mỗi sản phẩm ở Mộc đều được chọn từ chất liệu, cách làm
              đến cảm giác khi chạm vào. Chúng mình ưu tiên những thiết kế tinh
              giản, gần gũi với thiên nhiên và đồng hành cùng các xưởng thủ công
              nhỏ tại Việt Nam.
            </p>
            <Link className="button button-dark" href="/#products">
              Khám phá sản phẩm <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
        <section className="about-values">
          <div className="about-values-heading">
            <p className="eyebrow">MỘC CHỌN ĐIỀU GÌ?</p>
            <h2>Ít hơn, nhưng <em>có ý nghĩa hơn.</em></h2>
          </div>
          <div className="about-value-grid">
            <article>
              <span aria-hidden="true">01</span>
              <h3>Chất liệu thật</h3>
              <p>
                Gỗ, gốm, linen và những chất liệu gần gũi, được chọn để dùng
                lâu và càng chạm càng thấy thân quen.
              </p>
            </article>
            <article>
              <span aria-hidden="true">02</span>
              <h3>Bàn tay thủ công</h3>
              <p>
                Mộc trân trọng những người thợ và xưởng nhỏ tạo nên từng món đồ
                bằng sự kiên nhẫn, không vội vàng.
              </p>
            </article>
            <article>
              <span aria-hidden="true">03</span>
              <h3>Vẻ đẹp ở lại</h3>
              <p>
                Thiết kế vừa đủ, dễ kết hợp cùng những gì bạn đang có và không
                cần thay mới theo từng mùa.
              </p>
            </article>
          </div>
        </section>
        <section className="about-invitation">
          <p className="eyebrow">GÓC NHÀ TIẾP THEO LÀ CỦA BẠN</p>
          <h2>Cùng Mộc tìm một món thật hợp.</h2>
          <Link className="button button-dark" href="/category/all">
            Khám phá bộ sưu tập <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
