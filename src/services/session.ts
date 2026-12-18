import { cookies } from "next/headers";

export const sessionCookie = "maks_session";

export async function setSessionCookie(token: string) {
  const jar = await cookies();
  jar.set(sessionCookie, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}
