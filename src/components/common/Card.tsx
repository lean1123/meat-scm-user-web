import React from "react";
import { motion } from "framer-motion";

interface CardProps {
  title?: string;
  image?: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  title,
  image,
  children,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -5,
        transition: { duration: 0.2 },
      }}
      className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}
      style={{
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow:
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        overflow: "hidden",
      }}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
          style={{ width: "100%", height: "192px", objectFit: "cover" }}
        />
      )}
      <div className="p-4" style={{ padding: "16px" }}>
        {title && (
          <h3
            className="text-lg font-semibold mb-2"
            style={{
              fontSize: "1.125rem",
              fontWeight: "600",
              marginBottom: "8px",
            }}
          >
            {title}
          </h3>
        )}
        <div className="text-gray-600" style={{ color: "#6b7280" }}>
          {children}
        </div>
      </div>
    </motion.div>
  );
};

export default Card;
