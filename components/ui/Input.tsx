import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  optional?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, optional = false, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">
            {label}
          </label>
          {optional && (
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#4a4a4a]">
              Optional
            </span>
          )}
        </div>
        <input
          ref={ref}
          {...props}
          className={`
            w-full bg-[#111111] border px-4 py-3 text-sm text-[#f5f5f5]
            placeholder:text-[#4a4a4a] tracking-wide
            outline-none transition-colors duration-200
            focus:border-[#ff4500]
            ${error ? "border-red-600" : "border-[#2a2a2a]"}
            ${props.className ?? ""}
          `}
        />
        {error && (
          <span className="text-[10px] text-red-500 uppercase tracking-[0.2em]">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;