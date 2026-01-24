import React, { useState, useEffect } from "react";

const AdminProducts = () => {
  const [menus, setMenus] = useState([]);
  const [newMenu, setNewMenu] = useState({
    name: "",
    category: "drink",
    price: 0,
    description: "",
    region: "all",
    image: null,
    imagePreview: null,
    options: [],
    toppings: [],
  });
  const [optInput, setOptInput] = useState("");
  const [topName, setTopName] = useState("");
  const [topPrice, setTopPrice] = useState(0);

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      const response = await fetch("/api/menu");
      const data = await response.json();
      setMenus(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching menus:", err);
    }
  };

  const addOption = () => {
    if (!optInput.trim()) return;
    setNewMenu({ ...newMenu, options: [...newMenu.options, optInput.trim()] });
    setOptInput("");
  };

  const addTopping = () => {
    if (!topName.trim()) return;
    setNewMenu({
      ...newMenu,
      toppings: [
        ...newMenu.toppings,
        { name: topName.trim(), price: topPrice },
      ],
    });
    setTopName("");
    setTopPrice(0);
  };

  const handleAddMenu = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      let response;
      if (newMenu.image && newMenu.image instanceof File) {
        // Send as FormData for file upload
        const formData = new FormData();
        formData.append("name", newMenu.name);
        formData.append("category", newMenu.category);
        formData.append("price", newMenu.price.toString());
        formData.append("description", newMenu.description);
        formData.append("region", newMenu.region);
        formData.append("image", newMenu.image);
        formData.append("options", JSON.stringify(newMenu.options));
        formData.append("toppings", JSON.stringify(newMenu.toppings));

        response = await fetch("/api/menu", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });
      } else {
        // Send as JSON for URL
        response = await fetch("/api/menu", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: newMenu.name,
            category: newMenu.category,
            price: newMenu.price,
            description: newMenu.description,
            region: newMenu.region,
            image: newMenu.imagePreview || "",
            options: newMenu.options,
            toppings: newMenu.toppings,
          }),
        });
      }

      if (response.ok) {
        const data = await response.json();
        setMenus([...menus, data.menu]);
        setNewMenu({
          name: "",
          category: "drink",
          price: 0,
          description: "",
          region: "all",
          image: null,
          imagePreview: null,
          options: [],
          toppings: [],
        });
        alert("Thêm thực đơn thành công!");
      }
    } catch (err) {
      console.error("Error adding menu:", err);
      alert("Lỗi khi thêm thực đơn");
    }
  };

  const handleDeleteMenu = async (menuId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
      setMenus(menus.filter((m) => m._id !== menuId));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewMenu({ ...newMenu, image: file, imagePreview: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Menu Form */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4" style={{ color: "#4A1D1D" }}>
          Thêm Thực Đơn Mới
        </h2>
        <form onSubmit={handleAddMenu} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Tên món ăn"
              value={newMenu.name}
              onChange={(e) => setNewMenu({ ...newMenu, name: e.target.value })}
              className="border border-gray-300 rounded px-3 py-2"
              required
            />
            <select
              value={newMenu.category}
              onChange={(e) =>
                setNewMenu({ ...newMenu, category: e.target.value })
              }
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option value="drink">Đồ Uống</option>
              <option value="food">Cơm & Mì</option>
              <option value="dessert">Tráng Miệng</option>
              <option value="combo">Combo</option>
            </select>
            <input
              type="number"
              placeholder="Giá"
              value={newMenu.price}
              onChange={(e) =>
                setNewMenu({ ...newMenu, price: parseInt(e.target.value) })
              }
              className="border border-gray-300 rounded px-3 py-2"
              required
            />
            <input
              type="text"
              placeholder="Mô tả"
              value={newMenu.description}
              onChange={(e) =>
                setNewMenu({ ...newMenu, description: e.target.value })
              }
              className="border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-gray-50 rounded-lg">
            {/* Options Section */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Tuỳ chọn (Vd: Ít đường, Nhiên đá...)
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={optInput}
                  onChange={(e) => setOptInput(e.target.value)}
                  placeholder="Vd: Ít đường"
                  className="flex-1 border border-gray-300 rounded px-3 py-1 text-sm"
                />
                <button
                  type="button"
                  onClick={addOption}
                  className="bg-gray-800 text-white px-3 py-1 rounded text-sm"
                >
                  +
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {newMenu.options.map((opt, i) => (
                  <span
                    key={i}
                    className="bg-white border border-gray-200 px-2 py-1 rounded text-xs flex items-center gap-1"
                  >
                    {opt}
                    <button
                      type="button"
                      onClick={() =>
                        setNewMenu({
                          ...newMenu,
                          options: newMenu.options.filter(
                            (_, idx) => idx !== i,
                          ),
                        })
                      }
                      className="text-red-500"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Toppings Section */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Topping thêm (Tên & Giá)
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={topName}
                  onChange={(e) => setTopName(e.target.value)}
                  placeholder="Vd: Trân châu"
                  className="flex-1 border border-gray-300 rounded px-3 py-1 text-sm"
                />
                <input
                  type="number"
                  value={topPrice}
                  onChange={(e) => setTopPrice(parseInt(e.target.value))}
                  className="w-24 border border-gray-300 rounded px-3 py-1 text-sm"
                />
                <button
                  type="button"
                  onClick={addTopping}
                  className="bg-gray-800 text-white px-3 py-1 rounded text-sm"
                >
                  +
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {newMenu.toppings.map((top, i) => (
                  <span
                    key={i}
                    className="bg-white border border-gray-200 px-2 py-1 rounded text-xs flex items-center gap-1"
                  >
                    {top.name} (+{top.price.toLocaleString()}đ)
                    <button
                      type="button"
                      onClick={() =>
                        setNewMenu({
                          ...newMenu,
                          toppings: newMenu.toppings.filter(
                            (_, idx) => idx !== i,
                          ),
                        })
                      }
                      className="text-red-500"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={newMenu.region}
              onChange={(e) =>
                setNewMenu({ ...newMenu, region: e.target.value })
              }
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option value="all">Toàn Quốc</option>
              <option value="north">Miền Bắc</option>
              <option value="central">Miền Trung</option>
              <option value="south">Miền Nam</option>
            </select>
            <div className="flex gap-4 items-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="border border-gray-300 rounded px-3 py-2 flex-1"
              />
              {newMenu.imagePreview && (
                <img
                  src={newMenu.imagePreview}
                  alt="Preview"
                  className="h-10 w-10 rounded object-cover"
                />
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full text-white font-bold py-3 px-6 rounded transition bg-[#DC2626] hover:bg-[#991B1B]"
          >
            Lưu Thực Đơn
          </button>
        </form>
      </div>

      {/* Menus List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4" style={{ color: "#4A1D1D" }}>
          Danh Sách Thực Đơn
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {menus.map((menu) => (
            <div
              key={menu._id}
              className="border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
              style={{ borderColor: "#DC262633" }}
            >
              {menu.image && (
                <div className="relative">
                  <img
                    src={menu.image}
                    alt={menu.name}
                    className="w-full h-40 object-cover"
                  />
                  <span
                    className={`absolute top-2 right-2 text-xs font-bold px-2 py-1 rounded text-white ${
                      menu.region === "north"
                        ? "bg-red-500"
                        : menu.region === "south"
                          ? "bg-blue-500"
                          : "bg-green-500"
                    }`}
                  >
                    {menu.region === "north"
                      ? "Miền Bắc"
                      : menu.region === "south"
                        ? "Miền Nam"
                        : "Toàn Quốc"}
                  </span>
                </div>
              )}
              <div className="p-4">
                <h3 className="font-bold text-lg" style={{ color: "#4A1D1D" }}>
                  {menu.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {menu.category === "drink"
                    ? "Đồ Uống"
                    : menu.category === "food"
                      ? "Cơm & Mì"
                      : menu.category === "dessert"
                        ? "Tráng Miệng"
                        : "Combo"}
                </p>
                {menu.description && (
                  <p className="text-xs text-gray-500 mt-2">
                    {menu.description}
                  </p>
                )}
                <p
                  className="font-bold mt-3"
                  style={{ color: "#DC2626", fontSize: "18px" }}
                >
                  {menu.price.toLocaleString()}₫
                </p>
                <div className="flex gap-2 mt-3">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded flex-1 text-center ${
                      menu.available
                        ? "text-green-700 bg-green-100"
                        : "text-red-700 bg-red-100"
                    }`}
                  >
                    {menu.available ? "✓ Có sẵn" : "✗ Hết"}
                  </span>
                  <button
                    onClick={() => handleDeleteMenu(menu._id)}
                    className="px-2 py-1 rounded text-white text-xs font-bold bg-[#DC2626]"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
