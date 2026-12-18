import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { isAdminGitHubId } from "@/lib/auth/config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers: [GitHub],
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  callbacks: {
    signIn({ profile }) {
      return isAdminGitHubId(profile?.id as string | number | undefined);
    },
    jwt({ token, profile }) {
      if (profile?.id !== undefined) token.githubId = String(profile.id);
      return token;
    },
    session({ session, token }) {
      if (session.user) session.user.id = String(token.githubId ?? token.sub ?? "");
      return session;
    },
  },
});
