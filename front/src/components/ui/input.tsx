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
    <div className={clsx("flex flex-col", className)}>
      {label && (
        <label className="mb-2 text-sm font-medium text-primary-700">
          {label}
        </label>
      )}

      <div className="relative w-full">
        <input
          {...props}
          className={clsx(
            "px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
            error ? "border-red-500" : "border-primary-300"
          )}
        />
        {children && (
          <span className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-white">
            {children}
          </span>
        )}
      </div>
      {error && <span className="mt-1 text-sm text-red-500">{error}</span>}
    </div>
  );
};
