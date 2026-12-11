import { users } from "@/lib/users";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(request, { params }) {
  if (!requireAdmin(request)) {
    return Response.json({ error: "Chỉ quản trị viên mới được thực hiện thao tác này." }, { status: 403 });
  }
  const { id: rawId } = await params;
  const id = Number(rawId);
  const user = users.find((item) => item.id === id);

  if (!Number.isSafeInteger(id) || !user) {
    return Response.json({ error: "Không tìm thấy người dùng." }, { status: 404 });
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
  const hasEmail = Object.hasOwn(body, "email");
  const hasVisibility = Object.hasOwn(body, "isHidden");
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (
    (!hasName && !hasEmail && !hasVisibility) ||
    (hasName && !name) ||
    (hasEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    (hasVisibility && typeof body.isHidden !== "boolean")
  ) {
    return Response.json(
      { error: "Tên, email hoặc isHidden không hợp lệ." },
      { status: 400 },
    );
  }

  if (
    hasEmail &&
    users.some(
      (item) =>
        item.id !== id && item.email.toLowerCase() === email.toLowerCase(),
    )
  ) {
    return Response.json({ error: "Email đã được sử dụng." }, { status: 409 });
  }

  if (hasName) user.name = name;
  if (hasEmail) user.email = email;
  if (hasVisibility) user.isHidden = body.isHidden;

  return Response.json({ data: user });
}

export async function DELETE(request, { params }) {
  if (!requireAdmin(request)) {
    return Response.json({ error: "Chỉ quản trị viên mới được thực hiện thao tác này." }, { status: 403 });
  }
  const { id: rawId } = await params;
  const id = Number(rawId);
  const index = users.findIndex((item) => item.id === id);

  if (!Number.isSafeInteger(id) || index === -1) {
    return Response.json({ error: "Không tìm thấy người dùng." }, { status: 404 });
  }

  const [user] = users.splice(index, 1);
  return Response.json({ data: user });
}
