import { useState, useEffect } from "react";
import API_BASE_URL from "../api";

const SouthMenu = ({ onAddToCart }) => {
  const [menus, setMenus] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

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
      setLoading(false);
    }
  };

  const categories = [
    { id: "all", name: "Tất Cả" },
    { id: "drink", name: "Đồ Uống" },
    { id: "food", name: "Cơm & Mì" },
    { id: "dessert", name: "Tráng Miệng" },
    { id: "combo", name: "Combo" },
  ];

  const filteredMenus =
    selectedCategory === "all"
      ? menus
      : menus.filter((m) => m.category === selectedCategory);

  const formatVND = (price) => price.toLocaleString("vi-VN") + "₫";

  return (
    <div className="bg-[#fcfaf7] min-h-screen pb-10">
      {/* Header */}
      <div className="text-center py-12 px-4">
        <h1 className="text-4xl font-black text-[#4A1D1D] mb-4">
          🍚 Thực Đơn Miền Nam
        </h1>
        <p className="text-gray-600 text-lg">
          Những món ăn ngon nhất từ xứ sở Chín Long
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 justify-center mb-12 px-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              selectedCategory === cat.id
                ? "bg-[#DC2626] text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">⏳ Đang tải thực đơn...</p>
        </div>
      )}

      {/* Menu Grid */}
      {!loading && (
        <div className="max-w-7xl mx-auto px-[5%] py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenus.length > 0 ? (
              filteredMenus.map((menu) => (
                <div
                  key={menu._id}
                  className="bg-white rounded-[20px] p-4 shadow-sm border-2 border-gray-100 hover:shadow-lg transition-all"
                >
                  <div className="bg-gradient-to-r from-[#DC2626] to-[#991B1B] h-40 flex items-center justify-center text-white text-5xl rounded-[15px] mb-3">
                    {menu.category === "drink" && "🥤"}
                    {menu.category === "food" && "🍚"}
                    {menu.category === "dessert" && "🍰"}
                    {menu.category === "combo" && "🍱"}
                  </div>
                  <h3 className="text-base font-bold text-[#4A1D1D] mb-2">
                    {menu.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {menu.description || "Món ăn ngon chuẩn vị"}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="text-xl font-black text-[#DC2626]">
                      {formatVND(menu.price)}
                    </p>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        menu.available
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {menu.available ? "✓ Còn" : "✗ Hết"}
                    </span>
                  </div>
                  <button
                    onClick={() => onAddToCart && onAddToCart(menu)}
                    className="w-full bg-[#DC2626] hover:bg-[#991B1B] text-white font-bold py-2 mt-3 rounded-lg transition"
                  >
                    Đặt Ngay
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">
                  Chưa có thực đơn trong danh mục
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SouthMenu;
