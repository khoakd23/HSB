import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";

export default function CustomerRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: {
      street: "",
      district: "",
      zipCode: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address_")) {
      const field = name.replace("address_", "");
      setFormData({
        ...formData,
        address: { ...formData.address, [field]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu không khớp!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/customer/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          address: formData.address,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("customer", JSON.stringify(data.customer));
        navigate("/");
      } else {
        setError(data.message || "Đăng kí thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#F3F4F6" }}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-8">
        <h1
          className="text-3xl font-bold text-center mb-2"
          style={{ color: "#4A1D1D" }}
        >
          SIBA
        </h1>
        <p className="text-center text-gray-500 mb-8">Đăng Kí Tài Khoản</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Họ và tên"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Số điện thoại"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Xác nhận mật khẩu"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="text"
            name="address_street"
            placeholder="Địa chỉ"
            value={formData.address.street}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
          />

          <input
            type="text"
            name="address_district"
            placeholder="Quận/Huyện"
            value={formData.address.district}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
          />

          <input
            type="text"
            name="address_zipCode"
            placeholder="Mã bưu chính"
            value={formData.address.zipCode}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white font-bold py-2 px-4 rounded transition"
            style={{ backgroundColor: "#DC2626" }}
            onMouseEnter={(e) =>
              !loading && (e.target.style.backgroundColor = "#991B1B")
            }
            onMouseLeave={(e) =>
              !loading && (e.target.style.backgroundColor = "#DC2626")
            }
          >
            {loading ? "Đang xử lý..." : "Đăng Kí"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Đã có tài khoản?{" "}
          <button
            onClick={() => navigate("/customer/login")}
            className="font-bold transition"
            style={{ color: "#DC2626" }}
          >
            Đăng nhập
          </button>
        </p>
      </div>
    </div>
  );
}
