// Deutsch: NextAuth v4 Handler mit authOptions
// English: NextAuth v4 handler with authOptions

import NextAuth from "next-auth";
import { authOptions } from "@/auth";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };


