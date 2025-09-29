import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface Article {
  id: string;
  title: string;
  content: string;
  image?: string;
}

interface NewsGridProps {
  articles: Article[];
  onReadMore?: (article: Article) => void;
}

const NewsGrid: React.FC<NewsGridProps> = ({ articles, onReadMore }) => {
  const navigate = useNavigate();
  const handleReadMore = (article: Article) => {
    if (onReadMore) {
      onReadMore(article);
    } else {
      navigate(`/news/${article.id}`);
    }
  };
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "32px",
      }}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: { staggerChildren: 0.1 },
        },
      }}
    >
      {articles.map((article) => (
        <motion.div
          key={article.id}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          whileHover={{
            y: -8,
            transition: { duration: 0.2 },
          }}
        >
          <div
            className="bg-white rounded-lg shadow-lg overflow-hidden h-full"
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1)",
              overflow: "hidden",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Article Image */}
            {article.image && (
              <div
                className="relative h-48 bg-gray-200"
                style={{
                  height: "192px",
                  backgroundColor: "#e5e7eb",
                  position: "relative",
                }}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm"
                  style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    backgroundColor: "#059669",
                    color: "#fff",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Mới
                </div>
              </div>
            )}

            {/* Article Content */}
            <div
              className="p-6 flex-1 flex flex-col"
              style={{
                padding: "24px",
                flex: "1",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h3
                className="text-xl font-bold text-gray-800 mb-3 line-clamp-2"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  color: "#1f2937",
                  marginBottom: "12px",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {article.title}
              </h3>

              <p
                className="text-gray-600 flex-1 line-clamp-3"
                style={{
                  color: "#6b7280",
                  flex: "1",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  lineHeight: "1.5",
                }}
              >
                {article.content}
              </p>

              <div
                className="mt-4 pt-4 border-t border-gray-100"
                style={{
                  marginTop: "16px",
                  paddingTop: "16px",
                  borderTop: "1px solid #f3f4f6",
                }}
              >
                <motion.button
                  className="text-green-600 font-medium hover:text-green-700"
                  style={{
                    color: "#059669",
                    fontWeight: "500",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => handleReadMore(article)}
                >
                  Đọc thêm →
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default NewsGrid;
