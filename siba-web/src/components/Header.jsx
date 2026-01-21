import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white z-[100] shadow-sm py-3 border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6 flex flex-row items-center justify-between">
        
        {/* LOGO - Đã tinh chỉnh cho ảnh 512x512 */}
        <div className="flex-shrink-0 flex items-center justify-center overflow-visible">
          <img 
            src="src/assets/logo.png" 
            alt="Siba Logo" 
            className="w-[180px] md:w-[100px] h-auto object-contain transform scale-125 origin-left" 
          />
        </div>

        {/* MENU CHÍNH - Giữ nguyên hàng ngang chuẩn */}
        <nav className="hidden lg:flex flex-row items-center gap-8 text-[15px] font-bold text-[#4A1D1D]">
          <a href="#" className="hover:text-red-600">Trang chủ</a>
          <div className="flex flex-row items-center gap-1.5 cursor-pointer hover:text-red-600">
            Thực Đơn <i className="fa-solid fa-chevron-down text-[10px] mt-1"></i>
          </div>
          <a href="#" className="hover:text-red-600">Blog</a>
          <a href="#" className="hover:text-red-600">Giới thiệu</a>
          <a href="#" className="hover:text-red-600">Hệ Thống Cửa Hàng</a>
          <a href="#" className="hover:text-red-600">Liên hệ</a>
        </nav>

        {/* CỤM ACTIONS */}
        <div className="flex flex-row items-center gap-5">
          {/* Nút LIVE */}
          <div className="flex flex-row items-center gap-2 border border-red-500 rounded-lg px-3 py-1 cursor-pointer">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            <span className="text-red-600 text-[12px] font-bold">LIVE</span>
          </div>

          {/* Icons */}
          <div className="flex flex-row items-center gap-5 text-gray-500 text-lg">
            <i className="fa-solid fa-magnifying-glass cursor-pointer hover:text-red-600"></i>
            <i className="fa-regular fa-user cursor-pointer hover:text-red-600"></i>
          </div>

          {/* Giỏ hàng */}
          <div className="flex flex-row items-center gap-2 cursor-pointer group">
            <div className="relative">
              <i className="fa-solid fa-basket-shopping text-2xl text-gray-700"></i>
              <span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
                0
              </span>
            </div>
            <span className="text-[14px] font-bold text-gray-700 hidden sm:block">Giỏ hàng</span>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;