import { motion } from "framer-motion";
import React from "react";

const FeaturesSection: React.FC = () => (
  <section
    className="py-20 flex items-center justify-center"
    style={{
      backgroundImage:
        "linear-gradient(rgba(245, 245, 245, 0.8), rgba(245, 245, 245, 0.8)), url('https://cdn-media.sforum.vn/storage/app/media/mylinh/hinh-nen-powerpoint-trong-dong-hoa-sen-10.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "720px",
    }}
  >
    <div className="container mx-auto px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
        style={{
          marginBottom: "32px",
          marginRight: "16px",
          maxWidth: "440px",
          backgroundColor: "rgba(255, 255, 255, 0.4)",
          padding: "20px",
          borderRadius: "20px",
        }}
      >
        <img src="/vor-logo-Photoroom.png" width={"200px"} height={"100px"} />
        <h2 className="text-base font-mono text-justify">
          Giải pháp Truy xuất nguồn gốc thịt tươi sống của chúng tôi được thiết
          kế dành cho các doanh nghiệp mong muốn nâng cao giá trị sản phẩm và uy
          tín thương hiệu thông qua việc chuẩn hóa và minh bạch toàn bộ quá
          trình từ chăn nuôi, giết mổ, chế biến đến phân phối. Hệ thống cung cấp
          đầy đủ các tính năng như nhật ký chăn nuôi và giết mổ, nhật ký vận
          chuyển và phân phối, thông tin trang trại, lô nuôi, lô xuất chuồng
          cũng như theo dõi điều kiện bảo quản và kiểm định an toàn thực phẩm.
          Khác biệt so với các giải pháp truy xuất nguồn gốc thông thường, giải
          pháp của chúng tôi được xây dựng theo chuẩn quốc gia, kết hợp cùng
          công nghệ blockchain để đảm bảo dữ liệu minh bạch, ổn định và dễ dàng
          sử dụng. Hiện nay, hệ thống đã và đang được triển khai hợp tác với
          nhiều Sở Nông Nghiệp, các doanh nghiệp chăn nuôi – phân phối thịt và
          tập đoàn lớn trên cả nước.
        </h2>
      </motion.div>
      <div className="flex items-center justify-center">
        <img
          src="https://vissanmart.com/pub/media/201027_Vissan_catalog_Heo-quitrinh_1_Copy_.png"
          className="w-full max-h-[640px] object-cover p-5 rounded-2xl"
        />
      </div>
    </div>
  </section>
);

export default FeaturesSection;
