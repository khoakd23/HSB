import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "./App";
// Clean up imports - Use pages/AdminLogin as standard
import AdminLogin from "./pages/AdminLogin";

// Admin Components
import AdminLayout from "./components/admin/AdminLayout";
import AdminHome from "./components/admin/AdminHome";
import AdminOrders from "./components/admin/AdminOrders";
import AdminProducts from "./components/admin/AdminProducts";
import AdminPromos from "./components/admin/AdminPromos";
import AdminStores from "./components/admin/AdminStores";
import AdminCustomers from "./components/admin/AdminCustomers";
import AdminNews from "./components/admin/AdminNews";
import AdminWarehouse from "./components/admin/AdminWarehouse";
import AdminFlashSale from "./components/admin/AdminFlashSale";
import AdminFeedback from "./components/admin/AdminFeedback";
import AdminBanners from "./components/admin/AdminBanners";
import CashierDashboard from "./components/admin/CashierDashboard";
import KitchenDashboard from "./components/admin/KitchenDashboard";

import CustomerLogin from "./components/CustomerLogin";
import CustomerRegister from "./components/CustomerRegister";
import OrderHistory from "./components/OrderHistory";

// Protected Route Wrapper
const AdminProtected = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/admin-login" replace />;
  return children;
};

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<App />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Customer Auth */}
        {/* Customer Auth */}
        <Route path="/customer/login" element={<CustomerLogin />} />
        <Route path="/customer/register" element={<CustomerRegister />} />
        <Route path="/customer/history" element={<OrderHistory />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <AdminProtected>
              <AdminLayout />
            </AdminProtected>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminHome />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="promos" element={<AdminPromos />} />
          <Route path="stores" element={<AdminStores />} />
          <Route path="users" element={<AdminCustomers />} />
          <Route path="news" element={<AdminNews />} />
          <Route path="banners" element={<AdminBanners />} />
          <Route path="flash-sale" element={<AdminFlashSale />} />
          <Route path="warehouse" element={<AdminWarehouse />} />
          <Route path="feedbacks" element={<AdminFeedback />} />
        </Route>

        {/* Role-based Dashboards */}
        <Route
          path="/cashier"
          element={
            <AdminProtected>
              <CashierDashboard />
            </AdminProtected>
          }
        />
        <Route
          path="/kitchen"
          element={
            <AdminProtected>
              <KitchenDashboard />
            </AdminProtected>
          }
        />

        {/* Redirects */}
        <Route
          path="/admin/login"
          element={<Navigate to="/admin-login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
