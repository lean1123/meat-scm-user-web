import React from "react";
import NewsHeader from "../components/news/NewsHeader";
import NewsGrid from "../components/news/NewsGrid";
import NewsEmpty from "../components/news/NewsEmpty";

const mockArticles = [
  {
    id: "1",
    title: "Thịt sạch lên kệ siêu thị An Toàn",
    content:
      "Sản phẩm thịt ba rọi sạch đã được kiểm định và lên kệ tại siêu thị An Toàn từ ngày 20/8/2025. Đảm bảo nguồn gốc rõ ràng, an toàn thực phẩm cho người tiêu dùng.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "2",
    title: "Chuỗi cung ứng thịt đạt chuẩn quốc tế",
    content:
      "Hệ thống truy xuất nguồn gốc thịt của chúng tôi đã đạt chứng nhận quốc tế, giúp sản phẩm dễ dàng xuất khẩu sang các thị trường khó tính.",
    image:
      "https://theme.hstatic.net/200000944109/1001376615/14/share_fb_home.png?v=194",
  },
  {
    id: "3",
    title: "Nông trại Xanh mở rộng quy mô",
    content:
      "Nông trại Xanh vừa mở rộng thêm 5ha diện tích nuôi heo sạch, tăng sản lượng cung ứng cho các nhà máy chế biến trong chuỗi.",
    image:
      "https://platform.vox.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/19915693/GettyImages_1197632588.jpg?quality=90&strip=all&crop=0,0,100,100",
  },
];

const NewsPage: React.FC = () => {
  const articles = mockArticles;
  const status = "succeeded";

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
        minHeight: "100vh",
        padding: "32px 16px",
      }}
    >
      <div
        className="max-w-7xl mx-auto"
        style={{ maxWidth: "80rem", margin: "0 auto" }}
      >
        {/* Header Section */}
        <NewsHeader />
        <NewsGrid articles={articles} />

        {/* Empty State */}
        {status === "succeeded" && articles.length === 0 && <NewsEmpty />}
      </div>
    </div>
  );
};

export default NewsPage;
