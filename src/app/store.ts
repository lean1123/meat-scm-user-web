import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import newsReducer from "../features/news/newsSlice";
import notificationsReducer from "../features/notifications/notificationsSlice";
import facilitiesReducer from "../features/facilities/facilitiesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    news: newsReducer,
    notifications: notificationsReducer,
    facilities: facilitiesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
