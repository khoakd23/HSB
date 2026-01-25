import React, { useState, useEffect } from "react";
import ProductCustomizer from "./ProductCustomizer";
import API_BASE_URL from "../api/api";

const MenuSection = ({ region, addToCart }) => {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [customizingProduct, setCustomizingProduct] = useState(null);

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/menu`);
      const data = await res.json();
      setMenus(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCartClick = (product) => {
    setCustomizingProduct(product);
  };

  const handleConfirmCustomization = (customizedItem) => {
    addToCart(customizedItem);
    setCustomizingProduct(null);
  };

  const categories = [
    { id: "all", name: "Tất Cả" },
    { id: "food", name: "Món Ăn" },
    { id: "drink", name: "Đồ Uống" },
    { id: "dessert", name: "Tráng Miệng" },
    { id: "combo", name: "Combo" },
  ];

  const filteredMenus = menus.filter((menu) => {
    const matchRegion =
      region === "all" || menu.region === region || menu.region === "all";
    const matchCategory =
      selectedCategory === "all" || menu.category === selectedCategory;
    const matchSearch = menu.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchRegion && matchCategory && matchSearch;
  });

  const regionTitle =
    region === "north"
      ? "Miền Bắc"
      : region === "south"
        ? "Miền Nam"
        : region === "central"
          ? "Miền Trung"
          : "Toàn Quốc";

  return (
    <div className="pt-28 pb-16 px-[5%] bg-[#fcfaf7] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* ... existing header and filters ... */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-[#4A1D1D] mb-4 uppercase">
            Thực Đơn {regionTitle}
          </h1>
          <div className="w-24 h-1 bg-[#DC2626] mx-auto"></div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-[#DC2626] text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Tìm món ăn..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-[#DC2626]"
            />
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Đang tải thực đơn...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMenus.map((menu) => (
              <div
                key={menu._id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group border border-gray-100 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  {menu.image ? (
                    <img
                      src={menu.image}
                      alt={menu.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-4xl">
                      🍽️
                    </div>
                  )}
                  <span
                    className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-1 rounded text-white shadow-sm ${
                      menu.region === "north"
                        ? "bg-red-500"
                        : menu.region === "south"
                          ? "bg-blue-500"
                          : menu.region === "central"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                    }`}
                  >
                    {menu.region === "north"
                      ? "Miền Bắc"
                      : menu.region === "south"
                        ? "Miền Nam"
                        : menu.region === "central"
                          ? "Miền Trung"
                          : "Toàn Quốc"}
                  </span>
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#4A1D1D] mb-1 group-hover:text-[#DC2626] transition-colors">
                    {menu.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2 italic">
                    {menu.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-black text-[#DC2626]">
                      {menu.price.toLocaleString()}₫
                    </span>
                    <button
                      onClick={() => handleAddToCartClick(menu)}
                      disabled={!menu.available}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                        menu.available
                          ? "bg-[#4A1D1D] text-white hover:bg-[#DC2626]"
                          : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Customizer Modal */}
        {customizingProduct && (
          <ProductCustomizer
            product={customizingProduct}
            onConfirm={handleConfirmCustomization}
            onClose={() => setCustomizingProduct(null)}
          />
        )}

        {!loading && filteredMenus.length === 0 && (
          <div className="text-center py-10">
            <div className="text-6xl mb-4">🍲</div>
            <p className="text-gray-500 font-bold">
              Không tìm thấy món ăn nào phù hợp.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuSection;
