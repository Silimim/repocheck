import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";

// Lazy-evaluate so build doesn't crash when env vars are absent
function getAuthOptions(): NextAuthOptions {
  return {
    providers: [
      GitHubProvider({
        clientId: process.env.GITHUB_CLIENT_ID ?? "placeholder",
        clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "placeholder",
        authorization: {
          params: {
            scope: "read:user",
          },
        },
      }),
    ],
    callbacks: {
      async jwt({ token, account }) {
        if (account) {
          token.accessToken = account.access_token;
        }
        return token;
      },
      async session({ session, token }) {
        (session as any).accessToken = token.accessToken;
        return session;
      },
    },
    pages: {
      signIn: "/login",
    },
    secret: process.env.NEXTAUTH_SECRET ?? "build-placeholder-secret",
  };
}

export const authOptions: NextAuthOptions = getAuthOptions();
