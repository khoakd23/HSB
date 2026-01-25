import React, { useState } from "react";
import API_BASE_URL from "../api";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    content: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert("Cảm ơn bạn! Thông tin liên hệ đã được gửi thành công.");
        setFormData({ fullName: "", email: "", phone: "", content: "" });
      } else {
        alert("Có lỗi xảy ra, vui lòng thử lại sau.");
      }
    } catch (err) {
      alert("Lỗi kết nối server.");
    }
  };

  // Tọa độ/Địa chỉ mẫu từ hình ảnh của bạn
  const companyAddress =
    "Số 1A14 đường Đông Tây 1, phường An Phú, thành phố Thủ Đức, thành phố Hồ Chí Minh";
  // Lưu ý: Nếu không có API Key, bạn có thể dùng link iframe trực tiếp như các phần trước.
  const simpleMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(companyAddress)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-[#fcfaf7] min-h-screen py-10 px-[5%]">
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto mb-6 text-sm text-gray-500 font-medium">
        <span className="hover:text-red-600 cursor-pointer">Trang chủ</span>
        <span className="mx-2">/</span>
        <span className="text-gray-800">Liên hệ</span>
      </nav>

      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* CỘT TRÁI: THÔNG TIN VÀ FORM */}
          <div className="p-8 md:p-12">
            <h1 className="text-3xl font-black text-gray-900 mb-6 uppercase tracking-tight">
              Công ty TNHH Cơm Ngon Siba
            </h1>

            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-map-marker-alt text-red-600"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">
                    Địa chỉ
                  </h4>
                  <p className="text-gray-600 text-[15px] leading-relaxed">
                    {companyAddress}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-phone-alt text-red-600"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">
                    Hotline
                  </h4>
                  <p className="text-red-600 font-black text-xl">1800 6263</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-envelope text-red-600"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">
                    Email
                  </h4>
                  <p className="text-gray-600 text-[15px]">
                    contact@sibafood.vn
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Liên hệ với chúng tôi
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="fullName"
                placeholder="Họ tên*"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 transition-all bg-gray-50"
                onChange={handleChange}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 transition-all bg-gray-50"
                  onChange={handleChange}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Số điện thoại*"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 transition-all bg-gray-50"
                  onChange={handleChange}
                />
              </div>
              <textarea
                name="content"
                rows="4"
                placeholder="Nhập nội dung*"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 transition-all bg-gray-50 resize-none"
                onChange={handleChange}
              ></textarea>
              <button
                type="submit"
                className="bg-[#e31837] hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-red-200 uppercase text-sm tracking-wider"
              >
                Gửi liên hệ của bạn
              </button>
            </form>
          </div>

          {/* CỘT PHẢI: BẢN ĐỒ */}
          <div className="h-[400px] lg:h-auto min-h-[500px] relative">
            <iframe
              src={simpleMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Siba Food Office Location"
              className="grayscale-[0.2] contrast-[1.1]"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
