import React from "react";
import { motion } from "framer-motion";

const NewsLoading: React.FC = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex items-center justify-center py-20"
    style={{ padding: "80px 0" }}
  >
    <div
      className="flex items-center space-x-4"
      style={{ display: "flex", alignItems: "center", gap: "16px" }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        style={{
          width: "32px",
          height: "32px",
          border: "4px solid #d1d5db",
          borderTop: "4px solid #059669",
          borderRadius: "50%",
        }}
      />
      <span
        className="text-gray-600 text-lg"
        style={{ color: "#6b7280", fontSize: "1.125rem" }}
      >
        Đang tải tin tức...
      </span>
    </div>
  </motion.div>
);

export default NewsLoading;
