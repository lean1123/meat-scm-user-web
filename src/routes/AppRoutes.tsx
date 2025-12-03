import { AnimatePresence } from "framer-motion";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import NotificationsPage from "../pages/NotificationsPage";
import FacilitiesPage from "../pages/FacilitiesPage";
import UserRegistrationPage from "../pages/UserRegistrationPage";
import ProductsPage from "../pages/ProductsPage";
import ReplenishmentRequestsPage from "../pages/ReplenishmentRequestsPage";
import FacilityDetailPage from "../pages/FacilityDetailPage";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => (
  <Router>
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route
            path="/replenishment-requests"
            element={<ReplenishmentRequestsPage />}
          />
          <Route path="/user-registration" element={<UserRegistrationPage />} />
          <Route
            path="/facilities/:facilityID"
            element={<FacilityDetailPage />}
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  </Router>
);

export default AppRoutes;
