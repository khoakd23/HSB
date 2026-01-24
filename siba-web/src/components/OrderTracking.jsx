import React, { useState } from 'react';

export default function OrderTracking({ onNavigate }) {
    const [orderId, setOrderId] = useState('');
    const [order, setOrder] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleTrack = async (e) => {
        e.preventDefault();
        if (!orderId.trim()) return;

        setLoading(true);
        setError('');
        setOrder(null);

        try {
            const response = await fetch(`http://localhost:3001/api/order/${orderId}`);
            if (response.ok) {
                const data = await response.json();
                setOrder(data);
            } else {
                setError('Không tìm thấy đơn hàng. Vui lòng kiểm tra lại Mã Đơn Hàng.');
            }
        } catch (err) {
            setError('Lỗi kết nối server.');
        } finally {
            setLoading(false);
        }
    };

    const statusMap = {
        'pending': { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-700', icon: 'fa-clock' },
        'confirmed': { label: 'Đã xác nhận', color: 'bg-blue-100 text-blue-700', icon: 'fa-check-circle' },
        'preparing': { label: 'Đang chuẩn bị', color: 'bg-orange-100 text-orange-700', icon: 'fa-fire' },
        'waiting_ship': { label: 'Đợi shipper', color: 'bg-purple-100 text-purple-700', icon: 'fa-box' },
        'shipping': { label: 'Đang giao hàng', color: 'bg-indigo-100 text-indigo-700', icon: 'fa-motorcycle' },
        'completed': { label: 'Đã hoàn thành', color: 'bg-green-100 text-green-700', icon: 'fa-star' },
        'cancelled': { label: 'Đã hủy', color: 'bg-red-100 text-red-700', icon: 'fa-times' },
        'returned': { label: 'Hoàn trả', color: 'bg-gray-100 text-gray-700', icon: 'fa-undo' }
    };

    return (
        <div className="min-h-screen pt-20 pb-10 px-4 bg-[#fcfaf7]">
            <div className="max-w-xl mx-auto">
                <h1 className="text-3xl font-black text-[#4A1D1D] text-center mb-8">📦 Theo Dõi Đơn Hàng</h1>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                    <form onSubmit={handleTrack} className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Nhập Mã Đơn Hàng (VD: ORD-173...)"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#DC2626]"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-[#DC2626] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#991B1B] transition disabled:opacity-50"
                        >
                            {loading ? '...' : 'Tra Cứu'}
                        </button>
                    </form>
                    {error && <p className="text-red-600 mt-3 text-sm">{error}</p>}
                </div>

                {order && (
                    <div className="bg-white rounded-xl shadow-lg border-t-4 border-[#DC2626] overflow-hidden animate-fadeIn">
                        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-500">Đơn hàng</p>
                                <p className="font-bold text-lg text-[#4A1D1D]">{order.orderNumber}</p>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 ${statusMap[order.status]?.color || 'bg-gray-100'}`}>
                                <i className={`fas ${statusMap[order.status]?.icon}`}></i>
                                {statusMap[order.status]?.label || order.status}
                            </div>
                        </div>

                        <div className="p-6">
                            {/* Progress Bar (Simple Visual) */}
                            <div className="flex justify-between items-center mb-8 text-xs text-gray-400 relative">
                                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -z-10"></div>
                                {['pending', 'preparing', 'shipping', 'completed'].map((step, index) => {
                                    const currentIdx = ['pending', 'preparing', 'shipping', 'completed'].indexOf(order.status === 'confirmed' ? 'pending' : order.status === 'waiting_ship' ? 'preparing' : order.status);
                                    const stepIdx = index;
                                    const active = stepIdx <= currentIdx || order.status === 'completed';
                                    return (
                                        <div key={step} className="flex flex-col items-center gap-1 bg-white px-2">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${active ? 'border-[#DC2626] bg-[#DC2626] text-white' : 'border-gray-300 bg-white'}`}>
                                                {index + 1}
                                            </div>
                                            <span className={active ? 'text-[#DC2626] font-bold' : ''}>
                                                {step === 'pending' ? 'Đặt hàng' : step === 'preparing' ? 'Chuẩn bị' : step === 'shipping' ? 'Giao hàng' : 'Nhận hàng'}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Thời gian đặt:</span>
                                    <span className="font-bold">{new Date(order.createdAt).toLocaleString('vi-VN')}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Khách hàng:</span>
                                    <span className="font-bold">{order.customerName}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Địa chỉ:</span>
                                    <span className="font-bold text-right w-2/3">{order.notes?.split('Giao đến: ')[1]?.split('. Promo')[0] || '---'}</span>
                                </div>
                                <div className="pt-4 border-t border-gray-100">
                                    <p className="font-bold mb-2">Chi tiết món ăn:</p>
                                    {order.items.map((item, i) => (
                                        <div key={i} className="flex justify-between text-sm mb-1">
                                            <span>{item.quantity}x {item.menuItem?.name || 'Món ăn'}</span>
                                            <span>{(item.quantity * item.price).toLocaleString()}₫</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <span className="font-bold text-lg">Tổng tiền</span>
                                    <span className="font-black text-xl text-[#DC2626]">{order.totalAmount.toLocaleString()}₫</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 text-center">
                            <div className="flex flex-col gap-2">
                                <button onClick={() => onNavigate('contact')} className="text-[#DC2626] font-bold text-sm hover:underline">
                                    Liên hệ hỗ trợ đơn hàng
                                </button>
                                {localStorage.getItem('customer') && (
                                    <button onClick={() => onNavigate('customer/history')} className="text-gray-500 text-xs hover:underline">
                                        Xem tất cả đơn hàng của bạn
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
