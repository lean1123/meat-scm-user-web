import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTASection: React.FC = () => (
  <section
    className="py-20 bg-gray-50"
    style={{ backgroundColor: "#f9fafb", padding: "80px 0" }}
  >
    <div className="container mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2
          className="text-4xl font-bold text-green-600"
          style={{
            color: "#059669",
            fontSize: "clamp(2rem, 4vw, 2.5rem)",
            marginBottom: "24px",
          }}
        >
          Bạn có muốn kể câu chuyện sản phẩm của mình với khách hàng?
        </h2>
        <p
          className="text-xl text-gray-600 mx-auto leading-relaxed"
          style={{ color: "#6b7280", lineHeight: 1.6, marginBottom: "24px" }}
        >
          Đằng sau mỗi sản phẩm thịt là một câu chuyện. Khách hàng, người tiêu
          dùng rất muốn lắng nghe câu chuyện của sản phẩm. Điều đó giúp họ tin
          tưởng hơn sản phẩm, quyết định chọn mua nhanh hơn và sản phẩm với câu
          chuyện mà bạn kể sẽ được ghi nhớ lâu hơn.
        </p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ display: "inline-block" }}
        >
          <Link
            to="/register"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            style={{
              backgroundColor: "#059669",
              color: "#fff",
              padding: "16px 32px",
              borderRadius: "8px",
              textDecoration: "none",
              display: "inline-block",
              fontWeight: "600",
              fontSize: "1.125rem",
            }}
          >
            Tìm Hiểu Thêm
          </Link>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
