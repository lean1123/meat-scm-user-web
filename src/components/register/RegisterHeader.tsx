import React from "react";
import { motion } from "framer-motion";

const RegisterHeader: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2, duration: 0.5 }}
    className="text-center"
    style={{ marginBottom: "32px" }}
  >
    <h2
      className="text-3xl font-bold text-green-600 mb-2"
      style={{ color: "#059669", fontSize: "1.875rem", fontWeight: "700" }}
    >
      Đăng ký
    </h2>
    <p className="text-gray-600" style={{ color: "#6b7280" }}>
      Tạo tài khoản mới để bắt đầu
    </p>
  </motion.div>
);

export default RegisterHeader;
