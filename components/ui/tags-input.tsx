"use client";

import { KeyboardEvent, useId, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TagsInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  error?: string;
  max?: number;
}

export default function TagsInput({ value, onChange, error, max = 10 }: TagsInputProps) {
  const [input, setInput] = useState("");
  const inputId = useId();
  const full = value.length >= max;

  // Commas let you paste or type several tags at once.
  const add = () => {
    const next = input
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t && !value.includes(t));
    if (next.length) onChange([...value, ...new Set(next)].slice(0, max));
    setInput("");
  };

  const remove = (tag: string) => onChange(value.filter((t) => t !== tag));

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add();
    } else if (e.key === "Backspace" && !input && value.length) {
      remove(value[value.length - 1]);
    }
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={inputId} className="text-[10.5px] tracking-[0.04em] text-dim">
          Tech stack
        </label>
        <span className="text-[10.5px] text-dim tabular-nums">
          {value.length}/{max}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center gap-1.5 rounded-xl border bg-soft p-1.5 transition-colors focus-within:border-accent",
          error ? "border-red-500/50" : "border-gedge",
        )}
      >
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-lg border border-gedge bg-glass py-1 pr-1 pl-2.5 text-[12px] text-tx"
          >
            {tag}
            <button
              type="button"
              onClick={() => remove(tag)}
              aria-label={`Remove ${tag}`}
              className="rounded p-0.5 text-dim transition-colors hover:text-tx"
            >
              <X size={12} aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          id={inputId}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={add}
          disabled={full}
          placeholder={full ? "Tag limit reached" : value.length ? "Add more..." : "Next.js, Postgres, Docker"}
          aria-invalid={error ? true : undefined}
          className="min-w-[120px] flex-1 bg-transparent px-2 py-1.5 text-[13px] text-tx placeholder:text-dim focus:outline-none disabled:cursor-not-allowed"
        />
      </div>

      {error ? (
        <p className="mt-1 text-[10.5px] text-red-400">{error}</p>
      ) : (
        <p className="mt-1 text-[10.5px] text-dim">Press Enter or comma to add.</p>
      )}
    </div>
  );
}
