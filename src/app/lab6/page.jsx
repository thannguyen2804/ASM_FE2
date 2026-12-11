import AdminPage from "@/app/admin/page";

export const metadata = {
  title: "Lab 6 — Quản lý người dùng",
};

export default function Lab6Page() {
  return (
    <AdminPage
      initialTab="users"
      pageTitle="Lab 6 — Quản lý người dùng"
      visibleTabs={["users"]}
    />
  );
}
