import { users } from "@/lib/users";
import { requireAdmin } from "@/lib/auth";

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const includeHidden = searchParams.get("includeHidden") === "true";
  const visibleUsers = includeHidden
    ? users
    : users.filter((user) => user.isHidden !== true);
  const result = visibleUsers.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isHidden: user.isHidden,
  }));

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

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { error: "Cần có tên và địa chỉ email hợp lệ." },
      { status: 400 },
    );
  }

  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    return Response.json({ error: "Email đã được sử dụng." }, { status: 409 });
  }

  const user = {
    id: Math.max(0, ...users.map((item) => item.id)) + 1,
    name,
    email,
    password: "customer123",
    role: "customer",
  };
  users.push(user);
  return Response.json({ data: user }, { status: 201 });
}
