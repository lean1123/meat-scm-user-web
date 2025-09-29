import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer.tsx";
import Navbar from "./Navbar.tsx";
import ScrollButton from "../home/ScrollButton.tsx";

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
        <ScrollButton />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
