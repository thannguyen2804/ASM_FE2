import AdminPage from "@/app/admin/page";

export const metadata = {
  title: "Lab 5 — Danh mục và sản phẩm",
};

export default function Lab5Page() {
  return (
    <AdminPage
      initialTab="categories"
      pageTitle="Lab 5 — Danh mục và sản phẩm"
      visibleTabs={["categories", "products"]}
    />
  );
}
