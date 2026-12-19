"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignIn } from "@clerk/nextjs";
import { OTPData, otpSchema } from "@/lib/validation/validation.auth";
import { authErrorMessage } from "@/lib/helper/auth-error";
import { cn } from "@/lib/utils";
import AuthAlert from "./auth-alert";
import Button from "./button";
import FormInput from "./input";
import AuthHeader from "./auth-header";

const RESEND_WAIT = 30;

const textButton =
  "rounded text-[12px] text-dim transition-colors hover:text-accent disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function VerifyOTP() {
  const router = useRouter();
  const email = useSearchParams().get("email") ?? "";
  const { signIn } = useSignIn();

  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [wait, setWait] = useState(RESEND_WAIT);
  const [resending, setResending] = useState(false);

  // No email in the URL means the user skipped the first step.
  useEffect(() => {
    if (!email) router.replace("/sign-in");
  }, [email, router]);

  // Count down until the code can be sent again.
  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OTPData>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" },
  });

  const verify = async ({ code }: OTPData) => {
    setError(null);
    setNote(null);
    try {
      const { error } = await signIn.emailCode.verifyCode({ code });
      if (error) return setError(authErrorMessage(error));
      if (signIn.status !== "complete") {
        return setError("Sign-in needs one more step. Try again from the start.");
      }
      await signIn.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session?.currentTask) return;
          const url = decorateUrl("/");
          if (url.startsWith("http")) window.location.href = url;
          else router.push(url);
        },
      });
    } catch (err) {
      setError(authErrorMessage(err));
    }
  };

  const resend = async () => {
    setError(null);
    setNote(null);
    setResending(true);
    try {
      const { error } = await signIn.emailCode.sendCode({ emailAddress: email });
      if (error) return setError(authErrorMessage(error));
      setNote("New code sent. Check your inbox.");
      setWait(RESEND_WAIT);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setResending(false);
    }
  };

  const busy = isSubmitting || resending;
  const submit = handleSubmit(verify);

  return (
    <div className="glass w-full max-w-[400px] rounded-[26px] px-5 py-7 min-[380px]:px-7 sm:p-9">
      <AuthHeader
        title="Check your email"
        subtitle={
          <>
            Enter the 6-digit code we sent to <span className="break-all text-tx">{email}</span>
          </>
        }
      />

      {error && <AuthAlert>{error}</AuthAlert>}
      {note && <AuthAlert tone="info">{note}</AuthAlert>}

      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <FormInput
          label="6-digit code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          maxLength={6}
          placeholder="000000"
          error={errors.code?.message}
          inputClassName="py-3.5 indent-[0.5em] text-center text-[clamp(20px,6vw,24px)] font-bold tracking-[0.5em] tabular-nums placeholder:text-chip"
          {...register("code", {
            // Digits only; send as soon as all 6 are in (typed, pasted or autofilled).
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
              e.target.value = e.target.value.replace(/\D/g, "").slice(0, 6);
              if (e.target.value.length === 6 && !busy) submit();
            },
          })}
        />
        <Button
          title={isSubmitting ? "Verifying..." : "Verify and sign in"}
          type="submit"
          disabled={busy}
          className="w-full"
        />
      </form>

      <p className="mt-5 text-center text-[11.5px] leading-relaxed text-dim">
        {"Can't find it? Check your spam folder."}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-gedge pt-5">
        <button
          type="button"
          onClick={() => router.push("/sign-in")}
          disabled={busy}
          className={textButton}
        >
          ← Use another email
        </button>
        <button
          type="button"
          onClick={resend}
          disabled={busy || wait > 0}
          className={cn(textButton, "tabular-nums")}
        >
          {resending ? "Sending..." : wait > 0 ? `Resend in ${wait}s` : "Resend code"}
        </button>
      </div>
    </div>
  );
}
