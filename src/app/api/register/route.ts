import { NextResponse } from "next/server";
import { z } from "zod";
import { createAccount, createSession } from "@/services/database";
import { hashPassword } from "@/services/passwords";
import { clientIp, rateLimit } from "@/services/rate-limit";
import { setSessionCookie } from "@/services/session";

const schema = z.object({
  name: z.string().trim().min(2, "Tell us your name.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  password: z.string().min(8, "Use at least 8 characters.").max(200),
});

export async function POST(request: Request) {
  if (!rateLimit(`register:${clientIp(request)}`, 6)) {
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

  const account = createAccount({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash: hashPassword(parsed.data.password),
  });
  if (!account) {
    return NextResponse.json(
      { ok: false, error: "An account with that email already exists. Log in instead." },
      { status: 409 },
    );
  }

  await setSessionCookie(createSession(account.id));
  return NextResponse.json({ ok: true, name: account.name });
}
