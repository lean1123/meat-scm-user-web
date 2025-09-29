import { AnimatePresence } from "framer-motion";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import NewsDetail from "../components/news/NewsDetail";
import LoginPage from "../pages/LoginPage";
import NewsPage from "../pages/NewsPage";
import NotificationsPage from "../pages/NotificationsPage";
import QRScannerPage from "../pages/QRScannerPage";
import RegisterPage from "../pages/RegisterPage";
import TraceabilityPage from "../pages/TraceabilityPage";
import ProtectedRoute from "./ProtectedRoute";
import HomePage from "../pages/HomePage";

const AppRoutes = () => (
  <Router>
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/scan-qr" element={<QRScannerPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route path="/traceability" element={<TraceabilityPage />} />
          <Route path="news/:id" element={<NewsDetail />} />
        </Route>
      </Routes>
    </AnimatePresence>
  </Router>
);

export default AppRoutes;
