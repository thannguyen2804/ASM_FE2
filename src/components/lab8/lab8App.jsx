"use client";

import { useEffect, useState } from "react";
import NextLink from "next/link";
import {
  BrowserRouter,
  Link as RouterLink,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { formatPrice } from "@/lib/products";
import Header from "@/components/header";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import styles from "./lab8.module.css";

const PRODUCTS_API =
  process.env.NODE_ENV === "development" ? "http://localhost:5000" : "/api";

async function requestData(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Đã có lỗi xảy ra.");
  }

  return result.data ?? result;
}

function getProducts() {
  return requestData(`${PRODUCTS_API}/products`);
}

function getProduct(id) {
  return requestData(`${PRODUCTS_API}/products/${id}`);
}

function ManageProducts() {
  const queryClient = useQueryClient();
  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
  const deleteMutation = useMutation({
    mutationFn: (id) =>
      requestData(`${PRODUCTS_API}/products/${id}`, { method: "DELETE" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });

  if (isLoading) return <p className={styles.notice}>Đang tải sản phẩm...</p>;
  if (error) {
    return <p className={styles.error} role="alert">{error.message}</p>;
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>BÀI THỰC HÀNH 8</p>
          <h1>Quản lý sản phẩm</h1>
        </div>
        <RouterLink className={styles.primaryButton} to="/add-product">
          + Thêm sản phẩm
        </RouterLink>
      </header>

      {deleteMutation.error && (
        <p className={styles.error} role="alert">
          {deleteMutation.error.message}
        </p>
      )}

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{formatPrice(product.price)}</td>
                <td>{product.quantity ?? 0}</td>
                <td className={styles.actions}>
                  <RouterLink
                    className={styles.editButton}
                    to={`/edit-product/${product.id}`}
                  >
                    Sửa
                  </RouterLink>
                  <button
                    className={styles.deleteButton}
                    disabled={deleteMutation.isPending}
                    onClick={() => deleteMutation.mutate(product.id)}
                    type="button"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td className={styles.empty} colSpan="4">
                  Chưa có sản phẩm nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <NextLink className={styles.backLink} href="/labs">
        ← Danh sách Lab 5–8
      </NextLink>
    </main>
  );
}

function ProductForm({ title, buttonText, initialProduct, onSave, error, isSaving }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: initialProduct?.name ?? "",
      price: initialProduct?.price ?? "",
      quantity: initialProduct?.quantity ?? 0,
    },
  });

  useEffect(() => {
    if (initialProduct) {
      reset({
        name: initialProduct.name,
        price: initialProduct.price,
        quantity: initialProduct.quantity ?? 0,
      });
    }
  }, [initialProduct, reset]);

  return (
    <main className={styles.page}>
      <section className={styles.formCard}>
        <p className={styles.eyebrow}>BÀI THỰC HÀNH 8</p>
        <h1>{title}</h1>
        {!initialProduct && (
          <p className={styles.formNote}>
            Sản phẩm mới được xếp vào danh mục “Gốm & trang trí”.
          </p>
        )}
        {error && <p className={styles.error} role="alert">{error.message}</p>}
        <form className={styles.form} onSubmit={handleSubmit(onSave)}>
          <label>
            Tên sản phẩm
            <input
              {...register("name", { required: "Vui lòng nhập tên sản phẩm." })}
              placeholder="Ví dụ: Bình gốm"
            />
            {errors.name && <span className={styles.fieldError}>{errors.name.message}</span>}
          </label>
          <label>
            Giá (VNĐ)
            <input
              {...register("price", {
                required: "Vui lòng nhập giá.",
                valueAsNumber: true,
                min: { value: 0, message: "Giá không được nhỏ hơn 0." },
              })}
              min="0"
              placeholder="500000"
              type="number"
            />
            {errors.price && <span className={styles.fieldError}>{errors.price.message}</span>}
          </label>
          <label>
            Số lượng
            <input
              {...register("quantity", {
                required: "Vui lòng nhập số lượng.",
                valueAsNumber: true,
                min: { value: 0, message: "Số lượng không được nhỏ hơn 0." },
                validate: (value) =>
                  Number.isInteger(value) || "Số lượng phải là số nguyên.",
              })}
              min="0"
              placeholder="0"
              type="number"
            />
            {errors.quantity && (
              <span className={styles.fieldError}>{errors.quantity.message}</span>
            )}
          </label>
          <button className={styles.primaryButton} disabled={isSaving} type="submit">
            {isSaving ? "Đang lưu..." : buttonText}
          </button>
        </form>
        <RouterLink className={styles.backLink} to="/">
          ← Quay lại danh sách
        </RouterLink>
      </section>
    </main>
  );
}

function AddProduct() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (product) =>
      requestData(`${PRODUCTS_API}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, category: "ceramics" }),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/");
    },
  });

  return (
    <ProductForm
      buttonText="Thêm sản phẩm"
      error={mutation.error}
      isSaving={mutation.isPending}
      onSave={(product) => mutation.mutate(product)}
      title="Thêm sản phẩm mới"
    />
  );
}

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const productQuery = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
  });
  const mutation = useMutation({
    mutationFn: (product) =>
      requestData(`${PRODUCTS_API}/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["products"] }),
        queryClient.invalidateQueries({ queryKey: ["product", id] }),
      ]);
      navigate("/");
    },
  });

  if (productQuery.isLoading) {
    return <p className={styles.notice}>Đang tải sản phẩm...</p>;
  }
  if (productQuery.error) {
    return <p className={styles.error} role="alert">{productQuery.error.message}</p>;
  }

  return (
    <ProductForm
      buttonText="Cập nhật sản phẩm"
      error={mutation.error}
      initialProduct={productQuery.data}
      isSaving={mutation.isPending}
      onSave={(product) => mutation.mutate(product)}
      title="Cập nhật sản phẩm"
    />
  );
}

export default function Lab8App() {
  const [ready, setReady] = useState(false);
  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => setReady(true), []);

  if (!ready) return <p className={styles.notice}>Đang mở bài thực hành...</p>;

  return (
    <BrowserRouter basename="/lab8">
      <QueryClientProvider client={queryClient}>
        <Header />
        <Nav />
        <Routes>
          <Route element={<ManageProducts />} path="/" />
          <Route element={<AddProduct />} path="/add-product" />
          <Route element={<EditProduct />} path="/edit-product/:id" />
        </Routes>
        <Footer />
      </QueryClientProvider>
    </BrowserRouter>
  );
}
