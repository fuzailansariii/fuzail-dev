export {};

declare global {
  // Session token claims. The admin role comes from the user's public metadata.
  interface CustomJwtSessionClaims {
    role?: "admin";
    metadata?: {
      role?: "admin";
    };
  }
}
