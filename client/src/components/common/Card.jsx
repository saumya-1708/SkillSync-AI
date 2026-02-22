import React from "react";

const Card = ({
  children,
  className = "",
  hover = false,
  glass = false,
  ...props
}) => {
  const baseStyles =
    "rounded-2xl p-6 transition-all duration-300";

  const normalStyles =
    "bg-white dark:bg-slate-900 shadow-lg border border-gray-100 dark:border-slate-800";

  const glassStyles =
    "bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl";

  const hoverStyles = hover
    ? "hover:shadow-2xl hover:scale-[1.02]"
    : "";

  return (
    <div
      className={`${baseStyles} ${
        glass ? glassStyles : normalStyles
      } ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;