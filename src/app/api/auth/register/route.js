import { users } from "@/lib/users";
import { createSessionToken } from "@/lib/auth";

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Dữ liệu JSON không hợp lệ." }, { status: 400 });
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string"
    ? body.email.trim().toLowerCase()
    : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    return Response.json(
      { error: "Vui lòng nhập tên, email hợp lệ và mật khẩu từ 8 ký tự." },
      { status: 400 },
    );
  }

  if (users.some((item) => item.email.toLowerCase() === email)) {
    return Response.json({ error: "Email này đã được đăng ký." }, { status: 409 });
  }

  const account = {
    id: Math.max(0, ...users.map((item) => item.id)) + 1,
    name,
    email,
    password,
    role: "customer",
  };
  users.push(account);

  const safeUser = {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role,
  };
  return Response.json({
    data: { user: safeUser, token: createSessionToken(safeUser) },
  });
}
