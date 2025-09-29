import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const LogoSection: React.FC = () => (
  <motion.div
    className="flex items-center"
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.2 }}
    style={{ display: "flex", alignItems: "center" }}
  >
    <Link
      to="/"
      className="text-xl font-bold text-white"
      style={{
        color: "#fff",
        fontSize: "1.5rem",
        fontWeight: "700",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <img
        src="/vor-logo-Photoroom.png"
        alt="VOR"
        style={{ width: "180px", height: "90px", objectFit: "contain" }}
      />
    </Link>
  </motion.div>
);

export default LogoSection;
