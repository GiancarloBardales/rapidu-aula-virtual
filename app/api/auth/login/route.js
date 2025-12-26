import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  const ok = (email === "armando.paredes@rapidu.com" && password === "demo123");
  if (!ok) return NextResponse.json({ ok: false, message: "Credenciales inválidas. Usa armando.paredes@rapidu.com / demo123" }, { status: 401 });

  const res = NextResponse.json({ ok: true });
  res.cookies.set("rapidu_session", "1", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 8 });
  return res;
}
