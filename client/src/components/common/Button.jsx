import React from "react";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  loading = false,
  onClick,
  type = "button",
  ...props
}) => {
  const baseStyles =
    "font-semibold rounded-xl transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

  const variants = {
    primary:
      "bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white hover:from-purple-700 hover:via-violet-700 hover:to-indigo-700 focus:ring-purple-500 shadow-lg hover:shadow-purple-500/40",

    secondary:
      "bg-white/10 text-white border border-white/20 backdrop-blur-md hover:bg-white/20 focus:ring-white/50",

    outline:
      "bg-transparent text-purple-200 border-2 border-purple-400/40 hover:bg-purple-500/10 focus:ring-purple-400",

    ghost:
      "bg-transparent text-purple-200 hover:bg-purple-500/10 focus:ring-purple-400"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? "Processing..." : children}
    </button>
  );
};

export default Button;