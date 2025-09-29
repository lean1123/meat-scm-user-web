import React from "react";
import { motion } from "framer-motion";
import LoginHeader from "../components/login/LoginHeader";
import LoginForm from "../components/login/LoginForm";

const LoginPage: React.FC = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
        minHeight: "100vh",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <LoginHeader />
        <LoginForm />
      </motion.div>
    </div>
  );
};

export default LoginPage;
