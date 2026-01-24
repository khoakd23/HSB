import React, { useState, useEffect } from "react";

const AdminWarehouse = () => {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [warehouseItems, setWarehouseItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const regions = [
    { id: "all", name: "Toàn Quốc" },
    { id: "north", name: "Miền Bắc" },
    { id: "central", name: "Miền Trung" },
    { id: "south", name: "Miền Nam" },
  ];

  // Fetch Warehouse Data when Region Changes
  useEffect(() => {
    fetchWarehouseData();
  }, [selectedRegion]);

  const fetchWarehouseData = async () => {
    setLoading(true);
    try {
      // 1. Get All Menu Items
      const menuRes = await fetch("/api/menu");
      const menuData = await menuRes.json();

      // 2. Get All Warehouse Stock
      const warehouseRes = await fetch("http://localhost:3001/api/warehouse");
      const warehouseData = await warehouseRes.json();

      // Map Menu Items to their Stock in the selected Region
      const combinedData = menuData.map((menu) => {
        const stockEntry = warehouseData.find(
          (w) =>
            w.menuItem &&
            (w.menuItem._id === menu._id || w.menuItem === menu._id) &&
            w.region === selectedRegion,
        );
        return {
          ...menu,
          stock: stockEntry ? stockEntry.quantity : 0,
          isInfinite: stockEntry ? stockEntry.isInfinite : false,
          status: stockEntry ? stockEntry.status : "active",
          warehouseId: stockEntry ? stockEntry._id : null,
        };
      });

      setWarehouseItems(combinedData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStock = async (item, newQuantity, isInfinite, status) => {
    try {
      const qty = parseInt(newQuantity);
      if (!isInfinite && status === "active" && (isNaN(qty) || qty < 0)) {
        alert("Vui lòng nhập số lượng hợp lệ");
        return;
      }

      const payload = {
        menuItem: item._id,
        region: selectedRegion,
        quantity: isInfinite ? 0 : status === "discontinued" ? 0 : qty,
        isInfinite: isInfinite,
        status: status,
      };

      const url = item.warehouseId
        ? `http://localhost:3001/api/warehouse/${item.warehouseId}`
        : "http://localhost:3001/api/warehouse";

      const method = item.warehouseId ? "PUT" : "POST";

      const res = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        // Update local state
        setWarehouseItems((prev) =>
          prev.map((p) =>
            p._id === item._id
              ? { ...p, stock: payload.quantity, isInfinite, status }
              : p,
          ),
        );
        // Refresh to get new IDs if created
        if (method === "POST") fetchWarehouseData();
        alert("Cập nhật thành công!");
      } else {
        alert("Cập nhật thất bại");
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra");
    }
  };

  const filteredItems = warehouseItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-xl font-bold text-[#4A1D1D]">
          🏭 Quản Lý Kho Hàng (Theo Miền)
        </h2>
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Tìm kiếm món ăn..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DC2626] outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="font-bold text-gray-700">Khu Vực:</label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 bg-white shadow-sm focus:ring-2 focus:ring-[#DC2626] outline-none"
            >
              {regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-2">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-[#DC2626] rounded-full animate-spin"></div>
            Đang tải dữ liệu...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#4A1D1D] text-white">
                <tr>
                  <th className="p-4 font-bold">Món Ăn</th>
                  <th className="p-4 font-bold">Chế độ / Trạng thái</th>
                  <th className="p-4 font-bold">Số lượng hiện tại</th>
                  <th className="p-4 font-bold">Thao tác cập nhật</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-gray-500">
                      Không tìm thấy món ăn nào
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr
                      key={item._id}
                      className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col">
                            <span className="font-bold text-gray-800">
                              {item.name}
                            </span>
                            <span className="text-[10px] bg-gray-100 text-gray-500 px-1 rounded uppercase w-fit">
                              {item.category}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <select
                          id={`status-select-${item._id}`}
                          key={`status-${item._id}-${item.status}-${item.isInfinite}`}
                          defaultValue={
                            item.status === "discontinued"
                              ? "discontinued"
                              : item.isInfinite
                                ? "infinite"
                                : "normal"
                          }
                          className="border border-gray-300 rounded px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                          onChange={(e) => {
                            const val = e.target.value;
                            const input = document.getElementById(
                              `stock-input-${item._id}`,
                            );
                            if (val === "infinite" || val === "discontinued") {
                              input.disabled = true;
                              input.classList.add(
                                "bg-gray-100",
                                "text-gray-400",
                              );
                            } else {
                              input.disabled = false;
                              input.classList.remove(
                                "bg-gray-100",
                                "text-gray-400",
                              );
                            }
                          }}
                        >
                          <option value="normal">Bình thường</option>
                          <option value="infinite">
                            Vô hạn (Không trừ kho)
                          </option>
                          <option value="discontinued">Ngừng bán</option>
                        </select>
                      </td>
                      <td className="p-4">
                        {item.status === "discontinued" ? (
                          <span className="px-2.5 py-1 rounded-full bg-gray-200 text-gray-600 font-bold text-xs uppercase">
                            Ngừng bán
                          </span>
                        ) : item.isInfinite ? (
                          <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 font-bold text-xs uppercase">
                            ♾️ Vô hạn
                          </span>
                        ) : (
                          <div className="flex flex-col">
                            <span
                              className={`px-2.5 py-1 rounded-full font-bold text-xs w-fit ${item.stock > item.minQuantity ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700 animate-pulse"}`}
                            >
                              {item.stock} cái/bát
                            </span>
                            {item.stock <= item.minQuantity && (
                              <span className="text-[10px] text-red-500 font-black mt-1 uppercase tracking-tighter">
                                ⚠️ Sắp hết hàng! (Mức tối thiểu:{" "}
                                {item.minQuantity})
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            id={`stock-input-${item._id}`}
                            defaultValue={item.stock}
                            disabled={
                              item.status === "discontinued" || item.isInfinite
                            }
                            className={`w-24 border border-gray-300 rounded px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${item.status === "discontinued" || item.isInfinite ? "bg-gray-100 text-gray-400" : ""}`}
                            min="0"
                          />
                          <button
                            onClick={() => {
                              const mode = document.getElementById(
                                `status-select-${item._id}`,
                              ).value;
                              const val = document.getElementById(
                                `stock-input-${item._id}`,
                              ).value;

                              const isInfinite = mode === "infinite";
                              const status =
                                mode === "discontinued"
                                  ? "discontinued"
                                  : "active";

                              handleUpdateStock(item, val, isInfinite, status);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm font-bold shadow-sm transition-colors"
                          >
                            Cập nhật
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminWarehouse;
