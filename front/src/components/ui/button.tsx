import React, { FC } from "react";
import cs from "classnames";

interface ButtonsProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "primary" | "secondary" | "tertiary" | "outline";
  loading?: boolean
}

const Button: FC<ButtonsProps> = ({
  label = "Button text",
  variant = "primary",
  className,
  loading = false,
  ...props
}) => {
  const buttonVariants = {
    primary:
      "focus:outline-none text-white bg-primary-400 hover:bg-primary-500 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:focus:ring-primary-900",
    secondary:
      "text-primary-400 hover:text-white border border-primary-400 hover:bg-primary-500 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-primary-300 dark:text-primary-300 dark:hover:text-white dark:hover:bg-primary-400 dark:focus:ring-primary-900",
    tertiary:
      "text-primary-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-primary-700 dark:text-primary-300 dark:hover:bg-primary-600 dark:hover:text-white dark:focus:ring-primary-800",
    outline:
      "bg-transparent border border-primary-400 text-primary-400 hover:bg-primary-50 hover:text-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-200 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:border-primary-300 dark:text-primary-300 dark:hover:bg-primary-900 dark:hover:text-white dark:focus:ring-primary-900",
  };
  return (
    <button
      {...props}
      className={cs(
        buttonVariants[variant] || buttonVariants.primary,
        "disabled: cursor-not-allowed hover:bg-transparent hover:text-primary-700",
        className
      )}
    >
      {loading && <p>...Cargando</p>}
      {!loading && label}
    </button>
  );
};

export default Button;
