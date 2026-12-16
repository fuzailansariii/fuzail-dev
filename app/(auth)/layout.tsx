import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  // Already signed in: nothing to do here.
  const { userId } = await auth();
  if (userId) redirect("/");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-12 font-jb">
      {children}
      <Link href="/" className="rounded text-[12px] text-dim transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
        ← back to site
      </Link>
    </div>
  );
}
