import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";

const AdminLayout = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    window.location.href = "/admin-login";
  };

  const navItems = [
    { path: "dashboard", label: "Bảng Điều Khiển", icon: "fa-chart-pie" },
    { path: "orders", label: "Quản Lý Đơn Hàng", icon: "fa-box-open" },
    { path: "products", label: "Quản Lý Thực Đơn", icon: "fa-utensils" },
    { path: "promos", label: "Mã Giảm Giá", icon: "fa-ticket-alt" },
    { path: "stores", label: "Chi Nhánh", icon: "fa-store" },
    { path: "users", label: "Nhân Viên", icon: "fa-users" },
    { path: "news", label: "Tin Tức", icon: "fa-newspaper" },
    { path: "banners", label: "Banner", icon: "fa-image" },
    { path: "flash-sale", label: "Flash Sale", icon: "fa-bolt" },
    { path: "warehouse", label: "Kho Hàng", icon: "fa-boxes-stacked" },
    { path: "feedbacks", label: "Ý Kiến Khách Hàng", icon: "fa-comment-dots" },
  ];

  return (
    <div className="flex h-screen bg-[#fcfaf7]">
      {/* Sidebar */}
      <div
        className={`${isSidebarOpen ? "w-64" : "w-20"} bg-[#4A1D1D] text-white transition-all duration-300 flex flex-col shadow-xl z-20`}
      >
        {/* Logo Area */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-red-900/50">
          {isSidebarOpen ? (
            <span className="font-black text-xl tracking-wider text-[#DC2626]">
              SIBA ADMIN
            </span>
          ) : (
            <span className="font-black textxl text-[#DC2626]">SB</span>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-gray-300 hover:text-white"
          >
            <i
              className={`fas ${isSidebarOpen ? "fa-align-left" : "fa-align-justify"}`}
            ></i>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center px-4 py-3 mx-2 rounded-lg transition-all
                ${
                  isActive
                    ? "bg-[#DC2626] text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              <div className="w-8 flex justify-center">
                <i className={`fas ${item.icon} text-lg`}></i>
              </div>
              {isSidebarOpen && (
                <span className="font-medium ml-2">{item.label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-red-900/50">
          <button
            onClick={handleLogout}
            className={`flex items-center w-full px-4 py-2 rounded-lg text-red-300 hover:bg-red-900/50 hover:text-red-200 transition-all ${!isSidebarOpen && "justify-center"}`}
          >
            <i className="fas fa-sign-out-alt text-lg"></i>
            {isSidebarOpen && <span className="ml-3 font-bold">Đăng Xuất</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8 z-10">
          <h2 className="font-bold text-gray-700 text-lg">
            Hệ thống quản lý chuỗi cơm văn phòng
          </h2>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold border-2 border-white shadow-inner">
              AD
            </div>
            <div className="text-sm">
              <p className="font-bold text-[#4A1D1D]">Admin User</p>
              <p className="text-xs text-green-600">● Online</p>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#fcfaf7] p-6 relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
