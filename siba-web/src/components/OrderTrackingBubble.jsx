import React, { useState, useEffect } from "react";

const OrderTrackingBubble = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [orderId, setOrderId] = useState("");
    const [orderData, setOrderData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [recentOrders, setRecentOrders] = useState(() => {
        const saved = localStorage.getItem("siba_recent_tracks");
        return saved ? JSON.parse(saved) : [];
    });

    const statusMap = {
        'pending': { label: 'Chờ xác nhận', color: 'text-yellow-600', icon: 'fa-clock' },
        'confirmed': { label: 'Đã xác nhận', color: 'text-blue-600', icon: 'fa-check-circle' },
        'preparing': { label: 'Đang chuẩn bị', color: 'text-orange-600', icon: 'fa-fire' },
        'waiting_ship': { label: 'Đợi shipper', color: 'text-purple-600', icon: 'fa-box' },
        'shipping': { label: 'Đang giao hàng', color: 'text-indigo-600', icon: 'fa-motorcycle' },
        'completed': { label: 'Đã hoàn thành', color: 'text-green-600', icon: 'fa-star' },
        'cancelled': { label: 'Đã hủy', color: 'text-red-600', icon: 'fa-times' },
        'returned': { label: 'Hoàn trả', color: 'text-gray-600', icon: 'fa-undo' }
    };

    const handleTrack = async (id) => {
        const targetId = id || orderId;
        if (!targetId.trim()) return;

        setLoading(true);
        setError("");
        setOrderData(null);

        try {
            const trimmedId = targetId.trim();
            const res = await fetch(`http://localhost:3001/api/order/${encodeURIComponent(trimmedId)}`);
            if (res.ok) {
                const data = await res.json();
                setOrderData(data);

                // Save to recent
                const newRecent = [trimmedId, ...recentOrders.filter(o => o !== trimmedId)].slice(0, 5);
                setRecentOrders(newRecent);
                localStorage.setItem("siba_recent_tracks", JSON.stringify(newRecent));
            } else {
                setError("Không tìm thấy đơn hàng. Vui lòng kiểm tra lại mã.");
            }
        } catch (err) {
            setError("Lỗi kết nối server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3 font-sans">

            {/* Tracking Window */}
            {isOpen && (
                <div className="bg-white w-80 max-h-[450px] rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-fadeIn mb-2">
                    {/* Header */}
                    <div className="bg-[#4A1D1D] p-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-2">
                            <i className="fas fa-box-open text-lg"></i>
                            <h3 className="font-bold text-sm">Kiểm tra đơn hàng</h3>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 rounded-full w-6 h-6 flex items-center justify-center transition">
                            <i className="fas fa-times"></i>
                        </button>
                    </div>

                    <div className="p-4 overflow-y-auto bg-gray-50 flex-1">
                        {/* Input Area */}
                        <div className="flex gap-2 mb-4">
                            <input
                                type="text"
                                value={orderId}
                                onChange={e => setOrderId(e.target.value)}
                                placeholder="Nhập mã ORD-..."
                                className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                            />
                            <button
                                onClick={() => handleTrack()}
                                disabled={loading || !orderId.trim()}
                                className="bg-[#DC2626] text-white px-3 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-[#b91c1c] disabled:opacity-50 transition"
                            >
                                {loading ? <i className="fas fa-spinner animate-spin"></i> : "Tìm"}
                            </button>
                        </div>

                        {error && <p className="text-red-500 text-xs mb-3 italic">⚠️ {error}</p>}

                        {/* Recent Tracks */}
                        {!orderData && recentOrders.length > 0 && (
                            <div className="mb-4">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Tìm kiếm gần đây</p>
                                <div className="flex flex-wrap gap-2">
                                    {recentOrders.map((id, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => { setOrderId(id); handleTrack(id); }}
                                            className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded-full hover:border-[#DC2626] hover:text-[#DC2626] transition"
                                        >
                                            {id.slice(0, 12)}...
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Order Result */}
                        {orderData && (
                            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm animate-fadeIn">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="font-bold text-xs text-gray-500">Mã đơn: {orderData.orderNumber.slice(0, 15)}...</span>
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${statusMap[orderData.status]?.color.replace('text', 'bg').replace('-600', '-100') || 'bg-gray-100'}`}>
                                        {statusMap[orderData.status]?.label || orderData.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${statusMap[orderData.status]?.color.replace('text', 'bg').replace('-600', '-100')}`}>
                                        <i className={`fas ${statusMap[orderData.status]?.icon} ${statusMap[orderData.status]?.color}`}></i>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-800">
                                            {orderData.status === 'completed' ? 'Giao hàng thành công' :
                                                orderData.status === 'shipping' ? 'Đang trên đường giao' :
                                                    orderData.status === 'preparing' ? 'Bếp đang nấu' : 'Đang xử lý'}
                                        </p>
                                        <p className="text-[10px] text-gray-400">{new Date(orderData.updatedAt || orderData.createdAt).toLocaleString('vi-VN')}</p>
                                    </div>
                                </div>
                                <div className="border-t border-gray-50 pt-2">
                                    <p className="text-[10px] font-bold text-gray-400 mb-1">Chi tiết gọn:</p>
                                    <div className="max-h-20 overflow-y-auto">
                                        {orderItems && orderData.items.map((it, i) => (
                                            <p key={i} className="text-[10px] text-gray-600 flex justify-between">
                                                <span>{it.quantity}x {it.menuItem?.name || 'Món ăn'}</span>
                                            </p>
                                        ))}
                                    </div>
                                </div>
                                <div className="border-t border-gray-50 mt-2 pt-2 flex justify-between items-center">
                                    <span className="text-xs font-bold">Tổng tiền:</span>
                                    <span className="text-sm font-black text-[#DC2626]">{orderData.totalAmount.toLocaleString()}₫</span>
                                </div>
                            </div>
                        )}

                        {!orderData && !error && (
                            <div className="py-8 text-center text-gray-400">
                                <i className="fas fa-search text-3xl mb-3 opacity-20"></i>
                                <p className="text-xs">Nhập mã đơn hàng để<br />theo dõi trạng thái ngay!</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${isOpen ? 'bg-gray-200 text-gray-600' : 'bg-[#4A1D1D] text-white'}`}
            >
                {isOpen ? <i className="fas fa-times text-xl"></i> : <i className="fas fa-box text-2xl"></i>}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-[#DC2626] text-[8px] items-center justify-center font-bold">!</span>
                    </span>
                )}
            </button>
        </div>
    );
};

export default OrderTrackingBubble;
