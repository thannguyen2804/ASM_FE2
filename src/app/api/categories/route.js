import { categories } from "@/lib/products";
import { requireAdmin } from "@/lib/auth";

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const includeHidden = searchParams.get("includeHidden") === "true";
  const result = includeHidden
    ? categories
    : categories.filter((category) => category.isHidden !== true);

  return Response.json({ data: result, total: result.length });
}

export async function POST(request) {
  if (!requireAdmin(request)) {
    return Response.json({ error: "Chỉ quản trị viên mới được thực hiện thao tác này." }, { status: 403 });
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

  const id = typeof body.id === "string" ? body.id.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";

  if (!id || !name || id === "all") {
    return Response.json(
      { error: "Cần có mã và tên danh mục hợp lệ." },
      { status: 400 },
    );
  }

  if (categories.some((category) => category.id === id)) {
    return Response.json({ error: "Mã danh mục đã tồn tại." }, { status: 409 });
  }

  const category = { id, name };
  categories.push(category);
  return Response.json({ data: category }, { status: 201 });
}
