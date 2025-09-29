import React from "react";
import { motion } from "framer-motion";

const mockNewsDetail = {
  id: "1",
  title: "Thịt sạch lên kệ siêu thị An Toàn",
  content:
    "Sản phẩm thịt ba rọi sạch đã được kiểm định và lên kệ tại siêu thị An Toàn từ ngày 20/8/2025. Đảm bảo nguồn gốc rõ ràng, an toàn thực phẩm cho người tiêu dùng. Quy trình kiểm tra nghiêm ngặt từ nông trại đến bàn ăn giúp khách hàng yên tâm lựa chọn sản phẩm.",
  image:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  publishedAt: "2025-08-20",
  author: "Admin Meat SCM",
};

const NewsDetail: React.FC = () => {
  const news = mockNewsDetail;
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-50"
      style={{
        minHeight: "100vh",
        background: "#f9fafb",
        padding: "32px 16px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-white rounded-xl shadow-lg p-8"
        style={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1)",
          padding: "32px",
        }}
      >
        {news.image && (
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-64 object-cover rounded-lg mb-6"
            style={{
              width: "100%",
              height: "256px",
              objectFit: "cover",
              borderRadius: "12px",
              marginBottom: "24px",
            }}
          />
        )}
        <h1
          className="text-3xl font-bold text-gray-800 mb-4"
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            color: "#1f2937",
            marginBottom: "16px",
          }}
        >
          {news.title}
        </h1>
        <div
          className="flex items-center mb-4"
          style={{ marginBottom: "16px" }}
        >
          <span className="text-sm text-gray-500 mr-4">{news.author}</span>
          <span className="text-sm text-gray-400">{news.publishedAt}</span>
        </div>
        <p
          className="text-lg text-gray-700 leading-relaxed"
          style={{ color: "#374151", fontSize: "1.125rem", lineHeight: 1.7 }}
        >
          {news.content}
        </p>
      </motion.div>
    </div>
  );
};

export default NewsDetail;
