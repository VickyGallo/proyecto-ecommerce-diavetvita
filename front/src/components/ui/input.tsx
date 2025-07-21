import React from "react";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  children?: React.ReactNode;
  error?: string;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  children,
  error,
  className,
  ...props
}) => {
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      {label && (
        <label className="text-sm font-semibold text-gray-800">
          {label}
        </label>
      )}

      <div className="relative w-full">
        <input
          {...props}
          className={clsx(
            "w-full rounded-xl px-4 py-2 pr-10 text-sm shadow-sm border transition-all duration-200",
            error
              ? "border-red-500 focus:ring-red-400"
              : "border-gray-300 focus:ring-primary-400",
            "focus:outline-none focus:ring-2 bg-white text-gray-400"
          )}
        />
        {children && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer">
            {children}
          </span>
        )}
      </div>

      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
};
