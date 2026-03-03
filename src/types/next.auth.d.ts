import { DefaultJWT } from "next-auth/jwt";

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    idToken?: string;
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpires?: number;
  }
}

declare module "next-auth" {
  interface User {
    id: number;
    name: string;
    givenName: string;
    email: string;
    accessToken?: string;
    groups?: string[];
    idToken?: string;
  }

  export interface Profile {
    sub?: string;
    name?: string;
    email?: string;
    preferred_username?: string;
    image?: string;
    accessToken: string;
    idToken: string;
  }

  interface Session {
    accessToken?: string;
    idToken?: string;
    user?: any;
    error?: any;
  }
}
