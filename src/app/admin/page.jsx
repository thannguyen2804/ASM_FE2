"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import { useAuth } from "@/context/authContext";

export default function AdminPage({
  initialTab = "categories",
  visibleTabs = ["categories", "products", "users"],
  pageTitle = "Trang quản trị Lab 5 & Lab 6",
}) {
  const [tab, setTab] = useState(initialTab);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && user?.role !== "admin") {
      router.replace("/");
    }
  }, [ready, router, user]);

  async function loadData() {
    const token = window.localStorage.getItem("moc_jwt");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const [categoryResponse, productResponse, userResponse] =
      await Promise.all([
        fetch("/api/categories?includeHidden=true", { headers, cache: "no-store" }),
        fetch("/api/products?includeHidden=true", { headers, cache: "no-store" }),
        fetch("/api/users?includeHidden=true", { headers, cache: "no-store" }),
      ]);

    const [categoryResult, productResult, userResult] = await Promise.all([
      categoryResponse.json(),
      productResponse.json(),
      userResponse.json(),
    ]);

    setCategories(categoryResult.data || []);
    setProducts(productResult.data || []);
    setUsers(userResult.data || []);
  }

  useEffect(() => {
    if (!ready || user?.role !== "admin") return;
    loadData();
  }, [ready, user]);

  if (!ready) {
    return (
      <>
        <Header />
        <main id="main-content" className="admin-page"><p>Đang kiểm tra quyền truy cập...</p></main>
        <Footer />
      </>
    );
  }

  if (user?.role !== "admin") return null;

  async function sendRequest(url, options) {
    setMessage("");

    try {
      const token = window.localStorage.getItem("moc_jwt");
      const response = await fetch(url, {
        ...options,
        headers: {
          ...options?.headers,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.error || "Thao tác không thành công.");
        return false;
      }

      await loadData();
      setMessage("Thao tác thành công.");
      return true;
    } catch {
      setMessage("Không thể kết nối API.");
      return false;
    }
  }

  return (
    <>
      <Header />
      <Nav />
      <main id="main-content" className="admin-page">
        <div className="lab-admin-heading">
          <Link className="breadcrumb" href="/labs">
            ← Danh sách Lab 5–8
          </Link>
          <p className="eyebrow">
            {pageTitle.includes("Lab 5") ? "BÀI THỰC HÀNH 5" : "BÀI THỰC HÀNH 6"}
          </p>
          <h1>{pageTitle}</h1>
        </div>

        <div className="admin-tabs" role="tablist">
          {visibleTabs.includes("categories") && (
            <button
              type="button"
              className={tab === "categories" ? "active" : ""}
              onClick={() => setTab("categories")}
            >
              Danh mục
            </button>
          )}
          {visibleTabs.includes("products") && (
            <button
              type="button"
              className={tab === "products" ? "active" : ""}
              onClick={() => setTab("products")}
            >
              Sản phẩm
            </button>
          )}
          {visibleTabs.includes("users") && (
            <button
              type="button"
              className={tab === "users" ? "active" : ""}
              onClick={() => setTab("users")}
            >
              Người dùng
            </button>
          )}
        </div>

        {message && <p className="admin-message" role="status">{message}</p>}

        {tab === "categories" && (
          <CategoriesManager
            categories={categories}
            sendRequest={sendRequest}
          />
        )}
        {tab === "products" && (
          <ProductsManager
            categories={categories}
            products={products}
            sendRequest={sendRequest}
          />
        )}
        {tab === "users" && (
          <UsersManager users={users} sendRequest={sendRequest} />
        )}
      </main>
      <Footer />
    </>
  );
}

function CategoriesManager({ categories, sendRequest }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState("");

  async function submit(event) {
    event.preventDefault();

    let succeeded;
    if (editingId) {
      succeeded = await sendRequest(`/api/categories/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
    } else {
      succeeded = await sendRequest("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name }),
      });
    }

    if (succeeded) {
      setId("");
      setName("");
      setEditingId("");
    }
  }

  function editCategory(category) {
    setEditingId(category.id);
    setId(category.id);
    setName(category.name);
  }

  return (
    <section className="admin-section">
      <h2>{editingId ? "Sửa danh mục" : "Thêm danh mục"}</h2>
      {!editingId && (
        <p className="admin-help">
          Mã danh mục phải là mã mới, chưa có trong bảng bên dưới.
        </p>
      )}
      <form className="admin-form" onSubmit={submit}>
        <input
          value={id}
          onChange={(event) => setId(event.target.value)}
          placeholder="Mã mới, ví dụ: decor"
          disabled={Boolean(editingId)}
          required
        />
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Tên danh mục"
          required
        />
        <button type="submit">{editingId ? "Lưu" : "Thêm"}</button>
        {editingId && (
          <button
            type="button"
            className="admin-secondary"
            onClick={() => {
              setEditingId("");
              setId("");
              setName("");
            }}
          >
            Hủy
          </button>
        )}
      </form>

      <DataTable
        columns={["Mã", "Tên", "Trạng thái", "Thao tác"]}
        rows={categories.map((category) => [
          category.id,
          category.name,
          category.isHidden ? "Đang ẩn" : "Đang hiện",
          <AdminActions
            key={category.id}
            onEdit={() => editCategory(category)}
            onDelete={() =>
              sendRequest(`/api/categories/${category.id}`, { method: "DELETE" })
            }
            onToggle={() =>
              sendRequest(`/api/categories/${category.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isHidden: !category.isHidden }),
              })
            }
            isHidden={category.isHidden}
          />,
        ])}
      />
    </section>
  );
}

function ProductsManager({ categories, products, sendRequest }) {
  const [editingId, setEditingId] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  async function submit(event) {
    event.preventDefault();

    const body = {
      name,
      category,
      price: Number(price),
    };

    let succeeded;
    if (editingId) {
      succeeded = await sendRequest(`/api/products/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      succeeded = await sendRequest("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }

    if (succeeded) {
      setEditingId("");
      setName("");
      setCategory("");
      setPrice("");
    }
  }

  function editProduct(product) {
    setEditingId(String(product.id));
    setName(product.name);
    setCategory(product.category);
    setPrice(String(product.price));
  }

  return (
    <section className="admin-section">
      <h2>{editingId ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h2>
      <form className="admin-form" onSubmit={submit}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Tên sản phẩm"
          required
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
        >
          <option value="">Chọn danh mục</option>
          {categories
            .filter((item) => item.id !== "all" && !item.isHidden)
            .map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
        </select>
        <input
          type="number"
          min="0"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          placeholder="Giá"
          required
        />
        <button type="submit">{editingId ? "Lưu" : "Thêm"}</button>
        {editingId && (
          <button
            type="button"
            className="admin-secondary"
            onClick={() => {
              setEditingId("");
              setName("");
              setCategory("");
              setPrice("");
            }}
          >
            Hủy
          </button>
        )}
      </form>

      <DataTable
        columns={["Tên", "Danh mục", "Giá", "Trạng thái", "Thao tác"]}
        rows={products.map((product) => [
          product.name,
          product.categoryName,
          new Intl.NumberFormat("vi-VN").format(product.price) + " đ",
          product.isHidden ? "Đang ẩn" : "Đang hiện",
          <AdminActions
            key={product.id}
            onEdit={() => editProduct(product)}
            onDelete={() =>
              sendRequest(`/api/products/${product.id}`, { method: "DELETE" })
            }
            onToggle={() =>
              sendRequest(`/api/products/${product.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isHidden: !product.isHidden }),
              })
            }
            isHidden={product.isHidden}
          />,
        ])}
      />
    </section>
  );
}

function UsersManager({ users, sendRequest }) {
  const [editingId, setEditingId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function submit(event) {
    event.preventDefault();

    let succeeded;
    if (editingId) {
      succeeded = await sendRequest(`/api/users/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
    } else {
      succeeded = await sendRequest("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
    }

    if (succeeded) {
      setEditingId("");
      setName("");
      setEmail("");
    }
  }

  function editUser(user) {
    setEditingId(String(user.id));
    setName(user.name);
    setEmail(user.email);
  }

  return (
    <section className="admin-section">
      <h2>{editingId ? "Sửa người dùng" : "Thêm người dùng"}</h2>
      <form className="admin-form" onSubmit={submit}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Tên người dùng"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          required
        />
        <button type="submit">{editingId ? "Lưu" : "Thêm"}</button>
        {editingId && (
          <button
            type="button"
            className="admin-secondary"
            onClick={() => {
              setEditingId("");
              setName("");
              setEmail("");
            }}
          >
            Hủy
          </button>
        )}
      </form>

      <DataTable
        columns={["Tên", "Email", "Trạng thái", "Thao tác"]}
        rows={users.map((user) => [
          user.name,
          user.email,
          user.isHidden ? "Đang ẩn" : "Đang hiện",
          <AdminActions
            key={user.id}
            onEdit={() => editUser(user)}
            onDelete={() =>
              sendRequest(`/api/users/${user.id}`, { method: "DELETE" })
            }
            onToggle={() =>
              sendRequest(`/api/users/${user.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isHidden: !user.isHidden }),
              })
            }
            isHidden={user.isHidden}
          />,
        ])}
      />
    </section>
  );
}

function AdminActions({ onEdit, onDelete, onToggle, isHidden }) {
  return (
    <div className="admin-actions">
      <button type="button" onClick={onEdit}>Sửa</button>
      <button type="button" onClick={onToggle}>
        {isHidden ? "Hiện" : "Ẩn"}
      </button>
      <button
        type="button"
        className="admin-delete"
        onClick={() => {
          if (window.confirm("Bạn có chắc muốn xóa?")) onDelete();
        }}
      >
        Xóa
      </button>
    </div>
  );
}

function DataTable({ columns, rows }) {
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>Chưa có dữ liệu.</td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
