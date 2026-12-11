import { users } from "@/lib/users";
import { createSessionToken } from "@/lib/auth";

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Dữ liệu JSON không hợp lệ." }, { status: 400 });
  }

  const email = typeof body?.email === "string"
    ? body.email.trim().toLowerCase()
    : "";
  const password = typeof body?.password === "string" ? body.password : "";
  const account = users.find(
    (item) =>
      item.email.toLowerCase() === email &&
      item.password === password &&
      item.isHidden !== true,
  );

  if (!account) {
    return Response.json(
      { error: "Email hoặc mật khẩu không đúng." },
      { status: 401 },
    );
  }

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
