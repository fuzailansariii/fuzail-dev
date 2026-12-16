import { auth } from "@clerk/nextjs/server";

// Reads the role from the session token, whichever claim shape the Clerk token uses.
export async function requireAdmin() {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.role ?? sessionClaims?.metadata?.role;
  return { isAdmin: role === "admin" };
}
