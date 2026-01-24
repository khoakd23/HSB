import React, { useEffect, useState } from "react";

export default function OrderSuccess({ order, onNavigate }) {
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    if (timeLeft === 0) {
      onNavigate("home");
    }

    return () => clearInterval(timer);
  }, [timeLeft, onNavigate]);

  if (!order)
    return (
      <div className="p-10 text-center">Không tìm thấy thông tin đơn hàng</div>
    );

  return (
    <div className="min-h-screen bg-[#fcfaf7] pt-24 pb-12 px-4 flex flex-col items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full text-center border-t-8 border-green-600 animate-fadeIn">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fas fa-check text-4xl"></i>
        </div>

        <h1 className="text-3xl font-black text-[#4A1D1D] mb-2">
          Đặt Hàng Thành Công!
        </h1>
        <p className="text-gray-500 mb-8">
          Cảm ơn bạn đã tin tưởng lựa chọn Cơm Ngon Siba
        </p>

        <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
          <div className="flex justify-between mb-3 pb-3 border-b border-gray-200">
            <span className="text-gray-600">Mã đơn hàng:</span>
            <span className="font-bold text-[#DC2626] text-lg">
              {order.orderNumber}
            </span>
          </div>
          <div className="flex justify-between mb-3">
            <span className="text-gray-600">Khách hàng:</span>
            <span className="font-bold text-[#4A1D1D]">
              {order.customerName}
            </span>
          </div>
          <div className="flex justify-between mb-3">
            <span className="text-gray-600">Tổng tiền:</span>
            <span className="font-bold text-[#4A1D1D] text-xl">
              {order.totalAmount?.toLocaleString()}₫
            </span>
          </div>
          <p className="text-sm text-gray-500 italic mt-4 text-center">
            Bạn có thể theo dõi trạng thái đơn hàng trong phần "Lịch sử đơn
            hàng"
          </p>
        </div>

        {/* MOMO PAYMENT SECTION */}
        {order.paymentMethod === "momo" && (
          <div className="bg-[#A50064]/5 border-2 border-[#A50064]/20 rounded-xl p-6 mb-8 animate-bounce-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img
                src="/images/momo.svg"
                className="w-8 h-8 rounded"
                alt="MoMo"
              />
              <h3 className="text-xl font-black text-[#A50064]">
                Thanh Toán MoMo
              </h3>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm inline-block mb-4">
              {/* QR Code Simulation (VietQR or similar style) */}
              <img
                src={`https://img.vietqr.io/image/momo-0909999999-compact2.png?amount=${order.totalAmount}&addInfo=${order.orderNumber}&accountName=SIBA%20FOOD`}
                alt="Momo QR"
                className="w-48 h-48 object-contain"
              />
            </div>

            <p className="text-sm font-bold text-gray-700 mb-1">
              Quét mã để thanh toán
            </p>
            <p className="text-xs text-gray-500 mb-4">
              Nội dung:{" "}
              <span className="font-bold text-[#A50064]">
                {order.orderNumber}
              </span>
            </p>

            <button
              onClick={() =>
                alert("Đã xác nhận thanh toán thành công! (Mô phỏng)")
              }
              className="bg-[#A50064] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#80004d] transition shadow-lg shadow-pink-200"
            >
              <i className="fas fa-check-circle mr-2"></i>
              Tôi Đã Thanh Toán
            </button>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={() => onNavigate("home")}
            className="w-full bg-[#DC2626] text-white font-bold py-3 rounded-xl hover:bg-[#991B1B] transition shadow-lg shadow-red-200"
          >
            Về Trang Chủ ({timeLeft}s)
          </button>
          <button
            onClick={() => onNavigate("tracking")}
            className="w-full bg-white text-gray-600 font-bold py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
          >
            Theo Dõi Đơn Hàng
          </button>
        </div>
      </div>
    </div>
  );
}
