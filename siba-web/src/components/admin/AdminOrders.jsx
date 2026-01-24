import React, { useState, useEffect } from 'react';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch('http://localhost:3001/api/order', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await res.json();
            setOrders(Array.isArray(data) ? data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) : []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateOrderStatus = async (orderId, newStatus, reason = null) => {
        const token = localStorage.getItem('token');
        try {
            const body = { status: newStatus };
            if (reason) body.notes = reason;

            const res = await fetch(`http://localhost:3001/api/order/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(body)
            });
            if (res.ok) {
                setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus, notes: reason || o.notes } : o));
            }
        } catch (err) {
            console.error(err);
            alert('Lỗi cập nhật trạng thái');
        }
    };

    const handleUpdatePaymentStatus = async (orderId, newStatus) => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`http://localhost:3001/api/order/${orderId}/payment`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ paymentStatus: newStatus })
            });
            if (res.ok) {
                setOrders(orders.map(o => o._id === orderId ? { ...o, paymentStatus: newStatus } : o));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const steps = [
        { key: 'pending', label: 'Chờ duyệt', color: 'bg-gray-500' },
        { key: 'confirmed', label: 'Đã nhận', color: 'bg-blue-500' },
        { key: 'preparing', label: 'Đang làm', color: 'bg-orange-500' },
        { key: 'waiting_ship', label: 'Chờ ship', color: 'bg-yellow-500' },
        { key: 'shipping', label: 'Đang giao', color: 'bg-purple-500' },
        { key: 'completed', label: 'Hoàn tất', color: 'bg-green-600' }
    ];

    const getNextStep = (currentStatus) => {
        const index = steps.findIndex(s => s.key === currentStatus);
        if (index >= 0 && index < steps.length - 1) {
            return steps[index + 1];
        }
        return null;
    };

    // Helper to calculate progress percentage for Progress Bar
    const getProgress = (status) => {
        if (status === 'cancelled' || status === 'returned') return 0;
        const index = steps.findIndex(s => s.key === status);
        return index >= 0 ? ((index + 1) / steps.length) * 100 : 0;
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-6" style={{ color: '#4A1D1D' }}>Quản Lý Đơn Hàng (Quy Trình)</h2>

            <div className="space-y-6">
                {orders.map((order) => {
                    const nextStep = getNextStep(order.status);
                    const progress = getProgress(order.status);
                    const isCancelled = order.status === 'cancelled' || order.status === 'returned';

                    return (
                        <div key={order._id} className="border rounded-xl p-6 shadow-sm hover:shadow-md transition bg-gray-50/50">
                            {/* Header Info */}
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-black text-lg text-[#DC2626] font-mono">{order.orderNumber}</span>
                                        <span className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString('vi-VN')}</span>
                                    </div>
                                    <p className="font-bold text-[#4A1D1D] mt-1 text-sm">{order.customerName} - {order.customerPhone}</p>
                                    <p className="text-xs text-gray-500 italic mt-1 bg-white px-2 py-1 rounded border border-gray-100 italic">
                                        <i className="fas fa-comment shadow-sm mr-2 text-gray-300"></i>
                                        {order.notes || 'Không có ghi chú'}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-black text-xl text-[#DC2626]">{order.totalAmount.toLocaleString()}₫</p>
                                    <div className="flex flex-col items-end mt-1">
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${order.paymentMethod === 'momo' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {order.paymentMethod === 'momo' ? 'Ví Momo' : (order.paymentMethod === 'delivery' || order.paymentMethod === 'cash') ? 'Khi nhận hàng' : order.paymentMethod}
                                        </span>
                                        <span className={`text-xs font-black px-3 py-1 rounded-full mt-1 border ${order.paymentStatus === 'paid'
                                            ? 'bg-green-500 text-white border-green-600 shadow-sm'
                                            : 'bg-white text-orange-600 border-orange-200'
                                            }`}>
                                            {order.paymentStatus === 'paid' ? '✓ ĐÃ THANH TOÁN' : '⚠ CHƯA THANH TOÁN'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Items List */}
                            <div className="mb-4 pl-4 border-l-2 border-red-200">
                                {order.items.map((item, idx) => (
                                    <p key={idx} className="text-sm text-gray-700">
                                        <span className="font-bold">{item.quantity}x</span> {item.menuItem?.name || 'Món đã xóa'}
                                    </p>
                                ))}
                            </div>

                            {/* Process Bar */}
                            <div className="mb-4">
                                <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">
                                    {steps.map(step => (
                                        <span key={step.key} className={order.status === step.key ? 'text-[#DC2626]' : ''}>
                                            {step.label}
                                        </span>
                                    ))}
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-500 ease-out ${isCancelled ? 'bg-red-500' : 'bg-[#DC2626]'}`}
                                        style={{ width: `${isCancelled ? 100 : progress}%` }}
                                    ></div>
                                </div>
                                {isCancelled && <p className="text-red-500 text-xs font-bold mt-1 text-right uppercase">Đơn hàng đã hủy / hoàn về - Kho đã được tự động hoàn trả</p>}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap justify-end gap-3 pt-3 border-t border-gray-200">
                                {!isCancelled && order.status !== 'completed' && (
                                    <button
                                        onClick={() => {
                                            const reason = window.prompt('Nhập lý do hủy đơn (để Bếp và Admin nắm được):');
                                            if (reason !== null) {
                                                handleUpdateOrderStatus(order._id, 'cancelled', reason);
                                            }
                                        }}
                                        className="px-4 py-2 rounded-lg text-gray-600 font-bold hover:bg-gray-100 border border-gray-300 text-sm transition"
                                    >
                                        Hủy Đơn
                                    </button>
                                )}

                                {order.paymentStatus === 'unpaid' && !isCancelled && (
                                    <button
                                        onClick={() => {
                                            if (window.confirm('Xác nhận khách đã trả tiền mặt / quẹt thẻ thành công?')) {
                                                handleUpdatePaymentStatus(order._id, 'paid');
                                            }
                                        }}
                                        className="px-4 py-2 rounded-lg bg-green-50 text-green-700 font-bold border border-green-200 hover:bg-green-100 text-sm transition"
                                    >
                                        <i className="fas fa-dollar-sign mr-2"></i>
                                        Xác nhận Tiền mặt
                                    </button>
                                )}

                                {nextStep ? (
                                    <button
                                        onClick={() => handleUpdateOrderStatus(order._id, nextStep.key)}
                                        className="px-6 py-2 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white font-bold shadow-lg shadow-red-200 transition-all text-sm flex items-center gap-2"
                                    >
                                        <span>Tiếp theo:</span>
                                        <span className="uppercase">{nextStep.label}</span>
                                        <i className="fas fa-arrow-right"></i>
                                    </button>
                                ) : order.status === 'completed' ? (
                                    <span className="px-6 py-2 rounded-lg bg-green-100 text-green-700 font-bold border border-green-200">
                                        ✓ Đã Hoàn Thành & Đã Thu Tiền
                                    </span>
                                ) : null}
                            </div>
                        </div>
                    );
                })}
                {orders.length === 0 && <p className="text-center text-gray-400 py-8">Chưa có đơn hàng nào</p>}
            </div>
        </div>
    );
};

export default AdminOrders;
