import React from "react";
import { motion } from "framer-motion";

const NewsHeader: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: -30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-center mb-12"
    style={{ marginBottom: "48px" }}
  >
    <h1
      className="text-4xl font-bold text-gray-800 mb-4"
      style={{
        fontSize: "2.25rem",
        fontWeight: "700",
        color: "#1f2937",
        marginBottom: "16px",
      }}
    >
      Tin tức mới nhất
    </h1>
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: "80px" }}
      transition={{ delay: 0.3, duration: 0.8 }}
      style={{
        height: "4px",
        backgroundColor: "#059669",
        margin: "0 auto",
        borderRadius: "2px",
      }}
    />
    <p
      className="text-gray-600 mt-4 text-lg"
      style={{
        color: "#6b7280",
        marginTop: "16px",
        fontSize: "1.125rem",
      }}
    >
      Cập nhật thông tin mới nhất về chuỗi cung ứng thịt
    </p>
  </motion.div>
);

export default NewsHeader;
