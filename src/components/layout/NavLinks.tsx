import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import NotificationBell from "../specific/nav/NotificationBell";

interface UserLike {
  name?: string;
  fullName?: string;
  username?: string;
  email?: string;
}

interface NavLinksProps {
  user: UserLike | null;
  onLogout: () => void;
}

const getDisplayName = (user: UserLike | null): string => {
  if (!user) return "";
  return (
    user.name || user.fullName || user.username || user.email || "Người dùng"
  );
};

const NavLinks: React.FC<NavLinksProps> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const displayName = getDisplayName(user);
  const avatarInitial = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center gap-8">
      <NotificationBell />

      {user ? (
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 focus:outline-none hover:opacity-90 transition"
          >
            <div className="h-9 w-9 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold border-2 border-transparent hover:border-green-200 transition">
              {avatarInitial}
            </div>
            <div className="flex flex-col items-start">
              <span className="text-white text-sm font-medium leading-tight">
                {displayName}
              </span>
              <span className="text-green-200 text-xs">Đã đăng nhập</span>
            </div>
            <svg
              className={`w-4 h-4 text-white transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5 animation-fade-in">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 font-medium"
              >
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-white font-semibold text-sm hover:text-green-100"
          >
            Đăng nhập
          </Link>
          <Link
            to="/register"
            className="text-white font-semibold text-sm hover:text-green-100"
          >
            Đăng ký
          </Link>
        </div>
      )}
    </div>
  );
};

export default NavLinks;
