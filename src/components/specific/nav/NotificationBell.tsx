import { useState } from "react";
import { useAppSelector } from "../../../hooks/redux";
import { AnimatePresence, motion } from "framer-motion";

const NotificationBell: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const notifications = useAppSelector(
    (state) => state.notifications.notifications
  );
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative" style={{ position: "relative" }}>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-white hover:text-green-100 flex items-center"
        style={{
          position: "relative",
          padding: "8px",
          color: "#fff",
          backgroundColor: "transparent",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          borderRadius: "6px",
        }}
        whileHover={{
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          scale: 1.05,
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <motion.svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          style={{ width: "24px", height: "24px" }}
          animate={
            unreadCount > 0
              ? {
                  rotate: [0, 10, -10, 10, 0],
                  transition: {
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  },
                }
              : {}
          }
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </motion.svg>
        {unreadCount > 0 && (
          <motion.span
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
            style={{
              position: "absolute",
              top: "-4px",
              right: "-4px",
              backgroundColor: "#ef4444",
              color: "#fff",
              fontSize: "12px",
              borderRadius: "50%",
              height: "20px",
              width: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {unreadCount}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50"
            style={{
              position: "absolute",
              right: "0",
              marginTop: "8px",
              width: "320px",
              backgroundColor: "#fff",
              borderRadius: "12px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              border: "1px solid #e5e7eb",
              zIndex: 50,
            }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="p-4 border-b"
              style={{
                padding: "16px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <h3
                className="font-semibold text-gray-800"
                style={{
                  fontWeight: "600",
                  color: "#1f2937",
                  fontSize: "16px",
                }}
              >
                Thông báo
              </h3>
            </div>
            <div
              className="max-h-64 overflow-y-auto"
              style={{
                maxHeight: "256px",
                overflowY: "auto",
              }}
            >
              {notifications.length > 0 ? (
                notifications.slice(0, 5).map((notification) => (
                  <motion.div
                    key={notification.id}
                    className={`p-3 border-b hover:bg-gray-50 ${
                      !notification.read ? "bg-blue-50" : ""
                    }`}
                    style={{
                      padding: "12px",
                      borderBottom: "1px solid #f3f4f6",
                      backgroundColor: !notification.read
                        ? "#eff6ff"
                        : "transparent",
                      cursor: "pointer",
                    }}
                    whileHover={{
                      backgroundColor: "#f9fafb",
                      transition: { duration: 0.2 },
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <p
                      className="text-sm text-gray-700"
                      style={{
                        fontSize: "14px",
                        color: "#374151",
                        lineHeight: "1.5",
                      }}
                    >
                      {notification.message}
                    </p>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="p-6 text-center"
                  style={{
                    padding: "24px",
                    textAlign: "center",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p
                    className="text-gray-500"
                    style={{
                      color: "#6b7280",
                      fontSize: "14px",
                    }}
                  >
                    Không có thông báo nào
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
