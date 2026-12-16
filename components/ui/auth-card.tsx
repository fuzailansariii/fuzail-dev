"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignIn } from "@clerk/nextjs";
import { AuthData, authSchema } from "@/lib/validation/validation.auth";
import { authErrorMessage } from "@/lib/helper/auth-error";
import AuthAlert from "./auth-alert";
import Button from "./button";
import FormInput from "./input";
import AuthHeader from "./auth-header";

export default function AuthCard() {
  const router = useRouter();
  const { signIn } = useSignIn();
  const [error, setError] = useState<string | null>(null);

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm<AuthData>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: "" },
  });

  const sendCode = async ({ email }: AuthData) => {
    setError(null);
    try {
      const { error } = await signIn.emailCode.sendCode({ emailAddress: email });
      if (error) return setError(authErrorMessage(error));
      router.push(`/verify?${new URLSearchParams({ email })}`);
    } catch (err) {
      setError(authErrorMessage(err));
    }
  };

  return (
    <div className="glass w-full max-w-[400px] rounded-[26px] px-5 py-7 min-[380px]:px-7 sm:p-9">
      <AuthHeader title="Welcome back" subtitle="Sign in to manage your portfolio. Admin access only." />

      {error && <AuthAlert>{error}</AuthAlert>}

      <form onSubmit={handleSubmit(sendCode)} noValidate className="flex flex-col gap-4">
        <FormInput
          label="Email address"
          type="email"
          autoComplete="email"
          autoFocus
          placeholder="you@example.com"
          error={errors.email?.message}
          inputClassName="py-3 text-[14px]"
          {...register("email")}
        />
        <Button
          title={isSubmitting ? "Sending code..." : "Email me a code"}
          type="submit"
          disabled={isSubmitting}
          className="w-full"
        />
      </form>

      <p className="mt-6 border-t border-gedge pt-5 text-center text-[11.5px] leading-relaxed text-dim">
        No password needed. We send a 6-digit code to your inbox.
      </p>
    </div>
  );
}
