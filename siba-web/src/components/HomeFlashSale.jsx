import React, { useState, useEffect } from "react";
import API_BASE_URL from "../api";
import ProductCustomizer from "./ProductCustomizer";

const HomeFlashSale = ({ addToCart }) => {
  const [flashSaleItems, setFlashSaleItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customizingProduct, setCustomizingProduct] = useState(null);

  // Fake Countdown Timer
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 30, s: 0 });

  useEffect(() => {
    // Fetch items marked as flash sale
    const fetchFlashSale = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/menu`);
        const data = await res.json();
        if (Array.isArray(data)) {
          // Client-side filter
          const sales = data.filter((item) => item.isFlashSale);
          setFlashSaleItems(sales);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFlashSale();

    // Timer Logic
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return { h: 0, m: 0, s: 0 }; // Ended
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleConfirmCustomization = (customizedItem) => {
    addToCart(customizedItem);
    setCustomizingProduct(null);
  };

  if (loading || flashSaleItems.length === 0) return null;

  return (
    <section className="py-16 px-[5%] max-w-7xl mx-auto">
      <div className="rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden bg-gradient-to-b from-red-50/80 to-white shadow-[0_20px_60px_-15px_rgba(220,38,38,0.15)] border border-red-100">
        {/* Product Customizer Modal */}
        {customizingProduct && (
          <ProductCustomizer
            product={customizingProduct}
            onConfirm={handleConfirmCustomization}
            onClose={() => setCustomizingProduct(null)}
          />
        )}

        {/* Decorative Background Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        {/* Header ... */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between mb-14 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm border border-red-50 mb-3">
              <span className="animate-pulse text-red-600">●</span>
              <span className="text-xs font-bold text-red-800 uppercase tracking-widest">
                Live Flash Sale
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#4A1D1D] tracking-tight leading-tight">
              Giờ Vàng{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] to-orange-500">
                Ưu Đãi
              </span>
            </h2>
          </div>

          {/* Elegant Glassmorphism Timer */}
          <div className="flex items-center gap-4 bg-white/60 backdrop-blur-md px-8 py-4 rounded-2xl shadow-sm border border-white/50">
            <div className="text-right mr-2 hidden md:block">
              <p className="text-xs font-bold text-gray-400 uppercase">
                Kết thúc trong
              </p>
              <p className="text-[#4A1D1D] font-bold text-sm">
                Nhanh tay kẻo lỡ!
              </p>
            </div>
            <div className="flex gap-2">
              {["h", "m", "s"].map((unit) => (
                <div key={unit} className="flex flex-col items-center">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-[#4A1D1D] rounded-xl flex items-center justify-center shadow-lg transform hover:-translate-y-1 transition-transform">
                    <span className="text-xl md:text-2xl font-black text-white font-mono">
                      {String(timeLeft[unit]).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">
                    {unit === "h" ? "Giờ" : unit === "m" ? "Phút" : "Giây"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {flashSaleItems.map((item) => (
            <div
              key={item._id}
              className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer h-full border border-gray-50 hover:border-red-100 transform hover:-translate-y-2"
              onClick={() => setCustomizingProduct(item)}
            >
              <div className="h-60 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              <div className="p-6 pt-0 relative flex flex-col flex-1">
                {/* Price Tag - Floating Higher */}
                <div className="w-full flex justify-center -mt-12 mb-6 relative z-10 pointer-events-none">
                  <div className="bg-gradient-to-r from-[#DC2626] to-[#b91c1c] text-white px-6 py-3 rounded-2xl shadow-[0_20px_40px_rgba(220,38,38,0.3)] flex flex-col items-center border-[3px] border-white ring-1 ring-gray-100 transform transition-transform group-hover:scale-110">
                    <span className="text-[10px] font-medium opacity-80 line-through text-red-100">
                      {item.originalPrice?.toLocaleString()}₫
                    </span>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-2xl font-black leading-none">
                        {item.price.toLocaleString()}
                      </span>
                      <span className="text-xs font-bold uppercase text-red-100">
                        đ
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar - Moved here to avoid overlap */}
                <div className="mb-6 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                  <div className="flex justify-between items-center mb-1.5 px-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">
                      Đã bán {item.soldCount}
                    </span>
                    <span className="text-[10px] font-black text-[#DC2626] uppercase tracking-wider animate-pulse">
                      Hot
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-400 to-[#DC2626] rounded-full transition-all duration-1000"
                      style={{
                        width: `${Math.min((item.soldCount / 500) * 100, 100)}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#DC2626] transition-colors line-clamp-2 text-center h-14 px-2 tracking-tight">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500 line-clamp-2 mb-8 flex-1 text-center font-medium px-4 leading-relaxed opacity-80 italic">
                  {item.description ||
                    "Hương vị tuyệt hảo từ nguyên liệu tươi ngon nhất."}
                </p>

                <button className="w-full bg-[#fcfaf7] text-[#4A1D1D] font-black py-4 rounded-2xl hover:bg-[#4A1D1D] hover:text-white transition-all shadow-sm border border-[#4A1D1D]/5 flex items-center justify-center gap-3 group-hover:shadow-lg mt-auto uppercase text-xs tracking-widest">
                  Săn Ngay <i className="fas fa-fire text-orange-500"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFlashSale;
