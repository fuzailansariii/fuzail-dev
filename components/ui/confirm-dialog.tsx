"use client";

import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import Button from "./button";

interface ConfirmDialogProps {
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
  variant?: "danger" | "default";
}

export default function ConfirmDialog({
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
  variant = "danger",
}: ConfirmDialogProps) {
  const content = (
    <div
      className="fixed inset-0 z-110 flex items-center justify-center bg-bg/70 p-4 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-desc"
        className="glass flex w-full max-w-[400px] flex-col gap-5 rounded-2xl p-6"
      >
        <div>
          <h3 id="confirm-title" className="text-[16px] font-bold text-tx">
            {title}
          </h3>
          <p id="confirm-desc" className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
            {description}
          </p>
        </div>

        <div className="flex justify-end gap-2.5">
          <Button title={cancelLabel} variant="ghost" onClick={onCancel} disabled={loading} />
          {variant === "danger" ? (
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className={cn(
                "rounded-full border border-red-400/40 px-6 py-3 text-[13px] font-medium text-red-400 transition-colors hover:bg-red-400/10 disabled:pointer-events-none disabled:opacity-50",
              )}
            >
              {loading ? "Deleting..." : confirmLabel}
            </button>
          ) : (
            <Button title={confirmLabel} onClick={onConfirm} disabled={loading} />
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
