import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

type FormInputProps = {
  label: string;
  error?: string;
  textarea?: boolean;
  inputClassName?: string;
} & InputHTMLAttributes<HTMLInputElement> &
  TextareaHTMLAttributes<HTMLTextAreaElement>;

const inputClass =
  "w-full rounded-xl border border-gedge bg-soft px-3.5 py-2.5 text-[13px] text-tx transition-colors placeholder:text-dim focus:border-accent focus:outline-none";

const FormInput = forwardRef<HTMLInputElement | HTMLTextAreaElement, FormInputProps>(
  ({ label, error, textarea, id, className, inputClassName, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const errorId = `${inputId}-error`;
    const a11y = {
      id: inputId,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? errorId : undefined,
    };

    return (
      <div className={className}>
        <label htmlFor={inputId} className="mb-1.5 block text-[10.5px] tracking-[0.04em] text-dim">
          {label}
        </label>
        {textarea ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className={cn(inputClass, "h-[120px] resize-none", inputClassName)}
            {...a11y}
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            className={cn(inputClass, inputClassName)}
            {...a11y}
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {error && (
          <p id={errorId} className="mt-1 text-[10.5px] text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  },
);

FormInput.displayName = "FormInput";
export default FormInput;
