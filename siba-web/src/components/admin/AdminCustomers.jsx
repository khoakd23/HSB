import React, { useState, useEffect } from "react";
import API_BASE_URL from "../../api";

const AdminCustomers = () => {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "staff",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/admin`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        setUsers(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/admin/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newUser),
      });

      if (res.ok) {
        alert("Thêm nhân viên thành công!");
        setNewUser({ username: "", email: "", password: "", role: "staff" });
        fetchUsers();
      } else {
        const err = await res.json();
        alert(`Lỗi: ${err.message}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:3001/api/admin/${userId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          fetchUsers();
        } else {
          const err = await res.json();
          alert(err.message);
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Add User Form */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
        <h2
          className="text-xl font-bold mb-4 flex items-center gap-2"
          style={{ color: "#4A1D1D" }}
        >
          <i className="fas fa-user-plus"></i> Thêm Nhân Viên Mới
        </h2>
        <form
          onSubmit={handleAddUser}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          <input
            type="text"
            placeholder="Tên đăng nhập"
            value={newUser.username}
            onChange={(e) =>
              setNewUser({ ...newUser, username: e.target.value })
            }
            className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-red-500"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-red-500"
            required
          />
          <input
            type="password"
            placeholder="Mật khẩu"
            value={newUser.password}
            onChange={(e) =>
              setNewUser({ ...newUser, password: e.target.value })
            }
            className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-red-500"
            required
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-red-500 bg-white"
          >
            <option value="staff">Nhân Viên</option>
            <option value="cashier">Thu Ngân (Cashier)</option>
            <option value="kitchen">Bếp (Kitchen)</option>
            <option value="manager">Quản Lý</option>
            <option value="admin">Admin</option>
          </select>
          <button
            type="submit"
            className="text-white font-bold py-2 px-4 rounded transition bg-[#DC2626] hover:bg-[#991B1B] shadow-sm flex items-center justify-center gap-2"
          >
            <i className="fas fa-plus"></i> Thêm
          </button>
        </form>
      </div>

      {/* Users List */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
        <h2
          className="text-xl font-bold mb-4 flex items-center gap-2"
          style={{ color: "#4A1D1D" }}
        >
          <i className="fas fa-users-cog"></i> Danh Sách Nhân Viên
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#4A1D1D] text-white">
              <tr>
                <th className="px-6 py-4 font-bold">Tên Đăng Nhập</th>
                <th className="px-6 py-4 font-bold">Email</th>
                <th className="px-6 py-4 font-bold">Chức Vụ</th>
                <th className="px-6 py-4 font-bold">Ngày Tạo</th>
                <th className="px-6 py-4 font-bold text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-red-50/50 transition duration-150"
                >
                  <td className="px-6 py-4 font-bold text-gray-700">
                    {user.username}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                            ${
                                              user.role === "admin"
                                                ? "bg-red-100 text-red-800"
                                                : user.role === "manager"
                                                  ? "bg-purple-100 text-purple-800"
                                                  : user.role === "cashier"
                                                    ? "bg-green-100 text-green-800"
                                                    : user.role === "kitchen"
                                                      ? "bg-orange-100 text-orange-800"
                                                      : "bg-gray-100 text-gray-800"
                                            }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleDeleteUser(user._id)}
                      className="text-red-600 hover:text-red-900 transition-colors p-2 rounded-full hover:bg-red-50"
                      title="Xóa nhân viên"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && !loading && (
            <div className="p-8 text-center text-gray-500">
              Chưa có nhân viên nào.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCustomers;
