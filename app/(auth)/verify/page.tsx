import type { Metadata } from "next";
import { Suspense } from "react";
import VerifyOTP from "@/components/ui/verify-otp";

export const metadata: Metadata = { title: "Verify - fuzail.in" };

export default function VerifyPage() {
  return (
    <Suspense fallback={<p className="text-[12px] text-dim">Loading...</p>}>
      <VerifyOTP />
    </Suspense>
  );
}
