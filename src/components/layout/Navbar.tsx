import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import LogoSection from "./LogoSection";
import NavLinks from "./NavLinks";
import SearchBox from "./SearchBox";

const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [searchQuery, setSearchQuery] = useState("");

  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  return (
    <>
      <nav
        className={
          isHome
            ? "shadow-lg w-full h-screen relative"
            : "bg-green-200 shadow-lg"
        }
        style={{
          backgroundColor: isHome ? undefined : "#059669",
          backgroundImage: isHome
            ? "linear-gradient(rgba(5,150,105,0.6), rgba(255,255,255,0.2)), url('https://images.pexels.com/photos/96715/pexels-photo-96715.jpeg')"
            : undefined,
          backgroundSize: isHome ? "cover" : undefined,
          backgroundPosition: isHome ? "center" : undefined,
          boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1)",
          position: isHome ? "relative" : "sticky",
          top: isHome ? undefined : 0,
          zIndex: 50,
        }}
      >
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 16px" }}
        >
          <div
            className="flex justify-between items-center h-16"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: "64px",
            }}
          >
            <LogoSection />
            <SearchBox
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearchSubmit}
            />
            <NavLinks user={user} onLogout={handleLogout} />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
