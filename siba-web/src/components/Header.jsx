import React, { useState, useEffect } from "react";
import API_BASE_URL from "../api";

const Header = ({
  onNavigate,
  cartItems = [],
  onSearch,
  userRegion = "north",
  onSetRegion,
}) => {
  // Thêm state để quản lý ẩn hiện Mega Menu
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [menuItems, setMenuItems] = useState([]);

  // Lấy dữ liệu từ database khi component mount
  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/menu`);
      const data = await response.json();
      setMenuItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching menu items:", err);
    }
  };

  // Nhóm menu items theo category
  const categoryMap = {
    food: "Cơm & Mì",
    drink: "Đồ Uống",
    dessert: "Tráng Miệng",
    combo: "Combo",
  };

  const menuCategories = Object.keys(categoryMap)
    .map((cat) => ({
      title: categoryMap[cat],
      items: menuItems
        .filter((item) => item.category === cat)
        .map((item) => item.name),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <header
      className="fixed top-0 left-0 w-full bg-white z-[100] shadow-sm py-3 border-b border-gray-100"
      onMouseLeave={() => setIsMegaMenuOpen(false)} // Tự đóng khi di chuột ra khỏi header
    >
      <div className="max-w-[1440px] mx-auto px-6 flex flex-row items-center justify-between">
        {/* LOGO - Click để về Trang chủ */}
        <div
          className="flex-shrink-0 flex items-center justify-center overflow-visible cursor-pointer"
          onClick={() => onNavigate("home")}
        >
          <img
            src="/logo.png"
            alt="Siba Logo"
            className="w-[180px] md:w-[100px] h-auto object-contain transform scale-125 origin-left"
          />
        </div>

        {/* MENU CHÍNH */}
        <nav className="hidden lg:flex flex-row items-center gap-8 text-[15px] font-bold text-[#4A1D1D]">
          <button
            onClick={() => onNavigate("home")}
            className="hover:text-red-600 transition-colors uppercase font-bold"
          >
            Trang chủ
          </button>

          {/* THỰC ĐƠN DROPDOWN */}
          <div className="relative group z-50 py-4">
            <button className="flex items-center gap-1 hover:text-red-600 transition-colors uppercase font-bold">
              Thực Đơn
              <i className="fas fa-chevron-down text-xs ml-1 group-hover:rotate-180 transition-transform"></i>
            </button>
            <div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-lg py-2 border border-gray-100 hidden group-hover:block overflow-hidden animate-fadeIn">
              <div
                onClick={() => onNavigate("north-menu")}
                className="px-4 py-3 text-sm cursor-pointer hover:bg-red-50 hover:text-red-600 font-bold border-b border-gray-50 flex items-center justify-between"
              >
                Miền Bắc
                <i className="fas fa-arrow-right text-xs opacity-0 group-hover/item:opacity-100"></i>
              </div>
              <div
                onClick={() => onNavigate("central-menu")}
                className="px-4 py-3 text-sm cursor-pointer hover:bg-yellow-50 hover:text-yellow-600 font-bold border-b border-gray-50 flex items-center justify-between"
              >
                Miền Trung
              </div>
              <div
                onClick={() => onNavigate("south-menu")}
                className="px-4 py-3 text-sm cursor-pointer hover:bg-blue-50 hover:text-blue-600 font-bold flex items-center justify-between"
              >
                Miền Nam
              </div>
            </div>
          </div>

          {/* BLOG/TIN TỨC */}
          <button
            onClick={() => onNavigate("news")}
            className="hover:text-red-600 transition-colors uppercase"
          >
            Tin tức
          </button>

          {/* GIỚI THIỆU */}
          <button
            onClick={() => onNavigate("about")}
            className="hover:text-red-600 transition-colors uppercase"
          >
            Giới thiệu
          </button>

          {/* HỆ THỐNG CỬA HÀNG */}
          <button
            onClick={() => onNavigate("stores")}
            className="hover:text-red-600 transition-colors uppercase text-left"
          >
            Hệ Thống Cửa Hàng
          </button>

          {/* LIÊN HỆ */}
          <button
            onClick={() => onNavigate("contact")}
            className="hover:text-red-600 transition-colors uppercase"
          >
            Liên hệ
          </button>
        </nav>

        {/* CỤM ACTIONS (Search, User, Cart) */}
        <div className="flex flex-row items-center gap-5">
          {/* Icons bổ trợ */}
          <div className="flex flex-row items-center gap-5 text-gray-500 text-lg">
            <div className="relative group">
              <input
                type="text"
                placeholder="Tìm món ăn..."
                className="pl-8 pr-4 py-1 rounded-full border border-gray-200 focus:outline-none focus:border-red-500 w-32 focus:w-64 transition-all text-sm"
                onChange={(e) => onSearch && onSearch(e.target.value)}
              />
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
            </div>

            {/* Logic hiển thị User */}
            {(() => {
              const customer = JSON.parse(
                localStorage.getItem("customer") || "null",
              );
              return customer ? (
                <div className="relative group cursor-pointer flex items-center gap-2">
                  <span className="text-sm font-bold text-[#4A1D1D] hidden md:block">
                    Chào, {customer.name.split(" ").pop()}
                  </span>
                  <i className="fa-regular fa-user text-red-600"></i>

                  {/* Dropdown Menu User */}
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-xl rounded-lg py-2 border border-gray-100 hidden group-hover:block z-50 animate-fadeIn">
                    <div className="px-4 py-2 border-b border-gray-100 text-sm font-bold text-[#4A1D1D]">
                      {customer.name}
                    </div>
                    <button
                      onClick={() => onNavigate("customer/history")}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 text-sm font-bold flex items-center gap-2"
                    >
                      <i className="fas fa-history text-gray-400"></i> Lịch sử
                      đơn hàng
                    </button>
                    <button
                      onClick={() => {
                        localStorage.removeItem("token");
                        localStorage.removeItem("customer");
                        window.location.reload();
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600 text-sm font-bold"
                    >
                      Đăng xuất
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className="flex items-center gap-2 cursor-pointer hover:text-red-600 transition-colors"
                  onClick={() => onNavigate("customer/login")}
                >
                  <i className="fa-regular fa-user"></i>
                  <span className="text-xs font-bold uppercase hidden md:block">
                    Đăng nhập
                  </span>
                </div>
              );
            })()}
          </div>

          {/* Giỏ hàng */}
          <div
            className="flex flex-row items-center gap-2 cursor-pointer group"
            onClick={() => onNavigate("cart")}
          >
            <div className="relative">
              <i className="fa-solid fa-basket-shopping text-2xl text-gray-700 group-hover:text-red-600 transition-colors"></i>
              <span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
                {cartItems.length}
              </span>
            </div>
            <span className="text-[14px] font-bold text-gray-700 hidden sm:block group-hover:text-red-600 transition-colors">
              Giỏ hàng
            </span>
          </div>
        </div>
      </div>

      {/* --- PHẦN MEGA MENU ĐƯỢC THÊM MỚI --- */}
      {isMegaMenuOpen && (
        <div
          className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl z-[90] animate-fadeIn"
          onMouseEnter={() => setIsMegaMenuOpen(true)}
        >
          <div className="max-w-[1440px] mx-auto px-10 py-8">
            <div className="grid grid-cols-4 gap-x-8 gap-y-10">
              {menuCategories.map((cat, index) => (
                <div key={index} className="flex flex-col">
                  <h3 className="font-bold text-[#4A1D1D] text-[16px] mb-3 hover:text-red-600 cursor-pointer">
                    {cat.title}
                  </h3>
                  <ul className="space-y-2">
                    {cat.items.map((item, i) => (
                      <li
                        key={i}
                        onClick={() => {
                          setIsMegaMenuOpen(false);
                          onNavigate("south-menu");
                        }}
                        className="text-gray-600 text-[14px] hover:text-red-600 cursor-pointer flex items-center before:content-['•'] before:mr-2 before:text-gray-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
