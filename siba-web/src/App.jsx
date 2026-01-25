import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import NewsPage from "./components/NewsPage";
import AboutPage from "./components/AboutPage";
import StoreSystem from "./components/StoreSystem";
import ContactPage from "./components/ContactPage";
import Cart from "./components/Cart";
import OrderSuccess from "./components/OrderSuccess";
import OrderTracking from "./components/OrderTracking";
import MenuSection from "./components/MenuSection";
import CashierDashboard from "./components/admin/CashierDashboard";
import KitchenDashboard from "./components/admin/KitchenDashboard";
import AdminLogin from "./pages/AdminLogin";
import HomeFlashSale from "./components/HomeFlashSale";
import AIChatBubble from "./components/AIChatBubble";
import OrderTrackingBubble from "./components/OrderTrackingBubble";
import OrderHistory from "./components/OrderHistory";
import ProductCustomizer from "./components/ProductCustomizer";
import API_BASE_URL from "./api";

function App() {
  const [customizingProduct, setCustomizingProduct] = useState(null);
  // --- QUẢN LÝ ĐIỀU HƯỚNG ---
  const [currentPage, setCurrentPage] = useState(() => {
    const path = window.location.pathname;
    if (path === "/admin/login") return "admin-login";
    if (path === "/cashier") return "cashier";
    if (path === "/kitchen") return "kitchen";
    return path.replace("/", "") || "home";
  });

  // Sync URL when page changes
  useEffect(() => {
    if (currentPage === "home") window.history.pushState(null, "", "/");
    else window.history.pushState(null, "", `/${currentPage}`);
  }, [currentPage]);

  // --- QUẢN LÝ VÙNG MIỀN ---
  const [userRegion, setUserRegion] = useState(
    () => localStorage.getItem("siba_region") || "north",
  );

  const handleSetRegion = (region) => {
    setUserRegion(region);
    localStorage.setItem("siba_region", region);
  };

  // --- QUẢN LÝ FEATURED MENU (TRANG CHỦ) ---
  const [menus, setMenus] = useState([]);
  const [loadingMenus, setLoadingMenus] = useState(true);
  const [activePromos, setActivePromos] = useState([]);

  // --- QUẢN LÝ GIỎ HÀNG ---
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("siba_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [lastOrder, setLastOrder] = useState(null);

  // --- QUẢN LÝ BANNER CHÍNH (TRANG CHỦ) ---
  const [banners, setBanners] = useState([]);
  const [currentBanner, setCurrentBanner] = useState(0);

  // --- QUẢN LÝ THỰC ĐƠN VÙNG MIỀN (TRANG CHỦ) ---
  const [currentMenu, setCurrentMenu] = useState(0);
  const regionMenus = [
    { id: "south", img: "/banner_group_2_1.jpg", page: "south-menu" },
    { id: "north", img: "/banner_group_2_2.jpg", page: "north-menu" },
    {
      id: "central",
      img: "/banner_group_2_3.jpg",
      page: "central-menu",
    },
  ];

  const nextMenu = () => setCurrentMenu((prev) => (prev >= 1 ? 0 : prev + 1));
  const prevMenu = () => setCurrentMenu((prev) => (prev <= 0 ? 1 : prev - 1));

  // --- DATA TIN TỨC ---
  // --- DATA TIN TỨC (DYNAMIC) ---
  const [newsList, setNewsList] = useState([]);

  useEffect(() => {
    const fetchLatestNews = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/news`);
        if (!res.ok) {
          const text = await res.text();
          console.error("News fetch failed", res.status, text);
          setNewsList([]);
          return;
        }
        const data = await res.json();
        // Take latest 4
        setNewsList(Array.isArray(data) ? data.slice(0, 4) : []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLatestNews();
  }, []);
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/banner/home`);
        if (!res.ok) {
          const text = await res.text();
          console.error("Banner fetch failed", res.status, text);
          setBanners([]);
          return;
        }
        const data = await res.json();
        setBanners(data);
      } catch (err) {
        console.error("Error fetching banners:", err);
      }
    };
    fetchBanners();
  }, []);
  // Tự động chạy banner trang chủ
  useEffect(() => {
    if (currentPage === "home") {
      const timer = setInterval(() => {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [currentPage]);

  // Lấy dữ liệu featured menu từ database
  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/menu`);
      const data = await response.json();
      setMenus(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching menus:", err);
    } finally {
      setLoadingMenus(false);
    }
  };

  // --- TRACK VISITS ---
  useEffect(() => {
    // Simple tracking on mount (reload = new visit for now)
    fetch(`${API_BASE_URL}/api/stats/visit`, { method: "POST" }).catch(
      console.error,
    );
  }, []);

  // --- QUẢN LÝ SEARCH ---
  const [searchTerm, setSearchTerm] = useState("");
  const filteredMenus = menus.filter((menu) => {
    // Filter by Search
    const matchSearch = menu.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    // Filter by Region
    const matchRegion = menu.region === "all" || menu.region === userRegion;

    return matchSearch && matchRegion;
  });

  // Fetch active promos
  useEffect(() => {
    const fetchPromos = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/promocode/active`);
        const data = await res.json();
        setActivePromos(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching promos:", err);
      }
    };
    fetchPromos();
  }, []);

  // Hàm thêm vào giỏ hàng
  const addToCart = (item) => {
    const newCart = [...cart];
    // Create a unique key based on item ID and customizations
    const itemKey =
      item._id +
      (item.selectedOption || "") +
      (item.selectedToppings
        ?.map((t) => t.name)
        .sort()
        .join(",") || "") +
      (item.note || "");

    const existingItem = newCart.find((c) => {
      const cKey =
        c._id +
        (c.selectedOption || "") +
        (c.selectedToppings
          ?.map((t) => t.name)
          .sort()
          .join(",") || "") +
        (c.note || "");
      return cKey === itemKey;
    });

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      newCart.push({ ...item, quantity: 1 });
    }

    setCart(newCart);
    localStorage.setItem("siba_cart", JSON.stringify(newCart));
    alert(`✓ Đã thêm "${item.name}" vào giỏ hàng!`);
  };

  // Hàm xóa khỏi giỏ hàng
  const removeFromCart = (itemId) => {
    const newCart = cart.filter((item) => item._id !== itemId);
    setCart(newCart);
    localStorage.setItem("siba_cart", JSON.stringify(newCart));
  };

  // Hàm cập nhật số lượng
  const updateCartQuantity = (index, quantity) => {
    const newCart = [...cart];
    if (newCart[index]) {
      newCart[index].quantity = quantity;
      setCart(newCart);
      localStorage.setItem("siba_cart", JSON.stringify(newCart));
    }
  };

  // Hàm cập nhật ghi chú
  const updateCartNote = (index, note) => {
    const newCart = [...cart];
    if (newCart[index]) {
      newCart[index].note = note;
      setCart(newCart);
      localStorage.setItem("siba_cart", JSON.stringify(newCart));
    }
  };

  // Hàm chuyển trang
  const handleNavigate = (page) => {
    if (page === "customer/login") {
      window.location.href = "/customer/login";
      return;
    }

    // Check for anchor link
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add import if missing
  // (Assuming I should check if OrderHistory is imported)

  return (
    <div className="min-h-screen bg-[#fcfaf7] font-sans antialiased text-gray-800">
      {currentPage !== "admin-login" && (
        <Header
          onNavigate={handleNavigate}
          cartItems={cart}
          onSearch={setSearchTerm}
          userRegion={userRegion} // Keep for compatibility but logic is moving to direct pages
          onSetRegion={handleSetRegion}
        />
      )}

      <main
        className={
          currentPage !== "admin-login" ? "pt-[90px] md:pt-[110px]" : ""
        }
      >
        {/* --- TRANG THỰC ĐƠN MIỀN BẮC --- */}
        {currentPage === "north-menu" && (
          <MenuSection region="north" addToCart={addToCart} />
        )}

        {/* --- TRANG THỰC ĐƠN MIỀN NAM --- */}
        {currentPage === "south-menu" && (
          <MenuSection region="south" addToCart={addToCart} />
        )}

        {/* --- TRANG THỰC ĐƠN MIỀN TRUNG --- */}
        {currentPage === "central-menu" && (
          <MenuSection region="central" addToCart={addToCart} />
        )}

        {/* --- TRANG CHỦ --- */}
        {currentPage === "home" && (
          <>
            <section className="relative w-full overflow-hidden group">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentBanner * 100}%)` }}
              >
                {banners.map((banner, index) => (
                  <div key={index} className="min-w-full">
                    <img
                      src={banner.localImage || banner.image}
                      className="w-full h-auto block"
                      alt={banner.title}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() =>
                  setCurrentBanner((prev) =>
                    prev === 0 ? banners.length - 1 : prev - 1,
                  )
                }
                className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
              >
                <i className="fas fa-chevron-left text-gray-800" />
              </button>
              <button
                onClick={() =>
                  setCurrentBanner((prev) => (prev + 1) % banners.length)
                }
                className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
              >
                <i className="fas fa-chevron-right text-gray-800" />
              </button>
            </section>

            {/* --- PROMO CODE SECTION --- */}
            {activePromos.length > 0 && (
              <section className="py-8 px-[5%] max-w-7xl mx-auto">
                <div className="bg-red-50 border border-red-100 rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 text-red-600 text-9xl rotate-12">
                    <i className="fas fa-ticket-alt"></i>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-[#4A1D1D] mb-6 relative z-10">
                    🧧 Mã Giảm Giá Độc Quyền
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                    {activePromos.map((promo) => (
                      <div
                        key={promo._id}
                        className="bg-white p-4 rounded-xl shadow-sm border border-red-100 flex flex-col justify-between group hover:shadow-md transition"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="bg-red-100 text-[#DC2626] font-bold px-2 py-1 rounded text-xs uppercase tracking-wide">
                              {promo.type === "shipping"
                                ? "Freeship"
                                : "Discount"}
                            </span>
                            <i className="fas fa-ticket-alt text-[#DC2626] opacity-50 group-hover:scale-110 transition"></i>
                          </div>
                          <h3 className="text-xl font-black text-[#4A1D1D] mb-1">
                            {promo.code}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {promo.type === "amount"
                              ? `Giảm ${promo.discount.toLocaleString()}₫`
                              : promo.type === "percent"
                                ? `Giảm ${promo.discount}%`
                                : "Miễn phí vận chuyển"}
                            {promo.minOrder > 0 && (
                              <span className="block text-xs text-gray-400 mt-1">
                                Đơn từ {promo.minOrder.toLocaleString()}₫
                              </span>
                            )}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(promo.code);
                            alert(`Đã sao chép mã: ${promo.code}`);
                          }}
                          className="mt-4 w-full border border-[#DC2626] text-[#DC2626] text-sm font-bold py-2 rounded-lg hover:bg-[#DC2626] hover:text-white transition"
                        >
                          Sao Chép
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* --- SHOPEE STYLE FLASH SALE --- */}
            <HomeFlashSale addToCart={addToCart} menus={menus} />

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
                        {/* THÊM onClick VÀO ĐÂY ĐỂ CHUYỂN TRANG */}
                        <div
                          onClick={() => handleNavigate(menu.page)}
                          className="cursor-pointer overflow-hidden rounded-[20px] shadow-sm hover:shadow-xl transition-all border-4 border-white active:scale-95"
                        >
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

            {/* --- MÓN ĂN NỖI BẬT TỪ DATABASE --- */}
            <section className="py-16 px-[5%] max-w-7xl mx-auto bg-gradient-to-b from-transparent to-red-50/30 rounded-2xl">
              <h2 className="text-4xl font-black text-center text-[#4A1D1D] mb-12">
                Món Ăn Nổi Bật Hôm Nay
              </h2>
              {loadingMenus ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">Đang tải dữ liệu...</p>
                </div>
              ) : menus.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredMenus.slice(0, 8).map((menu) => (
                    <div
                      key={menu._id}
                      className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all overflow-hidden group border border-gray-100 flex flex-col h-[480px]"
                    >
                      <div className="relative h-48 flex-shrink-0">
                        {menu.image ? (
                          <img
                            src={
                              menu.image.startsWith("http")
                                ? menu.image
                                : `http://localhost:3001${menu.image}`
                            }
                            alt={menu.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.nextSibling.style.display = "flex";
                            }}
                          />
                        ) : null}
                        <div
                          className={`bg-gradient-to-br from-[#DC2626] to-[#7f1d1d] h-full w-full flex items-center justify-center text-white text-6xl group-hover:scale-110 transition-transform duration-500 shadow-inner ${menu.image ? "hidden" : ""}`}
                        >
                          {menu.category === "drink" && "🥤"}
                          {menu.category === "food" && "🍚"}
                          {menu.category === "dessert" && "🍰"}
                          {menu.category === "combo" && "🍱"}
                          {!["drink", "food", "dessert", "combo"].includes(
                            menu.category,
                          ) && "🍽️"}
                        </div>
                        <span
                          className={`absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full text-white shadow-lg backdrop-blur-md border border-white/20 ${
                            menu.region === "north"
                              ? "bg-red-500/80"
                              : menu.region === "south"
                                ? "bg-blue-500/80"
                                : "bg-green-500/80"
                          }`}
                        >
                          {menu.region === "north"
                            ? "Miền Bắc"
                            : menu.region === "south"
                              ? "Miền Nam"
                              : "Toàn Quốc"}
                        </span>
                        {!menu.available && (
                          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                            <span className="bg-white/90 text-gray-900 px-4 py-2 rounded-xl font-black text-sm uppercase tracking-widest shadow-xl">
                              Hết món
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <div className="mb-auto">
                          <h3 className="text-xl font-black text-[#4A1D1D] mb-2 line-clamp-1 group-hover:text-[#DC2626] transition-colors">
                            {menu.name}
                          </h3>
                          <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed min-h-[40px] italic">
                            {menu.description ||
                              "Thưởng thức hương vị tuyệt hảo chuẩn phong cách Siba Food."}
                          </p>
                          <div className="flex justify-between items-end">
                            <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">
                                Giá bán lẻ
                              </p>
                              <p className="text-2xl font-black text-[#DC2626]">
                                {menu.price?.toLocaleString("vi-VN")}₫
                              </p>
                            </div>
                            <div
                              className={`h-8 w-8 rounded-full flex items-center justify-center shadow-sm ${menu.available ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}
                            >
                              <i
                                className={`fas ${menu.available ? "fa-check-circle" : "fa-times-circle"}`}
                              ></i>
                            </div>
                          </div>
                        </div>

                        <button
                          disabled={!menu.available}
                          onClick={() => setCustomizingProduct(menu)}
                          className={`w-full font-black py-4 mt-6 rounded-2xl transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-[0.2em] shadow-lg ${
                            menu.available
                              ? "bg-[#DC2626] hover:bg-[#991B1B] text-white shadow-red-100 hover:shadow-red-200 active:scale-95"
                              : "bg-gray-100 text-gray-400 cursor-not-allowed"
                          }`}
                        >
                          Đặt Ngay{" "}
                          <i className="fas fa-chevron-right text-[10px]"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {customizingProduct && (
                <ProductCustomizer
                  product={customizingProduct}
                  onConfirm={(customizedItem) => {
                    addToCart(customizedItem);
                    setCustomizingProduct(null);
                  }}
                  onClose={() => setCustomizingProduct(null)}
                />
              )}
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => handleNavigate("south-menu")}
                  className="flex items-center gap-2 bg-[#DC2626] text-white font-bold px-8 py-3 rounded-lg hover:bg-[#991B1B] transition-colors"
                >
                  Xem Toàn Bộ Thực Đơn{" "}
                  <i className="fas fa-chevron-right text-xs" />
                </button>
              </div>
            </section>

            <section className="py-16 px-[5%] max-w-7xl mx-auto">
              <h2 className="text-4xl font-black text-center text-gray-900 mb-12">
                Tin Tức
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {newsList.map((item) => (
                  <div
                    key={item._id}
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
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                        <span className="text-gray-400 text-xs">
                          <i className="far fa-calendar-alt mr-2" />
                          {new Date(item.createdAt).toLocaleDateString("vi-VN")}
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
                <button
                  onClick={() => handleNavigate("news")}
                  className="flex items-center gap-2 text-gray-900 font-bold hover:text-red-600 transition-colors"
                >
                  Xem tất cả <i className="fas fa-chevron-right text-xs" />
                </button>
              </div>
            </section>

            <section className="py-14 bg-white border-t border-gray-100 px-[5%]">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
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

            <section className="py-24 bg-[#fcfaf7] px-[5%] border-t border-gray-100">
              <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-16 tracking-tight">
                  Đồng Hành Cùng Thương Hiệu
                </h2>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
                  <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                    <img
                      src="/brand_1.png"
                      alt="BAF Meat"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                    <img
                      src="/brand_2.png"
                      alt="Gạo AAn"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                    <img
                      src="/brand_3.png"
                      alt="Siba Food"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* --- CÁC TRANG CON --- */}
        {/* HIỂN THỊ THỰC ĐƠN MIỀN NAM */}

        {currentPage === "news" && <NewsPage onNavigate={handleNavigate} />}
        {currentPage === "about" && <AboutPage />}
        {currentPage === "stores" && <StoreSystem />}
        {currentPage === "contact" && <ContactPage />}
        {currentPage === "cart" && (
          <Cart
            cart={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateCartQuantity}
            onUpdateNote={updateCartNote}
            onNavigate={handleNavigate}
            onOrderSuccess={setLastOrder}
          />
        )}
        {currentPage === "order-success" && (
          <OrderSuccess order={lastOrder} onNavigate={handleNavigate} />
        )}
        {currentPage === "tracking" && (
          <OrderTracking onNavigate={handleNavigate} />
        )}
        {currentPage === "customer/history" && (
          <OrderHistory onNavigate={handleNavigate} />
        )}
        {currentPage === "cashier" && <CashierDashboard />}
        {currentPage === "kitchen" && <KitchenDashboard />}
        {currentPage === "admin-login" && <AdminLogin />}
      </main>

      {/* --- FOOTER SECTION --- */}
      {currentPage !== "admin-login" && (
        <footer className="bg-[#fcfaf7] pt-16 pb-8 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-gray-800">
            <div className="space-y-4">
              <img
                src="/logo.png"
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
              <div className="pt-4">
                <p className="font-bold mb-3">Mạng xã hội</p>
                <div className="flex gap-3">
                  {[
                    "facebook.png",
                    "tiktok.png",
                    "instagram.png",
                    "zalo.png",
                  ].map((img) => (
                    <a
                      key={img}
                      href="#"
                      className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 hover:scale-110 transition-transform"
                    >
                      <img
                        src={`/${img}`}
                        alt="social"
                        className="w-5 h-5 object-contain"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
                Thông Tin
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li
                  onClick={() => handleNavigate("home")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Trang Chủ
                </li>
                <li
                  onClick={() => handleNavigate("stores")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Hệ Thống Cửa Hàng
                </li>
                <li
                  onClick={() => handleNavigate("contact")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Liên Hệ
                </li>
                <li
                  onClick={() => handleNavigate("about")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Giới Thiệu
                </li>
                <li
                  onClick={() => handleNavigate("news")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Tin Tức
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
                  Liên Hệ
                </h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex gap-2">
                    <span className="text-red-600">•</span> Số 1A14 đường Đông
                    Tây 1, TP. HCM
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">•</span>{" "}
                    comngonsiba@gmail.com
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-4">Tổng đài hỗ trợ</h4>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="text-red-600">•</span> <span>1800 6263</span>
                </div>
              </div>
            </div>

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
              </ul>
              <h4 className="font-bold text-sm uppercase mb-4 text-gray-500">
                PHƯƠNG THỨC THANH TOÁN
              </h4>
              <img
                src="/footer-trustbadge.png"
                alt="pay"
                className="max-w-[200px] h-auto"
              />
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-center items-center gap-4">
            <p>
              © Bản quyền thuộc về{" "}
              <span className="font-bold text-gray-800">Cơm Ngon Siba</span> |
              Cung cấp bởi <span className="font-bold text-gray-800">HSB</span>
            </p>
            <img
              src="/logo-bct.png"
              alt="BCT"
              className="h-10 object-contain"
            />
          </div>
        </footer>
      )}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-3">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 bg-red-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all"
        >
          <i className="fas fa-arrow-up" />
        </button>
      </div>
      <OrderTrackingBubble />
      <AIChatBubble />
    </div>
  );
}

export default App;
