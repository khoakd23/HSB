import React, { useState, useEffect } from "react";

const AdminNews = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
  });
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/news");
      const data = await res.json();
      setNewsList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const f = e.target.files && e.target.files[0];
    setFile(f || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!file) {
        alert("Vui lòng chọn ảnh từ máy local trước khi đăng tin.");
        setIsSubmitting(false);
        return;
      }

      const fd = new FormData();
      fd.append("title", formData.title);
      fd.append("description", formData.description);
      fd.append("content", formData.content);
      fd.append("image", file);

      const res = await fetch("http://localhost:3001/api/news", {
        method: "POST",
        body: fd,
      });

      if (res && res.ok) {
        alert("✅ Đăng tin thành công!");
        setFormData({ title: "", description: "", content: "" });
        setFile(null);
        const input = document.getElementById("news-image-file");
        if (input) input.value = "";
        fetchNews(); // Reload list
      } else {
        alert("❌ Đăng tin thất bại");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối server");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa tin này?")) return;

    try {
      const res = await fetch(`http://localhost:3001/api/news/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setNewsList(newsList.filter((news) => news._id !== id));
      } else {
        alert("❌ Xóa thất bại");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-6 text-[#4A1D1D]">
        📰 Quản Lý Tin Tức
      </h2>

      {/* CREATE FORM */}
      <div className="mb-10 p-6 bg-gray-50 rounded-xl border border-gray-200">
        <h3 className="font-bold mb-4 text-lg">Đăng Tin Mới</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Tiêu đề
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#4A1D1D]"
                placeholder="Nhập tiêu đề bài viết"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Ảnh (Chọn file từ máy hoặc dán URL)
              </label>
              <div className="flex flex-col gap-2">
                <input
                  id="news-image-file"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full"
                />
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#4A1D1D]"
                  placeholder="Hoặc dán URL ảnh (https://...)"
                />
                <p className="text-xs text-gray-400">
                  Nếu chọn file thì sẽ ưu tiên file upload từ máy.
                </p>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Mô tả ngắn
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#4A1D1D]"
              rows="2"
              placeholder="Mô tả tóm tắt nội dung..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#4A1D1D] text-white font-bold py-2 px-6 rounded-lg hover:bg-red-800 transition"
          >
            {isSubmitting ? "Đang xử lý..." : "Đăng Tin"}
          </button>
        </form>
      </div>

      {/* NEWS LIST */}
      <div>
        <h3 className="font-bold mb-4 text-lg">
          Danh Sách Tin Tức ({newsList.length})
        </h3>
        {loading ? (
          <p>Đang tải...</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {newsList.map((news) => (
              <div
                key={news._id}
                className="flex gap-4 p-4 border rounded-lg hover:shadow-md transition bg-white items-center"
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-24 h-24 object-cover rounded-lg bg-gray-200"
                />
                <div className="flex-1">
                  <h4 className="font-bold text-[#4A1D1D] text-lg">
                    {news.title}
                  </h4>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {news.description}
                  </p>
                  <span className="text-xs text-gray-400 mt-1 block">
                    {new Date(news.createdAt).toLocaleDateString("vi-VN")}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(news._id)}
                  className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-200 transition"
                >
                  Xóa
                </button>
              </div>
            ))}
            {newsList.length === 0 && (
              <p className="text-gray-500 italic">Chưa có tin tức nào.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminNews;
