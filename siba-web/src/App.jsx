import React, { useState, useEffect } from "react";
import Header from "./components/Header";

function App() {
  // --- QUẢN LÝ BANNER CHÍNH ---
  const [currentBanner, setCurrentBanner] = useState(0);
  const totalBanners = 3;

  // --- QUẢN LÝ THỰC ĐƠN VÙNG MIỀN ---
  const [currentMenu, setCurrentMenu] = useState(0);
  const regionMenus = [
    { id: "south", img: "src/assets/banner_group_2_1.jpg" },
    { id: "north", img: "src/assets/banner_group_2_2.jpg" },
    { id: "central", img: "src/assets/banner_group_2_3.jpg" },
  ];

  const nextMenu = () => setCurrentMenu((prev) => (prev >= 1 ? 0 : prev + 1));
  const prevMenu = () => setCurrentMenu((prev) => (prev <= 0 ? 1 : prev - 1));

  // --- DATA TIN TỨC ---
  const newsList = [
    {
      id: 1,
      image: "src/assets/tintuc_1.jpeg",
      title:
        "Cơm Ngon Siba được VTV Index giới thiệu là mô hình cơm trưa văn phòng...",
      desc: "Trong chuyên mục “Sống Xanh: Nhịp sống công sở” được phát sóng trên VTV Index, Cơm Ngon Siba đã được...",
      date: "28/06/2025",
    },
    {
      id: 2,
      image: "src/assets/tintuc_2.jpg",
      title: "Cách làm thịt kho dừa thơm ngon, đậm đà chuẩn vị từ A-Z",
      desc: "Thịt kho dừa là món ăn truyền thống trong mâm cơm Việt, nổi bật với hương vị đậm đà từ thịt, ngọt béo của nước...",
      date: "19/06/2025",
    },
    {
      id: 3,
      image: "src/assets/tintuc_3.jpg",
      title: "Bí quyết làm cơm thịt rim tôm chuẩn vị - Hướng dẫn từ A-Z",
      desc: "Thịt rim tôm là món dinh dưỡng của nhiều gia đình Việt. Tôm tươi ngọt kết hợp với thịt ba chỉ béo ngậy, rim cùng...",
      date: "11/06/2025",
    },
    {
      id: 4,
      image: "src/assets/tintuc_4.jpg",
      title: "Cơm Ngon Siba – Quán cơm trưa ngon ở Bình Thạnh",
      desc: "Việc tìm một quán cơm trưa vừa ngon, giá hợp lý, lại phục vụ nhanh là nhu cầu quen thuộc của dân văn phòng, sinh...",
      date: "10/06/2025",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % totalBanners);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#fcfaf7] font-sans antialiased text-gray-800">
      <Header />

      <main className="pt-[90px] md:pt-[110px]">
        {/* --- SECTION 1: HERO BANNER --- */}
        <section className="relative w-full overflow-hidden group">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentBanner * 100}%)` }}
          >
            {[1, 2, 3].map((num, index) => (
              <div key={index} className="min-w-full">
                <img
                  src={`src/assets/home_slider_${num}.jpg`}
                  className="w-full h-auto block"
                  alt="Banner"
                />
              </div>
            ))}
          </div>
          <button
            onClick={() =>
              setCurrentBanner((prev) =>
                prev === 0 ? totalBanners - 1 : prev - 1,
              )
            }
            className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
          >
            <i className="fas fa-chevron-left text-gray-800" />
          </button>
          <button
            onClick={() =>
              setCurrentBanner((prev) => (prev + 1) % totalBanners)
            }
            className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
          >
            <i className="fas fa-chevron-right text-gray-800" />
          </button>
        </section>

        {/* --- SECTION 2: THỰC ĐƠN VÙNG MIỀN --- */}
        <section className="py-16 px-[5%] max-w-7xl mx-auto overflow-hidden">
          <div className="relative group">
            <div className="overflow-hidden rounded-[20px]">
              <div
                className="flex transition-transform duration-500 ease-in-out gap-5"
                style={{
                  transform: `translateX(calc(-${currentMenu * 50}% - ${currentMenu * 10}px))`,
                }}
              >
                {regionMenus.map((menu) => (
                  <div
                    key={menu.id}
                    className="min-w-[calc(50%-10px)] flex-shrink-0"
                  >
                    <div className="cursor-pointer overflow-hidden rounded-[20px] shadow-sm hover:shadow-xl transition-all border-4 border-white">
                      <img
                        src={menu.img}
                        className="w-full h-auto block"
                        alt="Thực đơn Siba"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={prevMenu}
              className="absolute left-[-22px] top-1/2 -translate-y-1/2 z-40 w-11 h-11 bg-white text-red-500 rounded-full shadow-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all border border-gray-50"
            >
              <i className="fas fa-chevron-left" />
            </button>
            <button
              onClick={nextMenu}
              className="absolute right-[-22px] top-1/2 -translate-y-1/2 z-40 w-11 h-11 bg-white text-red-500 rounded-full shadow-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all border border-gray-50"
            >
              <i className="fas fa-chevron-right" />
            </button>
          </div>
        </section>

        {/* --- SECTION 3: TIN TỨC --- */}
        <section className="py-16 px-[5%] max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-center text-gray-900 mb-12">
            Tin Tức
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {newsList.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer border border-gray-100 flex flex-col"
              >
                <div className="overflow-hidden h-48">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt={item.title}
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 line-clamp-2 mb-3 group-hover:text-red-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-3 mb-6 flex-1 italic">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                    <span className="text-gray-400 text-xs">
                      <i className="far fa-calendar-alt mr-2" />
                      {item.date}
                    </span>
                    <button className="text-orange-500 text-xs font-bold border border-orange-500 px-3 py-1.5 rounded hover:bg-orange-500 hover:text-white transition-all">
                      Xem chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mb-16">
            <button className="flex items-center gap-2 text-gray-900 font-bold hover:text-red-600 transition-colors">
              Xem tất cả <i className="fas fa-chevron-right text-xs" />
            </button>
          </div>
        </section>

        {/* --- SECTION 4: TIỆN ÍCH (ĐÃ CĂN GIỮA ĐỀU) --- */}
        <section className="py-14 bg-white border-t border-gray-100 px-[5%]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
            {/* Giao hàng siêu tốc */}
            <div className="flex items-center gap-4 w-fit">
              <div className="text-red-600 text-4xl flex-shrink-0">
                <i className="fas fa-truck-fast"></i>
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 text-lg leading-tight">
                  Giao hàng siêu tốc
                </h4>
                <p className="text-gray-500 text-sm mt-1">
                  Nội thành TP.HCM chỉ trong 45 phút
                </p>
              </div>
            </div>

            {/* Hỗ trợ tức thì */}
            <div className="flex items-center gap-4 w-fit">
              <div className="text-red-600 text-4xl flex-shrink-0">
                <i className="far fa-thumbs-up"></i>
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 text-lg leading-tight">
                  Hỗ trợ tức thì
                </h4>
                <p className="text-gray-500 text-sm mt-1">
                  Hỗ trợ khách hàng 24/7
                </p>
              </div>
            </div>

            {/* Deal hot bùng nổ */}
            <div className="flex items-center gap-4 w-fit">
              <div className="text-red-600 text-4xl flex-shrink-0">
                <i className="fas fa-ticket"></i>
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 text-lg leading-tight">
                  Deal hot bùng nổ
                </h4>
                <p className="text-gray-500 text-sm mt-1">
                  Giảm giá sốc mỗi ngày
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 5: ĐỒNG HÀNH CÙNG THƯƠNG HIỆU --- */}
        <section className="py-24 bg-[#fcfaf7] px-[5%] border-t border-gray-100">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-16 tracking-tight">
              Đồng Hành Cùng Thương Hiệu
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
              <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                <img
                  src="src/assets/brand_1.png"
                  alt="BAF Meat"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                <img
                  src="src/assets/brand_2.png"
                  alt="Gạo AAn"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                <img
                  src="src/assets/brand_3.png"
                  alt="Siba Food"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER SECTION --- */}
      <footer className="bg-[#fcfaf7] pt-16 pb-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-gray-800">
          {/* Cột 1: Thông tin công ty */}
          <div className="space-y-4">
            {/* Logo thương hiệu cho to ra */}
            <img
              src="src/assets/logo.png"
              alt="Cơm Ngon SIBA"
              className="w-56 md:w-30 h-auto mb-6 object-contain"
            />
            <h4 className="font-bold text-lg uppercase">
              Công ty TNHH Cơm ngon SiBa
            </h4>
            <p className="text-sm leading-relaxed text-gray-600">
              GPKD số 0318881582 cấp ngày 24 tháng 03 năm 2025 tại Sở Kế hoạch
              và Đầu tư Thành phố Hồ Chí Minh.
            </p>
            <p className="text-sm leading-relaxed text-gray-600">
              Hệ thống Cơm ngon Văn phòng - Sử dụng gạo ST25 từ Aan, Thịt Heo Ăn
              Chay BAF được nuôi trồng từ trang trại của chính mình với quy
              trình sản xuất tại Bếp trung tâm đạt chuẩn quốc tế về ATTP ISO
              22000, khép kín từ trang trại tới bàn ăn.
            </p>

            {/* Mạng xã hội với tên file ảnh chính xác */}
            <div className="pt-4">
              <p className="font-bold mb-3">Mạng xã hội</p>
              <div className="flex gap-3">
                {[
                  "facebook.png",
                  "tiktok.png",
                  "instagram.png",
                  "zalo.png",
                ].map((imgName) => (
                  <a
                    key={imgName}
                    href="#"
                    className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 hover:scale-110 transition-transform"
                  >
                    <img
                      src={`src/assets/${imgName}`}
                      alt={imgName.split(".")[0]}
                      className="w-5 h-5 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Cột 2: Thông Tin */}
          <div>
            <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
              Thông Tin
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="hover:text-red-600 cursor-pointer">
                • Hệ Thống Cửa Hàng
              </li>
              <li className="hover:text-red-600 cursor-pointer">• Liên Hệ</li>
              <li className="hover:text-red-600 cursor-pointer">
                • Giới Thiệu
              </li>
              <li className="hover:text-red-600 cursor-pointer">• Đặt Bàn</li>
              <li className="hover:text-red-600 cursor-pointer">• Tìm Kiếm</li>
            </ul>
          </div>

          {/* Cột 3: Liên Hệ & Tổng Đài */}
          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
                Liên Hệ
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span className="text-red-600">•</span>
                  Số 1A14 đường Đông Tây 1, Phường Bình Trưng, Thành phố Hồ Chí
                  Minh, Việt Nam
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">•</span>
                  Gmail: comngonsiba@gmail.com
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Tổng đài hỗ trợ</h4>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                {" "}
                {/* Cỡ chữ bằng với các chữ khác */}
                <span className="text-red-600">•</span>
                <span>1800 6263</span>
              </div>
            </div>
          </div>

          {/* Cột 4: Dịch vụ & Thanh toán */}
          <div>
            <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
              Dịch vụ
            </h4>
            <ul className="space-y-3 text-sm text-gray-600 mb-8">
              <li className="hover:text-red-600 cursor-pointer">
                • Chính Sách Bảo Mật
              </li>
              <li className="hover:text-red-600 cursor-pointer">
                • Chính Sách Đổi Trả
              </li>
              <li className="hover:text-red-600 cursor-pointer">
                • Chính Sách Kiểm Hàng
              </li>
              <li className="hover:text-red-600 cursor-pointer">
                • Chính Sách Vận Chuyển
              </li>
              <li className="hover:text-red-600 cursor-pointer">
                • Hình Thức Thanh Toán
              </li>
            </ul>

            <h4 className="font-bold text-sm uppercase mb-4 text-gray-500">
              PHƯƠNG THỨC THANH TOÁN
            </h4>
            {/* Sử dụng 1 ô ảnh duy nhất như yêu cầu */}
            <div className="w-full">
              <img
                src="src/assets/footer-trustbadge.png"
                alt="Phương thức thanh toán"
                className="max-w-[200px] h-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Bản quyền */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-center items-center gap-4">
          <p>
            © Bản quyền thuộc về{" "}
            <span className="font-bold text-gray-800">EGANY</span> | Cung cấp
            bởi <span className="font-bold text-gray-800">Haravan</span>
          </p>
          <img
            src="src/assets/logo-bct.png"
            alt="Đã thông báo Bộ Công Thương"
            className="h-10 object-contain"
          />
        </div>
      </footer>

      {/* Nút Top */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 bg-red-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
        >
          <i className="fas fa-arrow-up" />
        </button>
      </div>
    </div>
  );
}

export default App;
