import { categories, products } from "@/lib/products";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(request, { params }) {
  if (!requireAdmin(request)) {
    return Response.json({ error: "Chỉ quản trị viên mới được thực hiện thao tác này." }, { status: 403 });
  }
  const { id } = await params;
  const category = categories.find((item) => item.id === id);

  if (!category) {
    return Response.json({ error: "Không tìm thấy danh mục." }, { status: 404 });
  }
  if (id === "all") {
    return Response.json(
      { error: "Không thể sửa danh mục mặc định." },
      { status: 400 },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Dữ liệu JSON không hợp lệ." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Dữ liệu phải là một object JSON." }, { status: 400 });
  }

  const hasName = Object.hasOwn(body, "name");
  const hasVisibility = Object.hasOwn(body, "isHidden");
  const name = typeof body.name === "string" ? body.name.trim() : "";

  if (
    (!hasName && !hasVisibility) ||
    (hasName && !name) ||
    (hasVisibility && typeof body.isHidden !== "boolean")
  ) {
    return Response.json(
      { error: "Cần có tên hợp lệ hoặc isHidden dạng boolean." },
      { status: 400 },
    );
  }

  if (hasName) category.name = name;
  if (hasVisibility) category.isHidden = body.isHidden;

  for (const product of products) {
    if (product.category === id) product.categoryName = category.name;
  }

  return Response.json({ data: category });
}

export async function DELETE(request, { params }) {
  if (!requireAdmin(request)) {
    return Response.json({ error: "Chỉ quản trị viên mới được thực hiện thao tác này." }, { status: 403 });
  }
  const { id } = await params;
  const index = categories.findIndex((item) => item.id === id);

  if (index === -1) {
    return Response.json({ error: "Không tìm thấy danh mục." }, { status: 404 });
  }
  if (id === "all") {
    return Response.json(
      { error: "Không thể xóa danh mục mặc định." },
      { status: 400 },
    );
  }
  if (products.some((product) => product.category === id)) {
    return Response.json(
      { error: "Không thể xóa danh mục đang có sản phẩm." },
      { status: 409 },
    );
  }

  const [category] = categories.splice(index, 1);
  return Response.json({ data: category });
}
