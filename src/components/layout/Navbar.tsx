import React, { useState } from "react";
import { logout } from "../../features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import LogoSection from "./LogoSection";
import NavLinks from "./NavLinks";
import SearchBox from "./SearchBox";

const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  return (
    <nav
      className="sticky top-0 z-50 w-full bg-[#0B1B3F] shadow-md"
      style={{ boxShadow: "0 10px 25px -3px rgba(0,0,0,0.1)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <LogoSection />

          {/* Center: Search */}
          <div className="flex-1 px-4">
            <SearchBox
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearchSubmit}
            />
          </div>

          {/* Right: User menu */}
          <NavLinks user={user} onLogout={handleLogout} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
