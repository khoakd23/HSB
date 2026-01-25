import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";

export default function CustomerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/customer/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("customer", JSON.stringify(data.customer));
        navigate("/");
      } else {
        setError(data.message || "Đăng nhập thất bại");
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
        <p className="text-center text-gray-500 mb-8">Đăng Nhập Khách Hàng</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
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
            {loading ? "Đang xử lý..." : "Đăng Nhập"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Chưa có tài khoản?{" "}
          <button
            onClick={() => navigate("/customer/register")}
            className="font-bold transition"
            style={{ color: "#DC2626" }}
          >
            Đăng kí
          </button>
        </p>
      </div>
    </div>
  );
}
