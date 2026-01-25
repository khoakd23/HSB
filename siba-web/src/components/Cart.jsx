import React, { useState } from "react";
import API_BASE_URL from "../api/api";

const Cart = ({
  cart = [],
  onRemove,
  onUpdateQuantity,
  onNavigate,
  onOrderSuccess,
}) => {
  const [step, setStep] = useState("review"); // 'review' or 'checkout'
  const [location, setLocation] = useState("hanoi");
  const [shippingType, setShippingType] = useState("delivery"); // 'delivery' or 'pickup'
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [availablePromos, setAvailablePromos] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    paymentMethod: "cash", // Default
  });

  // Tự động điền info nếu đã login
  React.useEffect(() => {
    const customer = JSON.parse(localStorage.getItem("customer") || "null");
    if (customer) {
      setCustomerInfo({
        name: customer.name || "",
        phone: customer.phone || "",
        email: customer.email || "",
        address: customer.address?.street || "",
      });
    }
    fetchPromos();
  }, []);

  const fetchPromos = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/promocode/active`);
      const data = await res.json();
      setAvailablePromos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  // Định giá ship
  const shippingFees = {
    hanoi: 20000,
    saigon: 25000,
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + (item.finalPrice || item.price) * item.quantity,
    0,
  );
  const shipping =
    shippingType === "pickup"
      ? 0
      : location && shippingFees[location]
        ? shippingFees[location]
        : 0;

  // Tính discount
  const calculateDiscount = (promo, total) => {
    if (!promo || total < promo.minOrder) return 0;
    if (promo.type === "amount") return promo.discount;
    if (promo.type === "percent") return total * (promo.discount / 100);
    if (promo.type === "shipping") return shipping;
    return 0;
  };

  // Auto apply best promo
  const autoApplyPromo = () => {
    let bestPromo = null;
    let maxDiscount = 0;

    availablePromos.forEach((promo) => {
      const discount = calculateDiscount(promo, totalPrice);
      if (discount > maxDiscount) {
        maxDiscount = discount;
        bestPromo = promo;
      }
    });

    if (bestPromo) {
      setAppliedPromo(bestPromo);
      setPromoCode(bestPromo.code);
      alert(
        `✅ Đã áp dụng mã tốt nhất: ${bestPromo.code} (Giảm ${maxDiscount.toLocaleString()}₫)`,
      );
    } else {
      alert("Không có mã giảm giá nào phù hợp với đơn hàng này");
    }
  };

  // Kiểm tra và áp dụng mã giảm giá (Manual)
  const applyPromoCode = async () => {
    if (!promoCode.trim()) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/promocode/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: promoCode, orderAmount: totalPrice }),
      });
      const data = await res.json();

      if (res.ok) {
        setAppliedPromo(data);
        alert(`✅ Áp dụng mã giảm giá thành công!`);
      } else {
        alert(`❌ ${data.message}`);
        setAppliedPromo(null);
      }
    } catch (err) {
      alert("Lỗi kiểm tra mã");
    }
  };

  // Tính toán giá cuối cùng
  let discountAmount = appliedPromo
    ? calculateDiscount(appliedPromo, totalPrice)
    : 0;
  let finalPrice = totalPrice + shipping - discountAmount;
  finalPrice = Math.max(0, finalPrice);

  const handleCheckout = async () => {
    if (
      !customerInfo.name ||
      !customerInfo.phone ||
      (shippingType === "delivery" && !customerInfo.address)
    ) {
      alert("⚠️ Vui lòng điền đầy đủ thông tin");
      return;
    }

    const orderPayload = {
      items: cart.map((item) => ({
        menuItem: item._id,
        quantity: item.quantity,
        price: item.finalPrice || item.price,
        selectedOption: item.selectedOption,
        selectedToppings: item.selectedToppings,
      })),
      totalAmount: finalPrice,
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      customerEmail: customerInfo.email,
      paymentMethod: customerInfo.paymentMethod,
      location,
      shippingType,
      shippingFee: shipping,
      notes: `Giao đến: ${customerInfo.address}. Promo: ${promoCode || "none"}`,
    };

    try {
      // Lấy token nếu có
      const token = localStorage.getItem("token");
      const headers = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const response = await fetch("http://localhost:3001/api/order", {
        method: "POST",
        headers,
        body: JSON.stringify(orderPayload),
      });

      const data = await response.json();

      if (response.ok) {
        // Success Redirect
        if (onOrderSuccess)
          onOrderSuccess({ ...data.order, totalAmount: finalPrice }); // Update App state with latest order
        if (onNavigate) onNavigate("order-success");

        // Reset Cart
        localStorage.removeItem("siba_cart");
        // Note: We don't verify setCart here because component unmounts - Parent will update cart prop
      } else {
        alert(`❌ Lỗi đặt hàng: ${data.message}`);
      }
    } catch (err) {
      console.error("Lỗi kết nối:", err);
      alert("❌ Có lỗi xảy ra khi kết nối server");
    }
  };

  const handleRemove = (itemId) => {
    onRemove && onRemove(itemId);
  };

  const handleQuantityChange = (index, newQuantity) => {
    if (newQuantity > 0) {
      onUpdateQuantity && onUpdateQuantity(index, newQuantity);
    }
  };

  const handleSelectPromo = (promo) => {
    if (totalPrice >= promo.minOrder) {
      setPromoCode(promo.code);
      setAppliedPromo(promo);
    } else {
      alert(`Đơn hàng cần tối thiểu ${promo.minOrder.toLocaleString()}₫`);
    }
  };

  return (
    <div className="bg-[#fcfaf7] min-h-screen pb-10">
      {/* Header */}
      <div className="text-center py-12 px-4">
        <h1 className="text-4xl font-black text-[#4A1D1D] mb-4">
          🛒 Giỏ Hàng Của Bạn
        </h1>
        <p className="text-gray-600 text-lg">
          Kiểm tra và thanh toán đơn hàng của bạn
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-[5%]">
        {cart.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <p className="text-gray-500 text-xl mb-6">
              😢 Giỏ hàng của bạn trống
            </p>
            <button
              onClick={() => onNavigate && onNavigate("south-menu")}
              className="bg-[#DC2626] hover:bg-[#991B1B] text-white font-bold px-6 py-3 rounded-lg transition"
            >
              ← Quay Lại Thực Đơn
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Danh sách sản phẩm */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 mb-6">
                <div className="bg-[#4A1D1D] text-white p-4 font-bold grid grid-cols-12 gap-4 items-center">
                  <span className="col-span-5">Sản Phẩm</span>
                  <span className="col-span-2 text-center">Giá</span>
                  <span className="col-span-2 text-center">Số Lượng</span>
                  <span className="col-span-2 text-center">Thành Tiền</span>
                  <span className="col-span-1"></span>
                </div>

                <div className="divide-y">
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      className="p-4 grid grid-cols-12 gap-4 items-center hover:bg-red-50 transition"
                    >
                      <div className="col-span-5">
                        <h3 className="font-bold text-[#4A1D1D] mb-1">
                          {item.name}
                        </h3>
                        {item.selectedOption && (
                          <p className="text-xs font-bold text-gray-500">
                            Mức: {item.selectedOption}
                          </p>
                        )}
                        {item.selectedToppings?.length > 0 && (
                          <p className="text-xs text-blue-600 font-medium">
                            +{" "}
                            {item.selectedToppings
                              .map((t) => t.name)
                              .join(", ")}
                          </p>
                        )}
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-[11px] text-gray-400">📝</span>
                          <input
                            type="text"
                            value={item.note || ""}
                            onChange={(e) =>
                              onUpdateNote &&
                              onUpdateNote(index, e.target.value)
                            }
                            placeholder="Thêm ghi chú..."
                            className="text-[11px] italic text-gray-500 bg-transparent border-b border-transparent focus:border-red-200 focus:outline-none w-full"
                          />
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {item.description || "Món ăn"}
                        </p>
                      </div>
                      <span className="col-span-2 text-center text-red-600 font-bold">
                        {(item.finalPrice || item.price)?.toLocaleString(
                          "vi-VN",
                        )}
                        ₫
                      </span>
                      <div className="col-span-2 flex justify-center">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() =>
                              handleQuantityChange(index, item.quantity - 1)
                            }
                            className="px-2 py-1 hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span className="px-3 font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleQuantityChange(index, item.quantity + 1)
                            }
                            className="px-2 py-1 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <span className="col-span-2 text-center font-bold text-[#DC2626]">
                        {(
                          (item.finalPrice || item.price) * item.quantity
                        )?.toLocaleString("vi-VN")}
                        ₫
                      </span>
                      <button
                        onClick={() => handleRemove(item._id)}
                        className="col-span-1 text-red-600 hover:text-red-800 text-lg font-bold"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tóm tắt đơn hàng */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h2 className="text-xl font-black text-[#4A1D1D] mb-6">
                  Tóm Tắt Đơn Hàng
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Tạm tính:</span>
                    <span className="font-bold">
                      {totalPrice?.toLocaleString("vi-VN")}₫
                    </span>
                  </div>

                  {/* Shipping type selection */}
                  <div className="pt-2">
                    <div className="text-sm font-medium mb-2">
                      Hình thức nhận hàng:
                    </div>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="shippingType"
                        value="delivery"
                        checked={shippingType === "delivery"}
                        onChange={() => setShippingType("delivery")}
                      />
                      <span>Giao tận nơi (Tính phí ship)</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm mt-1">
                      <input
                        type="radio"
                        name="shippingType"
                        value="pickup"
                        checked={shippingType === "pickup"}
                        onChange={() => setShippingType("pickup")}
                      />
                      <span>Nhận tại cửa hàng (Miễn phí ship)</span>
                    </label>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-green-600">
                      <span>Giảm giá ({appliedPromo.code}):</span>
                      <span className="font-bold">
                        -{discountAmount.toLocaleString("vi-VN")}₫
                      </span>
                    </div>
                  )}

                  {shippingType === "delivery" && (
                    <div className="flex justify-between text-gray-600">
                      <span>
                        Phí ship ({location === "hanoi" ? "Hà Nội" : "Sài Gòn"}
                        ):
                      </span>
                      <span className="font-bold">
                        {shipping.toLocaleString("vi-VN")}₫
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center mb-6 text-lg">
                  <span className="font-bold text-[#4A1D1D]">Tổng Cộng:</span>
                  <span className="text-2xl font-black text-[#DC2626]">
                    {finalPrice.toLocaleString("vi-VN")}₫
                  </span>
                </div>

                {step === "review" ? (
                  <>
                    <button
                      onClick={() => setStep("checkout")}
                      className="w-full bg-[#DC2626] hover:bg-[#991B1B] text-white font-bold py-3 rounded-lg transition mb-3"
                    >
                      💳 Thanh Toán
                    </button>

                    <button
                      onClick={() => onNavigate && onNavigate("south-menu")}
                      className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 rounded-lg transition"
                    >
                      ← Tiếp Tục Mua
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleCheckout}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition mb-3"
                    >
                      ✓ Xác Nhận Đơn
                    </button>

                    <button
                      onClick={() => setStep("review")}
                      className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 rounded-lg transition"
                    >
                      ← Quay Lại
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Form thanh toán */}
      {step === "checkout" && cart.length > 0 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-black text-[#4A1D1D] mb-6">
              📍 Thông Tin Thanh Toán
            </h2>

            {/* Chọn địa điểm (hiển thị khi giao tận nơi) */}
            {shippingType === "delivery" && (
              <div className="mb-6">
                <label className="block font-bold text-[#4A1D1D] mb-3">
                  Chọn Thành Phố:
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setLocation("hanoi")}
                    className={`p-4 rounded-lg border-2 font-bold transition ${
                      location === "hanoi"
                        ? "border-[#DC2626] bg-red-50 text-[#DC2626]"
                        : "border-gray-300 text-gray-600 hover:border-[#DC2626]"
                    }`}
                  >
                    🏛️ Hà Nội
                    <span className="block text-sm">Ship: 20.000₫</span>
                  </button>
                  <button
                    onClick={() => setLocation("saigon")}
                    className={`p-4 rounded-lg border-2 font-bold transition ${
                      location === "saigon"
                        ? "border-[#DC2626] bg-red-50 text-[#DC2626]"
                        : "border-gray-300 text-gray-600 hover:border-[#DC2626]"
                    }`}
                  >
                    🌃 Sài Gòn
                    <span className="block text-sm">Ship: 25.000₫</span>
                  </button>
                </div>
              </div>
            )}

            {/* Mã giảm giá */}
            <div className="mb-6 border-t pt-4">
              <div className="flex justify-between items-center mb-3">
                <label className="font-bold text-[#4A1D1D]">Mã Giảm Giá:</label>
                <button
                  onClick={autoApplyPromo}
                  className="text-xs text-[#DC2626] font-bold border border-red-200 px-2 py-1 rounded hover:bg-red-50"
                >
                  ✨ Tự động chọn mã tốt nhất
                </button>
              </div>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="Nhập mã code"
                  className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
                />
                <button
                  onClick={applyPromoCode}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 rounded-lg transition"
                >
                  Áp Dụng
                </button>
              </div>

              {/* List Available Promos */}
              {availablePromos.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {availablePromos.map((promo) => (
                    <div
                      key={promo._id}
                      onClick={() => handleSelectPromo(promo)}
                      className={`border p-2 rounded cursor-pointer hover:border-[#DC2626] ${promo.code === promoCode ? "border-[#DC2626] bg-red-50" : "border-gray-200"}`}
                    >
                      <p className="font-bold text-[#DC2626] text-sm">
                        {promo.code}
                      </p>
                      <p className="text-xs text-gray-500">
                        {promo.type === "amount"
                          ? `Giảm ${promo.discount.toLocaleString()}₫`
                          : promo.type === "percent"
                            ? `Giảm ${promo.discount}%`
                            : "Freeship"}
                        {promo.minOrder > 0 &&
                          ` (Đơn > ${promo.minOrder.toLocaleString()}₫)`}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Thông tin khách hàng */}
            <div className="space-y-4 mb-6 pt-4 border-t">
              <div>
                <label className="block font-bold text-[#4A1D1D] mb-2">
                  Họ Tên:
                </label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, name: e.target.value })
                  }
                  placeholder="Nhập họ tên"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#4A1D1D] mb-2">
                  Số Điện Thoại:
                </label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, phone: e.target.value })
                  }
                  placeholder="Nhập số điện thoại"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#4A1D1D] mb-2">
                  Địa Chỉ Giao Hàng:
                </label>
                <input
                  type="text"
                  value={customerInfo.address}
                  onChange={(e) =>
                    setCustomerInfo({
                      ...customerInfo,
                      address: e.target.value,
                    })
                  }
                  placeholder="Nhập địa chỉ chi tiết"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#4A1D1D] mb-2">
                  Email (Nhận hóa đơn):
                </label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, email: e.target.value })
                  }
                  placeholder="Nhập email của bạn"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626]"
                />
              </div>

              {/* Phương Thức Thanh Toán */}
              <div className="space-y-4 mb-6 pt-4 border-t">
                <label className="block font-bold text-[#4A1D1D] mb-2">
                  Phương Thức Thanh Toán:
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() =>
                      setCustomerInfo({
                        ...customerInfo,
                        paymentMethod: "cash",
                      })
                    }
                    className={`p-4 rounded-xl border-2 flex items-center justify-center gap-2 transition ${
                      customerInfo.paymentMethod === "cash"
                        ? "border-green-600 bg-green-50 text-green-700"
                        : "border-gray-200 hover:border-green-600"
                    }`}
                  >
                    <i className="fas fa-money-bill-wave text-xl"></i>
                    <span className="font-bold">Tiền Mặt</span>
                  </button>
                  <button
                    onClick={() =>
                      setCustomerInfo({
                        ...customerInfo,
                        paymentMethod: "momo",
                      })
                    }
                    className={`p-4 rounded-xl border-2 flex items-center justify-center gap-2 transition ${
                      customerInfo.paymentMethod === "momo"
                        ? "border-[#A50064] bg-pink-50 text-[#A50064]"
                        : "border-gray-200 hover:border-[#A50064]"
                    }`}
                  >
                    <img
                      src="/images/momo.svg"
                      className="w-6 h-6 object-contain"
                      alt="MoMo"
                    />
                    <span className="font-bold">Ví MoMo</span>
                  </button>
                </div>
              </div>

              {/* Nút hành động */}
              <div className="flex gap-4">
                <button
                  onClick={() => setStep("review")}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-3 rounded-lg transition"
                >
                  ← Quay Lại
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition"
                >
                  ✓ Hoàn Thành Thanh Toán
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
