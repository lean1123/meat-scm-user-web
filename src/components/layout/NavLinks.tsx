import React from "react";
import { Link } from "react-router-dom";
import NotificationBell from "../specific/nav/NotificationBell";

interface NavLinksProps {
  user: { name: string } | null;
  onLogout: () => void;
}

const NavLinks: React.FC<NavLinksProps> = ({ user, onLogout }) => {
  return (
    <div
      className="flex items-center space-x-4"
      style={{ display: "flex", alignItems: "center", gap: "32px" }}
    >
      <div>
        <Link
          to="/news"
          className="text-white font-semibold hover:text-green-100"
          style={{
            color: "#fff",
            fontWeight: "600",
            textDecoration: "none",
            fontSize: "16px",
          }}
        >
          Tin tức
        </Link>
      </div>

      <div>
        <Link
          to="/scan-qr"
          className="text-white font-semibold hover:text-green-100"
          style={{
            color: "#fff",
            fontWeight: "600",
            textDecoration: "none",
            fontSize: "16px",
          }}
        >
          Truy xuất nguồn gốc
        </Link>
      </div>

      <div>
        <NotificationBell />
      </div>

      {user ? (
        <div
          className="flex items-center space-x-4"
          style={{ display: "flex", alignItems: "center", gap: "16px" }}
        >
          <span
            className="text-white font-medium"
            style={{ color: "#fff", fontWeight: "500", fontSize: "14px" }}
          >
            Xin chào, {user.name}
          </span>
          <button
            onClick={onLogout}
            className="text-white hover:text-green-100 px-4 py-2 rounded-md border border-white/20 hover:border-white/40 transition-all font-semibold"
            style={{
              color: "#fff",
              padding: "8px 16px",
              borderRadius: "6px",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              backgroundColor: "transparent",
              fontWeight: "600",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            Đăng xuất
          </button>
        </div>
      ) : (
        <>
          <div>
            <Link
              to="/login"
              className="text-white font-semibold hover:text-green-100"
              style={{
                color: "#fff",
                fontWeight: "600",
                textDecoration: "none",
                fontSize: "16px",
              }}
            >
              Đăng nhập
            </Link>
          </div>
          <div>
            <Link
              to="/register"
              className="text-white font-semibold hover:text-green-100"
              style={{
                color: "#fff",
                fontWeight: "600",
                textDecoration: "none",
                fontSize: "16px",
              }}
            >
              Đăng ký
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default NavLinks;
