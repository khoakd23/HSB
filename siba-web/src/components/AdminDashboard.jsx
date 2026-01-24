import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [admin, setAdmin] = useState(null);
  const [menus, setMenus] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stores, setStores] = useState([]);
  const [users, setUsers] = useState([]);
  const [promoCodes, setPromoCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  // Form states
  const [newMenu, setNewMenu] = useState({
    name: "",
    category: "drink",
    price: 0,
    description: "",
    image: null,
    imagePreview: null,
  });
  const [newStore, setNewStore] = useState({
    name: "",
    address: "",
    phone: "",
    hours: "",
  });
  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "staff",
  });
  const [newPromo, setNewPromo] = useState({
    code: "",
    type: "amount",
    discount: 0,
    minOrder: 0,
    usageLimit: 0,
    expirationDate: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const adminData = localStorage.getItem("admin");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    setAdmin(JSON.parse(adminData));
    fetchData(token);
  }, [navigate]);

  const fetchData = async (token) => {
    try {
      const [menusRes, ordersRes, promosRes] = await Promise.all([
        fetch("/api/menu"),
        fetch("http://localhost:3001/api/order", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("http://localhost:3001/api/promocode/all", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const menusData = await menusRes.json();
      const ordersData = await ordersRes.json();
      const promosData = await promosRes.json();

      setMenus(Array.isArray(menusData) ? menusData : []);
      // Sort orders latest first
      setOrders(
        Array.isArray(ordersData)
          ? ordersData.sort(
              (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
            )
          : [],
      );
      setPromoCodes(Array.isArray(promosData) ? promosData : []);

      // Set demo stores
      setStores([
        {
          id: 1,
          name: "SIBA Chi nhánh 1",
          address: "123 Nguyễn Huệ, Q.1, TP.HCM",
          phone: "0284567890",
          hours: "06:00 - 22:00",
        },
        {
          id: 2,
          name: "SIBA Chi nhánh 2",
          address: "456 Bạch Đằng, Q.3, TP.HCM",
          phone: "0284567891",
          hours: "06:30 - 23:00",
        },
      ]);

      // Set demo users
      setUsers([
        { id: 1, username: "admin1", email: "admin@siba.com", role: "admin" },
        {
          id: 2,
          username: "manager1",
          email: "manager@siba.com",
          role: "manager",
        },
        { id: 3, username: "staff1", email: "staff@siba.com", role: "staff" },
      ]);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMenu = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("/api/menu", {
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
          image: newMenu.imagePreview || "",
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setMenus([...menus, data.menu]);
        setNewMenu({
          name: "",
          category: "drink",
          price: 0,
          description: "",
          image: null,
          imagePreview: null,
        });
        alert("Thêm thực đơn thành công!");
      }
    } catch (err) {
      console.error("Error adding menu:", err);
      alert("Lỗi khi thêm thực đơn");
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

  const handleDeleteMenu = (menuId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
      setMenus(menus.filter((m) => m._id !== menuId));
    }
  };

  const handleAddStore = (e) => {
    e.preventDefault();
    const id = stores.length + 1;
    setStores([...stores, { ...newStore, id }]);
    setNewStore({ name: "", address: "", phone: "", hours: "" });
    alert("Thêm chi nhánh thành công!");
  };

  const handleDeleteStore = (storeId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa chi nhánh này?")) {
      setStores(stores.filter((s) => s.id !== storeId));
    }
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const id = users.length + 1;
    setUsers([...users, { ...newUser, id }]);
    setNewUser({ username: "", email: "", password: "", role: "staff" });
    alert("Thêm nhân viên thành công!");
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
      setUsers(users.filter((u) => u.id !== userId));
    }
  };

  const handleAddPromo = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:3001/api/promocode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newPromo),
      });
      if (response.ok) {
        const data = await response.json();
        setPromoCodes([...promoCodes, data]);
        setNewPromo({
          code: "",
          type: "amount",
          discount: 0,
          minOrder: 0,
          usageLimit: 0,
          expirationDate: "",
        });
        alert("Thêm mã giảm giá thành công!");
      } else {
        alert("Lỗi khi thêm mã");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePromo = async (id) => {
    if (window.confirm("Bạn chắc chắn muốn xóa mã này?")) {
      const token = localStorage.getItem("token");
      try {
        await fetch(`http://localhost:3001/api/promocode/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        setPromoCodes(promoCodes.filter((p) => p._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `http://localhost:3001/api/order/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );
      if (res.ok) {
        setOrders(
          orders.map((o) =>
            o._id === orderId ? { ...o, status: newStatus } : o,
          ),
        );
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi cập nhật trạng thái");
    }
  };

  const statusMap = {
    pending: "⏳ Chưa nhận",
    confirmed: "✓ Đã nhận",
    preparing: "🍳 Đang thực hiện",
    waiting_ship: "📦 Đợi ship",
    shipping: "🚀 Đang ship",
    completed: "✅ Khách đã nhận",
    returned: "↩️ Hoàn về",
    cancelled: "❌ Đã hủy",
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  if (loading) {
    return (
      <div
        className="flex items-center justify-center h-screen text-xl"
        style={{ color: "#4A1D1D" }}
      >
        Đang tải...
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F3F4F6" }}>
      {/* Header */}
      <header
        className="text-white p-6 shadow-lg"
        style={{ backgroundColor: "#DC2626" }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">SIBA</h1>
            <p className="text-sm" style={{ color: "#FFE4E4" }}>
              Quản Lý Nhà Hàng
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="font-semibold">Xin chào, {admin?.username}</p>
              <p className="text-xs" style={{ color: "#FFE4E4" }}>
                Admin
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="text-white font-bold py-2 px-6 rounded transition"
              style={{ backgroundColor: "#991B1B" }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#7C1616")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#991B1B")}
            >
              Đăng Xuất
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto mt-8 px-4">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 bg-white p-4 rounded-lg shadow flex-wrap">
          {[
            { id: "dashboard", label: "Bảng Điều Khiển" },
            { id: "menus", label: `Thực Đơn (${menus.length})` },
            { id: "orders", label: `Đơn Hàng (${orders.length})` },
            { id: "promos", label: `Mã Giảm Giá (${promoCodes.length})` },
            { id: "stores", label: `Chi Nhánh (${stores.length})` },
            { id: "users", label: `Nhân Viên (${users.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded font-semibold transition ${
                activeTab === tab.id
                  ? "text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              style={activeTab === tab.id ? { backgroundColor: "#DC2626" } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-3 gap-6">
            <div
              className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition border-l-4"
              style={{ borderLeftColor: "#DC2626" }}
            >
              <h3 className="text-gray-600 text-sm font-semibold uppercase">
                Thực Đơn
              </h3>
              <p
                className="text-4xl font-bold mt-2"
                style={{ color: "#DC2626" }}
              >
                {menus.length}
              </p>
              <p className="text-xs text-gray-400 mt-2">Tổng số món ăn</p>
            </div>
            <div
              className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition border-l-4"
              style={{ borderLeftColor: "#4A1D1D" }}
            >
              <h3 className="text-gray-600 text-sm font-semibold uppercase">
                Đơn Hàng
              </h3>
              <p
                className="text-4xl font-bold mt-2"
                style={{ color: "#4A1D1D" }}
              >
                {orders.length}
              </p>
              <p className="text-xs text-gray-400 mt-2">Tổng số đơn</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition border-l-4 border-green-500">
              <h3 className="text-gray-600 text-sm font-semibold uppercase">
                Doanh Thu
              </h3>
              <p className="text-3xl font-bold mt-2 text-green-600">
                {orders
                  .reduce((sum, o) => sum + (o.totalAmount || 0), 0)
                  .toLocaleString()}
                ₫
              </p>
              <p className="text-xs text-gray-400 mt-2">Tổng doanh thu</p>
            </div>
          </div>
        )}

        {/* Menus Tab */}
        {activeTab === "menus" && (
          <div className="space-y-6">
            {/* Add Menu Form */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
                Thêm Thực Đơn Mới
              </h2>
              <form onSubmit={handleAddMenu} className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <input
                    type="text"
                    placeholder="Tên món ăn"
                    value={newMenu.name}
                    onChange={(e) =>
                      setNewMenu({ ...newMenu, name: e.target.value })
                    }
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
                      setNewMenu({
                        ...newMenu,
                        price: parseInt(e.target.value),
                      })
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
                <div className="flex gap-4 items-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="border border-gray-300 rounded px-3 py-2 flex-1"
                  />
                  {newMenu.imagePreview && (
                    <div className="flex items-center gap-2">
                      <img
                        src={newMenu.imagePreview}
                        alt="Preview"
                        className="h-10 w-10 rounded object-cover"
                      />
                      <span className="text-xs text-gray-600">
                        Ảnh được chọn
                      </span>
                    </div>
                  )}
                  <button
                    type="submit"
                    className="text-white font-bold py-2 px-6 rounded transition"
                    style={{ backgroundColor: "#DC2626" }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "#991B1B")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "#DC2626")
                    }
                  >
                    Thêm
                  </button>
                </div>
              </form>
            </div>

            {/* Menus List */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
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
                      <img
                        src={menu.image}
                        alt={menu.name}
                        className="w-full h-40 object-cover"
                      />
                    )}
                    <div className="p-4">
                      <h3
                        className="font-bold text-lg"
                        style={{ color: "#4A1D1D" }}
                      >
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
                          className="px-2 py-1 rounded text-white text-xs font-bold"
                          style={{ backgroundColor: "#DC2626" }}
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
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4" style={{ color: "#4A1D1D" }}>
              Danh Sách Đơn Hàng
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead style={{ backgroundColor: "#DC262610" }}>
                  <tr>
                    <th
                      className="px-4 py-3 text-left font-bold"
                      style={{ color: "#4A1D1D" }}
                    >
                      Số Đơn
                    </th>
                    <th
                      className="px-4 py-3 text-left font-bold"
                      style={{ color: "#4A1D1D" }}
                    >
                      Khách
                    </th>
                    <th
                      className="px-4 py-3 text-left font-bold"
                      style={{ color: "#4A1D1D" }}
                    >
                      Số Tiền
                    </th>
                    <th
                      className="px-4 py-3 text-left font-bold"
                      style={{ color: "#4A1D1D" }}
                    >
                      Trạng Thái
                    </th>
                    <th
                      className="px-4 py-3 text-left font-bold"
                      style={{ color: "#4A1D1D" }}
                    >
                      Thanh Toán
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">{order.orderNumber}</td>
                      <td className="px-4 py-3">{order.customerName || "-"}</td>
                      <td
                        className="px-4 py-3 font-bold"
                        style={{ color: "#DC2626" }}
                      >
                        {order.totalAmount.toLocaleString()}₫
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(order._id, e.target.value)
                          }
                          className={`px-2 py-1 rounded text-white text-xs font-bold border-none outline-none cursor-pointer ${
                            order.status === "completed"
                              ? "bg-green-600"
                              : order.status === "cancelled"
                                ? "bg-red-600"
                                : order.status === "shipping"
                                  ? "bg-blue-600"
                                  : "bg-yellow-600"
                          }`}
                        >
                          {Object.entries(statusMap).map(([key, label]) => (
                            <option
                              key={key}
                              value={key}
                              className="text-black bg-white"
                            >
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded text-white text-xs font-bold ${
                            order.paymentStatus === "paid"
                              ? "bg-green-600"
                              : "bg-red-600"
                          }`}
                        >
                          {order.paymentStatus === "paid" ? "Đã TT" : "Chưa TT"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && (
                <p className="text-center text-gray-400 py-4">
                  Chưa có đơn hàng nào
                </p>
              )}
            </div>
          </div>
        )}

        {/* Promos Tab */}
        {activeTab === "promos" && (
          <div className="space-y-6">
            {/* Add Promo Form */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
                Thêm Mã Giảm Giá
              </h2>
              <form
                onSubmit={handleAddPromo}
                className="grid grid-cols-6 gap-4"
              >
                <input
                  type="text"
                  placeholder="Mã Code (VD: TET2025)"
                  value={newPromo.code}
                  onChange={(e) =>
                    setNewPromo({
                      ...newPromo,
                      code: e.target.value.toUpperCase(),
                    })
                  }
                  className="border border-gray-300 rounded px-3 py-2 col-span-1"
                  required
                />
                <select
                  value={newPromo.type}
                  onChange={(e) =>
                    setNewPromo({ ...newPromo, type: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2 col-span-1"
                >
                  <option value="amount">Giảm tiền (VNĐ)</option>
                  <option value="percent">Giảm %</option>
                  <option value="shipping">Freeship</option>
                </select>
                <input
                  type="number"
                  placeholder="Giá trị giảm"
                  value={newPromo.discount}
                  onChange={(e) =>
                    setNewPromo({
                      ...newPromo,
                      discount: parseFloat(e.target.value),
                    })
                  }
                  className="border border-gray-300 rounded px-3 py-2 col-span-1"
                  required
                />
                <input
                  type="number"
                  placeholder="Đơn tối thiểu"
                  value={newPromo.minOrder}
                  onChange={(e) =>
                    setNewPromo({
                      ...newPromo,
                      minOrder: parseFloat(e.target.value),
                    })
                  }
                  className="border border-gray-300 rounded px-3 py-2 col-span-1"
                />
                <input
                  type="number"
                  placeholder="Giới hạn dùng"
                  value={newPromo.usageLimit}
                  onChange={(e) =>
                    setNewPromo({
                      ...newPromo,
                      usageLimit: parseInt(e.target.value),
                    })
                  }
                  className="border border-gray-300 rounded px-3 py-2 col-span-1"
                />
                <button
                  type="submit"
                  className="text-white font-bold py-2 px-4 rounded transition bg-[#DC2626] hover:bg-[#991B1B] col-span-1"
                >
                  Thêm Mã
                </button>
              </form>
            </div>

            {/* Promos List */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
                Danh Sách Mã Giảm Giá
              </h2>
              <table className="w-full text-sm">
                <thead style={{ backgroundColor: "#DC262610" }}>
                  <tr>
                    <th className="px-4 py-3 text-left">Code</th>
                    <th className="px-4 py-3 text-left">Loại</th>
                    <th className="px-4 py-3 text-left">Giá Trị</th>
                    <th className="px-4 py-3 text-left">Đơn Tối Thiểu</th>
                    <th className="px-4 py-3 text-left">Hạn Dùng</th>
                    <th className="px-4 py-3 text-left">Thao Tác</th>
                  </tr>
                </thead>
                <tbody>
                  {promoCodes.map((promo) => (
                    <tr key={promo._id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 font-bold text-[#DC2626]">
                        {promo.code}
                      </td>
                      <td className="px-4 py-3">
                        {promo.type === "amount"
                          ? "Tiền mặt"
                          : promo.type === "percent"
                            ? "Phần trăm"
                            : "Freeship"}
                      </td>
                      <td className="px-4 py-3">
                        {promo.discount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        {promo.minOrder.toLocaleString()}₫
                      </td>
                      <td className="px-4 py-3">
                        {promo.expirationDate
                          ? new Date(promo.expirationDate).toLocaleDateString()
                          : "Vĩnh viễn"}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleDeletePromo(promo._id)}
                          className="px-3 py-1 rounded text-white text-xs font-bold bg-[#DC2626]"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {promoCodes.length === 0 && (
                <p className="text-center text-gray-400 py-4">
                  Chưa có mã giảm giá nào
                </p>
              )}
            </div>
          </div>
        )}

        {/* Stores Tab */}
        {activeTab === "stores" && (
          <div className="space-y-6">
            {/* Add Store Form */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
                Thêm Chi Nhánh Mới
              </h2>
              <form
                onSubmit={handleAddStore}
                className="grid grid-cols-5 gap-4"
              >
                <input
                  type="text"
                  placeholder="Tên chi nhánh"
                  value={newStore.name}
                  onChange={(e) =>
                    setNewStore({ ...newStore, name: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                  required
                />
                <input
                  type="text"
                  placeholder="Địa chỉ"
                  value={newStore.address}
                  onChange={(e) =>
                    setNewStore({ ...newStore, address: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                  required
                />
                <input
                  type="text"
                  placeholder="Số điện thoại"
                  value={newStore.phone}
                  onChange={(e) =>
                    setNewStore({ ...newStore, phone: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                  required
                />
                <input
                  type="text"
                  placeholder="Giờ mở cửa"
                  value={newStore.hours}
                  onChange={(e) =>
                    setNewStore({ ...newStore, hours: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                  required
                />
                <button
                  type="submit"
                  className="text-white font-bold py-2 px-4 rounded transition"
                  style={{ backgroundColor: "#DC2626" }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#991B1B")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#DC2626")
                  }
                >
                  Thêm
                </button>
              </form>
            </div>

            {/* Stores List */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
                Danh Sách Chi Nhánh
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stores.map((store) => (
                  <div
                    key={store.id}
                    className="border-2 border-gray-200 rounded-lg p-4"
                    style={{ borderColor: "#DC262633" }}
                  >
                    <h3
                      className="font-bold text-lg"
                      style={{ color: "#4A1D1D" }}
                    >
                      {store.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">
                      📍 {store.address}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      📞 {store.phone}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      🕒 {store.hours}
                    </p>
                    <button
                      onClick={() => handleDeleteStore(store.id)}
                      className="mt-3 px-3 py-1 rounded text-white text-xs font-bold"
                      style={{ backgroundColor: "#DC2626" }}
                    >
                      Xóa Chi Nhánh
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-6">
            {/* Add User Form */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
                Thêm Nhân Viên Mới
              </h2>
              <form onSubmit={handleAddUser} className="grid grid-cols-6 gap-4">
                <input
                  type="text"
                  placeholder="Tên đăng nhập"
                  value={newUser.username}
                  onChange={(e) =>
                    setNewUser({ ...newUser, username: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                  required
                />
                <input
                  type="password"
                  placeholder="Mật khẩu"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                  required
                />
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 py-2"
                >
                  <option value="staff">Nhân Viên</option>
                  <option value="manager">Quản Lý</option>
                  <option value="admin">Admin</option>
                </select>
                <button
                  type="submit"
                  className="text-white font-bold py-2 px-4 rounded transition"
                  style={{ backgroundColor: "#DC2626" }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#991B1B")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#DC2626")
                  }
                >
                  Thêm
                </button>
              </form>
            </div>

            {/* Users List */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "#4A1D1D" }}
              >
                Danh Sách Nhân Viên
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead style={{ backgroundColor: "#DC262610" }}>
                    <tr>
                      <th
                        className="px-4 py-3 text-left font-bold"
                        style={{ color: "#4A1D1D" }}
                      >
                        Tên Đăng Nhập
                      </th>
                      <th
                        className="px-4 py-3 text-left font-bold"
                        style={{ color: "#4A1D1D" }}
                      >
                        Email
                      </th>
                      <th
                        className="px-4 py-3 text-left font-bold"
                        style={{ color: "#4A1D1D" }}
                      >
                        Chức Vụ
                      </th>
                      <th
                        className="px-4 py-3 text-left font-bold"
                        style={{ color: "#4A1D1D" }}
                      >
                        Thao Tác
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">{user.username}</td>
                        <td className="px-4 py-3">{user.email}</td>
                        <td className="px-4 py-3">
                          <span
                            className="px-2 py-1 rounded text-white text-xs font-bold"
                            style={{
                              backgroundColor:
                                user.role === "admin"
                                  ? "#DC2626"
                                  : user.role === "manager"
                                    ? "#4A1D1D"
                                    : "#9CA3AF",
                            }}
                          >
                            {user.role === "admin"
                              ? "Admin"
                              : user.role === "manager"
                                ? "Quản Lý"
                                : "Nhân Viên"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="px-3 py-1 rounded text-white text-xs font-bold"
                            style={{ backgroundColor: "#DC2626" }}
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
