//button.jsx

import React from "react";

export function Button({ children, className = "", size = "md", ...props }) {
  const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <button
      className={`
      inline-flex items-center justify-center rounded-2xl font-medium 
      shadow-sm transition bg-black text-white hover:bg-gray-800 
      ${sizeClasses[size]} ${className}`} {...props}
    >
      {children}
    </button>
  );
}
