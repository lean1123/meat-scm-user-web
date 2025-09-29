import React from "react";
import BenefitItem from "./BenefitItem";

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: "30%",
      title: "Giảm 30%",
      description: "khi mua từ 2 gói trở lên",
    },
    {
      icon: "free",
      title: "Miễn phí 100% tem lô hàng",
      description: "trong quá trình khởi tạo và thu hoạch",
    },
    {
      icon: "free",
      title: "Miễn phí thiết kế tem và in ấn tem, nhãn",
      description: "với chi phí rẻ",
    },
    {
      icon: "free",
      title: "Miễn phí cấp giấy chứng nhận",
      description: "thực hiện theo tiêu chuẩn TXNG từ iCheck",
    },
  ];

  return (
    <div
      style={{ color: "white", padding: "64px 100px" }}
      className="font-mono"
    >
      <h2
        className="text-green-600 drop-shadow font-bold"
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          marginBottom: "2rem",
        }}
      >
        Ưu Đãi Đặc Biệt Khi Hợp Tác Với iCheck
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {benefits.map((benefit, index) => (
          <BenefitItem
            key={index}
            icon={benefit.icon}
            title={benefit.title}
            description={benefit.description}
          />
        ))}
      </div>
    </div>
  );
};

export default BenefitsSection;
