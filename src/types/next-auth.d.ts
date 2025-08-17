// Deutsch/English: NextAuth TypeScript-Definitionen für erweiterte Session-Eigenschaften
// English: NextAuth TypeScript definitions for extended session properties

import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: string;
    };
    authType?: "oauth" | "basic";
  }

  interface User {
    role?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    authType?: "oauth" | "basic";
  }
}

