import React from "react";
import { X } from "lucide-react";

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  glass = true
}) => {
  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl"
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className={`
          ${sizes[size]}
          w-full mx-4 max-h-[90vh] overflow-y-auto
          rounded-2xl shadow-2xl
          transition-all duration-300 scale-100
          ${
            glass
              ? "bg-white/10 backdrop-blur-xl border border-white/20"
              : "bg-white border border-gray-200"
          }
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`
            sticky top-0 px-6 py-4 flex items-center justify-between rounded-t-2xl
            ${
              glass
                ? "bg-white/10 backdrop-blur-md border-b border-white/20"
                : "bg-white border-b border-gray-200"
            }
          `}
        >
          <h2
            className={`text-xl font-semibold ${
              glass ? "text-white" : "text-gray-900"
            }`}
          >
            {title}
          </h2>

          <button
            onClick={onClose}
            className={`transition-colors ${
              glass
                ? "text-purple-200 hover:text-white"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div
          className={`p-6 ${
            glass ? "text-purple-100" : "text-gray-700"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;