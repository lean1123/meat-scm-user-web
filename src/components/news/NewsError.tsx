import React from "react";
import { motion } from "framer-motion";

const NewsError: React.FC<{ error: string | null }> = ({ error }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center py-20"
    style={{ padding: "80px 0" }}
  >
    <div
      className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto"
      style={{
        backgroundColor: "#fef2f2",
        border: "1px solid #fecaca",
        borderRadius: "8px",
        padding: "24px",
        maxWidth: "28rem",
        margin: "0 auto",
      }}
    >
      <div
        className="text-red-600 text-lg font-medium mb-2"
        style={{
          color: "#dc2626",
          fontSize: "1.125rem",
          fontWeight: "500",
          marginBottom: "8px",
        }}
      >
        Có lỗi xảy ra
      </div>
      <div className="text-red-500" style={{ color: "#ef4444" }}>
        {error}
      </div>
    </div>
  </motion.div>
);

export default NewsError;
