import React from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface InputProps {
  type?: string;
  placeholder?: string;
  error?: string;
  register?: UseFormRegisterReturn;
  className?: string;
}

const Input: React.FC<InputProps> = ({
  type = "text",
  placeholder,
  error,
  register,
  className = "",
}) => {
  return (
    <div className="w-full">
      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        } ${className}`}
      />
      {error && (
        <span className="text-red-500 text-sm mt-1 block">{error}</span>
      )}
    </div>
  );
};

export default Input;
