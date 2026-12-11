import "./globals.css";
import "./storefront.css";
import "./pages.css";
import { AuthProvider } from "@/context/authContext";
import ReduxProvider from "@/components/reduxClientProvider";

export const metadata = {
  title: "Mộc Studio — Đồ nhà có gu",
  description:
    "Khám phá nội thất và đồ trang trí tinh giản, được chọn lựa cho một ngôi nhà thật sự là của bạn.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Đi đến nội dung chính</a>
        <ReduxProvider>
          <AuthProvider>{children}</AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
