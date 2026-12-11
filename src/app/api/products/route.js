import { categories, products } from "@/lib/products";
import { requireAdmin } from "@/lib/auth";

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim().toLocaleLowerCase("vi") ?? "";
  const category = searchParams.get("category") ?? "all";
  const includeHidden = searchParams.get("includeHidden") === "true";

  const result = products.filter((product) => {
    const productCategory = categories.find(
      (item) => item.id === product.category,
    );
    const matchesCategory =
      category === "all" || product.category === category;
    const matchesQuery =
      !query ||
      `${product.name} ${product.categoryName}`
        .toLocaleLowerCase("vi")
        .includes(query);
    const isVisible =
      includeHidden ||
      (product.isHidden !== true && productCategory?.isHidden !== true);

    return matchesCategory && matchesQuery && isVisible;
  });

  return Response.json({
    data: result,
    total: result.length,
    filters: { q: query || null, category },
  });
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

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const category =
    typeof body.category === "string" ? body.category.trim() : "";
  const price = Number(body.price);
  const hasQuantity = Object.hasOwn(body, "quantity");
  const quantity = hasQuantity ? Number(body.quantity) : 0;
  const selectedCategory = categories.find(
    (item) =>
      item.id === category && item.id !== "all" && item.isHidden !== true,
  );

  if (
    !name ||
    !selectedCategory ||
    !Number.isFinite(price) ||
    price < 0 ||
    (hasQuantity && (!Number.isSafeInteger(quantity) || quantity < 0))
  ) {
    return Response.json(
      { error: "Cần có tên, danh mục hợp lệ, giá và số lượng không âm hợp lệ." },
      { status: 400 },
    );
  }

  const product = {
    id: Math.max(0, ...products.map((item) => item.id)) + 1,
    name,
    category,
    categoryName: selectedCategory.name,
    price,
    quantity,
    originalPrice: body.originalPrice ?? null,
    badge: body.badge ?? null,
    image: typeof body.image === "string" ? body.image : "",
    tone: typeof body.tone === "string" ? body.tone : "sand",
    description: typeof body.description === "string" ? body.description : "",
    materials: typeof body.materials === "string" ? body.materials : "",
    dimensions: typeof body.dimensions === "string" ? body.dimensions : "",
  };

  products.push(product);
  return Response.json({ data: product }, { status: 201 });
}
