import React from "react";

interface BenefitItemProps {
  icon: string;
  title: string;
  description: string;
}

const BenefitItem: React.FC<BenefitItemProps> = ({
  icon,
  title,
  description,
}) => {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
      <div
        style={{
          backgroundColor: "#facc15",
          borderRadius: "50%",
          padding: "0.5rem",
          flexShrink: 0,
          marginTop: "0.25rem",
        }}
      >
        <span
          style={{
            color: "#166534",
            fontWeight: "bold",
            fontSize: icon === "30%" ? "0.875rem" : "0.75rem",
          }}
          className="animate-pulse duration-1000"
        >
          {icon}
        </span>
      </div>
      <div>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: "600",
            marginBottom: "0.25rem",
          }}
          className="text-green-600 drop-shadow"
        >
          {title}
        </h3>
        <p className="text-green-500">{description}</p>
      </div>
    </div>
  );
};

export default BenefitItem;
