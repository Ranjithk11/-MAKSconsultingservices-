import { NextResponse } from "next/server";
import { z } from "zod";
import { createSession, findAccountByEmail } from "@/services/database";
import { verifyPassword } from "@/services/passwords";
import { clientIp, rateLimit } from "@/services/rate-limit";
import { setSessionCookie } from "@/services/session";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(120),
  password: z.string().min(1, "Enter your password.").max(200),
});

export async function POST(request: Request) {
  if (!rateLimit(`login:${clientIp(request)}`, 8)) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Wait a little, then try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The form could not be read." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Check the form." },
      { status: 400 },
    );
  }

  const account = findAccountByEmail(parsed.data.email);
  if (!account || !verifyPassword(parsed.data.password, account.passwordHash)) {
    return NextResponse.json(
      { ok: false, error: "That email and password do not match." },
      { status: 401 },
    );
  }

  await setSessionCookie(createSession(account.id));
  return NextResponse.json({ ok: true, name: account.name });
}
