import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { getProfile, loginUser } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

interface LoginFormInputs {
  email: string;
  password: string;
}

const LoginForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>();
  const auth = useAppSelector((state) => state.auth);

  const onSubmit = async (data: LoginFormInputs) => {
    await dispatch(loginUser(data));
    await dispatch(getProfile());
    navigate("/");
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-lg shadow-xl"
      style={{
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        padding: "32px",
        marginBottom: "32px",
      }}
      whileHover={{
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
        transition: { duration: 0.2 },
      }}
    >
      {/* Email Input */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <input
          {...register("email", { required: "Email là bắt buộc" })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          placeholder="Email"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "16px",
            marginBottom: "8px",
          }}
        />
        {errors.email && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-500 text-sm mt-1 block"
            style={{
              color: "#ef4444",
              fontSize: "14px",
              marginTop: "4px",
              marginBottom: "8px",
            }}
          >
            {errors.email.message}
          </motion.span>
        )}
      </motion.div>

      {/* Password Input */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <input
          type="password"
          {...register("password", { required: "Mật khẩu là bắt buộc" })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          placeholder="Mật khẩu"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        />
        {errors.password && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-500 text-sm mt-1 block"
            style={{
              color: "#ef4444",
              fontSize: "14px",
              marginTop: "4px",
            }}
          >
            {errors.password.message}
          </motion.span>
        )}
      </motion.div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-lg mt-8"
        style={{
          width: "100%",
          backgroundColor: "#059669",
          color: "#fff",
          padding: "12px",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "600",
          marginTop: "32px",
          marginBottom: "16px",
          border: "none",
          cursor: auth.status === "loading" ? "not-allowed" : "pointer",
          opacity: auth.status === "loading" ? 0.7 : 1,
        }}
        whileHover={{
          scale: auth.status === "loading" ? 1 : 1.02,
          backgroundColor: auth.status === "loading" ? "#059669" : "#047857",
        }}
        whileTap={{ scale: auth.status === "loading" ? 1 : 0.98 }}
        disabled={auth.status === "loading"}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        {auth.status === "loading" ? "Đang xử lý..." : "Đăng nhập"}
      </motion.button>

      {/* Error Message */}
      {auth.status === "failed" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mt-4"
        >
          <span
            className="text-red-500 text-sm"
            style={{ color: "#ef4444", fontSize: "14px" }}
          >
            {auth.error}
          </span>
        </motion.div>
      )}

      {/* Register Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-center mt-6"
      >
        <p className="text-gray-600" style={{ color: "#6b7280" }}>
          Chưa có tài khoản?{" "}
          <a
            href="/register"
            className="text-green-600 hover:text-green-700 font-medium"
            style={{
              color: "#059669",
              fontWeight: "500",
              textDecoration: "none",
            }}
          >
            Đăng ký ngay
          </a>
        </p>
      </motion.div>
    </motion.form>
  );
};

export default LoginForm;
