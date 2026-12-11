import { categories, products } from "@/lib/products";
import { requireAdmin } from "@/lib/auth";

export async function GET(_request, { params }) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  const product = products.find((item) => item.id === id);

  if (!Number.isSafeInteger(id) || !product) {
    return Response.json({ error: "Không tìm thấy sản phẩm." }, { status: 404 });
  }

  return Response.json({ data: product });
}

export async function PATCH(request, { params }) {
  if (!requireAdmin(request)) {
    return Response.json({ error: "Chỉ quản trị viên mới được thực hiện thao tác này." }, { status: 403 });
  }
  const { id: rawId } = await params;
  const id = Number(rawId);
  const product = products.find((item) => item.id === id);

  if (!Number.isSafeInteger(id) || !product) {
    return Response.json({ error: "Không tìm thấy sản phẩm." }, { status: 404 });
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
  const hasCategory = Object.hasOwn(body, "category");
  const hasPrice = Object.hasOwn(body, "price");
  const hasQuantity = Object.hasOwn(body, "quantity");
  const hasVisibility = Object.hasOwn(body, "isHidden");
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const categoryId =
    typeof body.category === "string" ? body.category.trim() : "";
  const category = categories.find(
    (item) =>
      item.id === categoryId && item.id !== "all" && item.isHidden !== true,
  );
  const price = Number(body.price);
  const quantity = Number(body.quantity);

  if (
    (hasName && !name) ||
    (hasCategory && !category) ||
    (hasPrice && (!Number.isFinite(price) || price < 0)) ||
    (hasQuantity &&
      (!Number.isSafeInteger(quantity) || quantity < 0)) ||
    (hasVisibility && typeof body.isHidden !== "boolean")
  ) {
    return Response.json(
      { error: "Tên, danh mục, giá hoặc isHidden không hợp lệ." },
      { status: 400 },
    );
  }

  const editableFields = [
    "originalPrice",
    "badge",
    "image",
    "tone",
    "description",
    "materials",
    "dimensions",
  ];
  const hasEditableField = editableFields.some((field) =>
    Object.hasOwn(body, field),
  );

  if (
    !hasName &&
    !hasCategory &&
    !hasPrice &&
    !hasQuantity &&
    !hasVisibility &&
    !hasEditableField
  ) {
    return Response.json(
      { error: "Cần cung cấp ít nhất một trường để cập nhật." },
      { status: 400 },
    );
  }

  if (hasName) product.name = name;
  if (hasCategory) {
    product.category = category.id;
    product.categoryName = category.name;
  }
  if (hasPrice) product.price = price;
  if (hasQuantity) product.quantity = quantity;
  if (hasVisibility) product.isHidden = body.isHidden;

  for (const field of editableFields) {
    if (Object.hasOwn(body, field)) product[field] = body[field];
  }

  return Response.json({ data: product });
}

export async function DELETE(request, { params }) {
  if (!requireAdmin(request)) {
    return Response.json({ error: "Chỉ quản trị viên mới được thực hiện thao tác này." }, { status: 403 });
  }
  const { id: rawId } = await params;
  const id = Number(rawId);
  const index = products.findIndex((item) => item.id === id);

  if (!Number.isSafeInteger(id) || index === -1) {
    return Response.json({ error: "Không tìm thấy sản phẩm." }, { status: 404 });
  }

  const [product] = products.splice(index, 1);
  return Response.json({ data: product });
}
