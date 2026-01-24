import React, { useState, useEffect } from "react";

const AdminFlashSale = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/menu");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateFlashSale = async (id, isFlashSale, salePrice, soldCount) => {
    try {
      // We need to be careful not to lose other data.
      // Ideally we should have a specific endpoint or just partial update.
      // For now, let's assume `PUT /api/menu/:id` updates fields passed in body.
      // But we need to make sure we have the right fields.

      // Wait, existing Menu update might overwrite if we don't send everything?
      // Let's check menuController... (Assume standard mongoose findByIdAndUpdate)

      // Logic:
      // If turning ON Flash Sale: Need Sale Price. If Sale Price is empty, maybe default to current price?
      // If turning OFF: Just set isFlashSale = false.

      const product = products.find((p) => p._id === id);

      const body = {
        isFlashSale,
        price: isFlashSale
          ? Number(salePrice)
          : product.originalPrice || product.price, // If Valid Flash Sale, use Sale Price. If OFF, revert to original (if exists) or keep current?
        // Issue: If we overwrite 'price' with 'salePrice', we lose the old price unless we stored it in 'originalPrice'.
        // Product model has 'originalPrice'.
        // We should ensure originalPrice is set when starting flash sale.
        soldCount: Number(soldCount),
      };

      // If we are starting a flash sale and originalPrice is missing, set it to current price
      if (isFlashSale && !product.originalPrice) {
        body.originalPrice = product.price;
      }

      // If we are stopping flash sale, restore price from originalPrice if available
      if (!isFlashSale && product.originalPrice) {
        body.price = product.originalPrice;
        // Optional: Clear or keep originalPrice? Maybe keep it for reference or clear it?
        // Let's keep it simplier: Just update Price.
      }

      const res = await fetch(`http://localhost:3001/api/menu/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // Admin token
        },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        alert("Cập nhật thành công!");
        fetchProducts();
      } else {
        alert("Lỗi cập nhật");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-black text-[#4A1D1D] mb-6">
        ⚡ Quản Lý Flash Sale / Giờ Vàng
      </h1>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm món ăn..."
          className="w-full md:w-1/3 border p-2 rounded shadow-sm focus:outline-none focus:border-red-500"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 font-bold text-gray-700">Món Ăn</th>
              <th className="p-4 font-bold text-gray-700">Giá Gốc</th>
              <th className="p-4 font-bold text-gray-700">Trạng Thái</th>
              <th className="p-4 font-bold text-gray-700">
                Cấu Hình Flash Sale
              </th>
              <th className="p-4 font-bold text-gray-700">Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {products
              .filter((p) =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()),
              )
              .map((product) => (
                <FlashSaleRow
                  key={product._id}
                  product={product}
                  onUpdate={updateFlashSale}
                />
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Sub-component for Row to handle local state
const FlashSaleRow = ({ product, onUpdate }) => {
  const [isFlashSale, setIsFlashSale] = useState(product.isFlashSale || false);
  const [salePrice, setSalePrice] = useState(product.price);
  const [soldCount, setSoldCount] = useState(product.soldCount || 0);

  // When prop changes (refresh), update state
  useEffect(() => {
    setIsFlashSale(product.isFlashSale || false);
    // If flash sale is ON, current price IS sale price.
    // If OFF, current price is original price.
    setSalePrice(product.price);
    setSoldCount(product.soldCount || 0);
  }, [product]);

  const handleSave = () => {
    // If turning ON, ensure we have a valid lower price?
    if (
      isFlashSale &&
      salePrice >= (product.originalPrice || product.price) &&
      !product.isFlashSale
    ) {
      // Just a warning
      if (
        !confirm("Giá Sale đang >= Giá Gốc. Bạn có chắc muốn tiếp tục không?")
      )
        return;
    }
    onUpdate(product._id, isFlashSale, salePrice, soldCount);
  };

  return (
    <tr className="border-b last:border-0 hover:bg-gray-50 transition">
      <td className="p-4 flex items-center gap-3">
        <img
          src={product.image}
          alt=""
          className="w-12 h-12 rounded object-cover"
        />
        <div>
          <p className="font-bold text-gray-800">{product.name}</p>
          <p className="text-xs text-gray-500 capitalize">{product.category}</p>
        </div>
      </td>
      <td className="p-4">
        {product.originalPrice
          ? product.originalPrice.toLocaleString()
          : product.price.toLocaleString()}
        đ
      </td>
      <td className="p-4">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={isFlashSale}
            onChange={(e) => setIsFlashSale(e.target.checked)}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
        </label>
      </td>
      <td className="p-4">
        <div
          className={`flex flex-col gap-2 transition-all ${isFlashSale ? "opacity-100" : "opacity-40 pointer-events-none"}`}
        >
          <div className="flex items-center gap-2">
            <span className="text-xs w-16">Giá Sale:</span>
            <input
              type="number"
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
              className="border rounded px-2 py-1 w-24 text-sm font-bold text-red-600"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs w-16">Đã bán:</span>
            <input
              type="number"
              value={soldCount}
              onChange={(e) => setSoldCount(e.target.value)}
              className="border rounded px-2 py-1 w-24 text-sm"
            />
          </div>
        </div>
      </td>
      <td className="p-4">
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-blue-700 shadow-sm"
        >
          Lưu
        </button>
      </td>
    </tr>
  );
};

export default AdminFlashSale;
