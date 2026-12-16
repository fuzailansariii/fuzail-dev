import type { Metadata } from "next";
import AuthCard from "@/components/ui/auth-card";

export const metadata: Metadata = { title: "Sign in - fuzail.in" };

export default function SignIn() {
  return (
    <>
      <AuthCard />
      <div id="clerk-captcha" />
    </>
  );
}
