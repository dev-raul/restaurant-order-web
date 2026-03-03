import jwt from "jsonwebtoken";
import { JWT } from "next-auth/jwt";
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

async function refreshAccessToken(token: JWT) {
  try {
    // Reject refresh token when user not select remenber
    if (!token.remenber) throw new Error();

    // const res = await authService.refreshToken(token?.refreshToken);
    // const { accessToken, refreshToken, user } = res.data;

    return {
      ...token,
      // user,
      // accessToken,
      // refreshToken,
    };
  } catch (error) {
    return { ...token, error: "RefreshAccessTokenError" };
  }
}

export const AuthOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Code", type: "text" },
        remenber: { label: "Remendber", type: "boolean" },
      },
      async authorize(credentials) {
        try {
          // const res = await authService.signIn({
          //   email: credentials?.email,
          //   password: credentials?.password,
          // });

          return {
            ...credentials,
            // ...res?.data?.user,
            // remenber: credentials?.remenber === "true",
            // accessToken: res?.data?.accessToken,
            // refreshToken: res?.data?.refreshToken,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.idToken = account.id_token;
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
        token.accessTokenExpires = Number(account?.expires_at) * 1000;
      }

      // Return current token when current date + 30s is before token expires
      if (
        token.refreshToken &&
        !(Date.now() + 30000 < Number(token.accessTokenExpires))
      )
        return refreshAccessToken(token);

      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as any;
      session.idToken = token.idToken as any;
      session.user = token.profile as any;
      session.error = token.error as any;
      return session;
    },
  },
};

const handler = NextAuth(AuthOptions);

export { handler as GET, handler as POST };
