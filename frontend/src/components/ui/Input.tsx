import { InputHTMLAttributes, ReactNode, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightAdornment?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightAdornment, className = "", id, ...rest }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-ink-700">
            {label}
          </label>
        )}
        <div
          className={[
            "flex items-center gap-2 rounded-2xl border bg-white px-4 py-3.5",
            error ? "border-danger" : "border-black/10 focus-within:border-brand-400",
            "transition-colors",
          ].join(" ")}
        >
          {leftIcon && <span className="text-ink-500">{leftIcon}</span>}
          <input
            id={inputId}
            ref={ref}
            className={["w-full bg-transparent text-[15px] text-ink-900 outline-none placeholder:text-ink-300", className].join(" ")}
            {...rest}
          />
          {rightAdornment}
        </div>
        {error ? (
          <p className="mt-1.5 text-xs font-medium text-danger">{error}</p>
        ) : hint ? (
          <p className="mt-1.5 text-xs text-ink-500">{hint}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
