import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { registerUser } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const RegisterForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormInputs>();
  const auth = useAppSelector((state) => state.auth);

  const watchPassword = watch("password");

  const onSubmit = (data: RegisterFormInputs) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...registerData } = data;
    dispatch(registerUser(registerData));
    navigate("/news");
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        padding: "32px",
      }}
      whileHover={{
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
        transition: { duration: 0.2 },
      }}
    >
      {/* Name Input */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <input
          {...register("name", { required: "Tên là bắt buộc" })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          placeholder="Họ và tên"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "16px",
            marginBottom: "8px",
          }}
        />
        {errors.name && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-500 text-sm mt-1 block"
            style={{
              color: "#ef4444",
              fontSize: "14px",
              marginBottom: "8px",
            }}
          >
            {errors.name.message}
          </motion.span>
        )}
      </motion.div>

      {/* Email Input */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <input
          type="email"
          {...register("email", {
            required: "Email là bắt buộc",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Email không hợp lệ",
            },
          })}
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
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <input
          type="password"
          {...register("password", {
            required: "Mật khẩu là bắt buộc",
            minLength: {
              value: 6,
              message: "Mật khẩu phải có ít nhất 6 ký tự",
            },
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          placeholder="Mật khẩu"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "16px",
            marginBottom: "8px",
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
              marginBottom: "8px",
            }}
          >
            {errors.password.message}
          </motion.span>
        )}
      </motion.div>

      {/* Confirm Password Input */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <input
          type="password"
          {...register("confirmPassword", {
            required: "Xác nhận mật khẩu là bắt buộc",
            validate: (value) =>
              value === watchPassword || "Mật khẩu xác nhận không khớp",
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          placeholder="Xác nhận mật khẩu"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "16px",
            marginBottom: "8px",
          }}
        />
        {errors.confirmPassword && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-500 text-sm mt-1 block"
            style={{
              color: "#ef4444",
              fontSize: "14px",
              marginBottom: "8px",
            }}
          >
            {errors.confirmPassword.message}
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
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        {auth.status === "loading" ? "Đang xử lý..." : "Đăng ký"}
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

      {/* Login Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-center mt-6"
      >
        <p className="text-gray-600" style={{ color: "#6b7280" }}>
          Đã có tài khoản?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-green-600 hover:text-green-700 font-medium bg-transparent border-none cursor-pointer"
            style={{
              color: "#059669",
              fontWeight: "500",
              textDecoration: "none",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            Đăng nhập ngay
          </button>
        </p>
      </motion.div>
    </motion.form>
  );
};

export default RegisterForm;
