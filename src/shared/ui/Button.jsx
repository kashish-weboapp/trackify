"use client";

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  type = "button",
  className = "",
}) => {
  const baseStyles = `
    inline-flex items-center justify-center
    rounded-lg
    font-medium
    transition-all duration-200
    focus:outline-none
    focus:ring-2
    focus:ring-offset-2
    dark:focus:ring-offset-gray-900

    disabled:bg-gray-300
    disabled:text-gray-600
    disabled:border-gray-300
    disabled:cursor-not-allowed
    disabled:hover:bg-gray-300

    dark:disabled:bg-gray-700
    dark:disabled:text-gray-400
  `;

  const variants = {
    primary: `
      bg-blue-600 text-white
      hover:bg-blue-700
      active:bg-blue-800
      focus:ring-blue-500
    `,

    secondary: `
      bg-white text-gray-800 border border-gray-300
      hover:bg-gray-100
      focus:ring-gray-500

      dark:bg-gray-800
      dark:text-gray-100
      dark:border-gray-700
      dark:hover:bg-gray-700
    `,

    outlined: `
      bg-transparent border border-gray-400 text-gray-700
      hover:bg-gray-50
      focus:ring-gray-500

      dark:text-gray-200
      dark:border-gray-600
      dark:hover:bg-gray-800
    `,

    success: `
      bg-green-600 text-white
      hover:bg-green-700
      active:bg-green-800
      focus:ring-green-500
    `,

    danger: `
      bg-red-600 text-white
      hover:bg-red-700
      active:bg-red-800
      focus:ring-red-500
    `,

    link: `
      bg-transparent
      text-blue-600
      underline
      hover:no-underline
      hover:text-blue-800

      dark:text-blue-400
      dark:hover:text-blue-300

      p-0
    `,
  };

  const sizes = {
    sm: "px-3 py-2 text-xs sm:text-sm",
    md: "px-4 py-2 text-sm sm:text-base",
    lg: "px-6 py-3 text-base sm:text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";

  const buttonClasses = `
    ${baseStyles}
    ${variants[variant]}
    ${sizes[size]}
    ${widthClass}
    ${className}
  `;

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? "Please Wait..." : children}
    </button>
  );
};

export default Button;
