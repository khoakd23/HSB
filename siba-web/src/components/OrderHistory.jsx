import React, { useState, useEffect } from 'react';

export default function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            const savedToken = localStorage.getItem('token');

            if (!savedToken) {
                setError('Vui lòng đăng nhập để xem lịch sử đơn hàng.');
                setLoading(false);
                return;
            }

            try {
                const res = await fetch('http://localhost:3001/api/order/my-orders', {
                    headers: {
                        'Authorization': `Bearer ${savedToken}`
                    }
                });
                if (!res.ok) throw new Error('Không thể tải lịch sử đơn hàng');
                const data = await res.json();
                setOrders(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const statusMap = {
        'pending': { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-700' },
        'confirmed': { label: 'Đã xác nhận', color: 'bg-blue-100 text-blue-700' },
        'preparing': { label: 'Đang chuẩn bị', color: 'bg-orange-100 text-orange-700' },
        'shipping': { label: 'Đang giao hàng', color: 'bg-indigo-100 text-indigo-700' },
        'completed': { label: 'Đã hoàn thành', color: 'bg-green-100 text-green-700' },
        'cancelled': { label: 'Đã hủy', color: 'bg-red-100 text-red-700' }
    };

    if (loading) return <div className="p-10 text-center">Đang tải...</div>;
    if (error) return <div className="p-10 text-center text-red-600 font-bold">{error}</div>;

    return (
        <div className="min-h-screen pt-24 pb-10 px-4 max-w-5xl mx-auto">
            <h1 className="text-3xl font-black text-[#4A1D1D] mb-8">📦 Đơn Hàng Của Tôi</h1>

            {orders.length === 0 ? (
                <div className="text-center text-gray-500 py-10 bg-white rounded-xl shadow-sm">
                    <p>Bạn chưa có đơn hàng nào.</p>
                    <a href="/" className="text-[#DC2626] font-bold mt-4 inline-block hover:underline">Đặt món ngay</a>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map(order => (
                        <div key={order._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center flex-wrap gap-4">
                                <div className="flex gap-4 text-sm text-gray-600">
                                    <div>
                                        <span className="block text-xs uppercase text-gray-400">Đơn hàng</span>
                                        <span className="font-bold text-gray-900">{order.orderNumber}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-400">Ngày đặt</span>
                                        <span className="font-bold text-gray-900">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-400">Tổng tiền</span>
                                        <span className="font-black text-[#DC2626] font-mono text-lg">{order.totalAmount.toLocaleString()}₫</span>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${statusMap[order.status]?.color || 'bg-gray-100'}`}>
                                    {statusMap[order.status]?.label || order.status}
                                </span>
                            </div>

                            <div className="p-6">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex gap-4 mb-4 last:mb-0">
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                            {/* If we have item image, show it. If not, placeholder */}
                                            {item.menuItem?.image ? (
                                                <img src={item.menuItem.image} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-300"><i className="fas fa-utensils"></i></div>
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800">{item.menuItem?.name || 'Món đã xóa'}</h4>
                                            <p className="text-sm text-gray-500">x{item.quantity}</p>
                                        </div>
                                        <div className="ml-auto font-bold text-gray-700">
                                            {(item.price * item.quantity).toLocaleString()}₫
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
