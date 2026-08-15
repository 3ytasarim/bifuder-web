import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/admin/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin =
        nextUrl.pathname.startsWith("/admin") && nextUrl.pathname !== "/admin/login";
      const isOnLogin = nextUrl.pathname === "/admin/login";

      if (isOnAdmin) {
        return isLoggedIn;
      }
      if (isOnLogin && isLoggedIn) {
        return Response.redirect(new URL("/admin/dashboard", nextUrl));
      }
      return true;
    },
  },
} satisfies NextAuthConfig;
