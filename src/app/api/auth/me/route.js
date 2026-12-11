import { getSessionUser } from "@/lib/auth";

export async function GET(request) {
  return Response.json({ data: { user: getSessionUser(request) } });
}
