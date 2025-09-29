import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const ScrollButton: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    if (isScrolled) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Trang home: scroll xuống 1 màn hình, trang khác: scroll xuống 500px
      const scrollDistance = isHome ? window.innerHeight : 500;
      window.scrollTo({ top: scrollDistance, behavior: "smooth" });
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      animate={{
        x: isScrolled ? 0 : isHome ? "-47%" : 0,
        right: isScrolled ? "2rem" : isHome ? "45%" : "2rem",
        bottom: "2rem",
      }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed z-50 p-3 rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
      style={{
        opacity: 1,
      }}
    >
      {isScrolled ? <ArrowUp size={24} /> : <ArrowDown size={24} />}
    </motion.button>
  );
};

export default ScrollButton;
