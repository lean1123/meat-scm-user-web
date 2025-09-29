import React from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  variant?: "primary" | "secondary";
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  loading = false,
  icon,
  children,
  onClick,
  type = "button",
  className = "",
}) => {
  const variantStyles = {
    primary: {
      backgroundColor: "#059669",
      color: "#fff",
      border: "none",
    },
    secondary: {
      backgroundColor: "#e5e7eb",
      color: "#374151",
      border: "none",
    },
  };

  const baseStyle = {
    padding: "8px 16px",
    borderRadius: "6px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    cursor: loading ? "not-allowed" : "pointer",
    opacity: loading ? 0.5 : 1,
    ...variantStyles[variant],
  };

  return (
    <motion.button
      whileHover={{ scale: loading ? 1 : 1.02 }}
      whileTap={{ scale: loading ? 1 : 0.98 }}
      className={className}
      onClick={onClick}
      type={type}
      disabled={loading}
      style={baseStyle}
    >
      {icon && (
        <span style={{ display: "flex", alignItems: "center" }}>{icon}</span>
      )}
      {loading ? "Loading..." : children}
    </motion.button>
  );
};

export default Button;
