import React from "react";
import { motion } from "framer-motion";

const NewsEmpty: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center py-20"
    style={{ padding: "80px 0" }}
  >
    <div
      className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto"
      style={{
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1)",
        padding: "32px",
        maxWidth: "28rem",
        margin: "0 auto",
      }}
    >
      <div
        className="text-gray-500 text-lg mb-2"
        style={{ color: "#6b7280", fontSize: "1.125rem", marginBottom: "8px" }}
      >
        Chưa có tin tức nào
      </div>
      <p className="text-gray-400" style={{ color: "#9ca3af" }}>
        Hãy quay lại sau để xem các tin tức mới nhất
      </p>
    </div>
  </motion.div>
);

export default NewsEmpty;
