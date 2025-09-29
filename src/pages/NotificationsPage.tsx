import React, { useEffect } from "react";
import { fetchNotifications } from "../features/notifications/notificationsSlice";
import { useAppDispatch, useAppSelector } from "../hooks/redux";

const NotificationsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { notifications, status, error } = useAppSelector(
    (state) => state.notifications
  );

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Thông báo</h2>
      {status === "loading" && <div>Đang tải...</div>}
      {status === "failed" && <div className="text-red-500">{error}</div>}
      <ul className="space-y-4">
        {notifications.map((n) => (
          <li
            key={n.id}
            className={`p-4 rounded shadow ${
              n.read ? "bg-gray-100" : "bg-blue-100"
            }`}
          >
            {n.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationsPage;
