"use client";
import { useRef, useState, type ChangeEvent } from "react";
import axios from "axios";
import { toast } from "sonner";
import { RESUME_MAX_BYTES } from "@/lib/validation/validation.resume";

// Admin resume upload: open the file picker, send the PDF, show the result in a toast.
export function useResumeUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const pick = () => inputRef.current?.click();

  const onChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    // Quick checks here for a fast answer. The server checks again.
    if (file.type !== "application/pdf") return void toast.error("Only PDF files are allowed.");
    if (file.size > RESUME_MAX_BYTES) return void toast.error("The PDF must be 4 MB or smaller.");

    setUploading(true);
    // One toast that goes from loading to the result.
    const toastId = toast.loading("Uploading resume...");
    try {
      const form = new FormData();
      form.append("file", file);
      await axios.post("/api/resume", form);
      toast.success("Resume updated", {
        id: toastId,
        action: { label: "View", onClick: () => window.open("/resume", "_blank", "noopener") },
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.response?.data?.error : undefined;
      toast.error(message ?? "Could not upload the resume. Try again.", { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  // Hidden file input props, render once next to the buttons that call pick().
  const inputProps = {
    ref: inputRef,
    type: "file",
    accept: "application/pdf",
    hidden: true,
    onChange,
  } as const;

  return { pick, uploading, inputProps };
}
