import { auth } from "@/auth";

export default auth((req) => {
  const { pathname } = req.nextUrl;

  // 인증 불필요 경로
  const publicPaths = ["/", "/login"];
  const isPublic =
    publicPaths.includes(pathname) ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".");

  if (isPublic) return;

  // 로그인 안 한 사용자 → 로그인 페이지
  if (!req.auth) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return Response.redirect(loginUrl);
  }
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
