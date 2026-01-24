import React, { useState, useEffect } from 'react';

const CashierDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('unpaid'); // 'all', 'paid', 'unpaid'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
        // Poll for new orders every 30 seconds
        const interval = setInterval(fetchOrders, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:3001/api/order', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            setOrders(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePayment = async (orderId) => {
        if (!window.confirm('Xác nhận đã nhận tiền cho đơn hàng này?')) return;

        try {
            const res = await fetch(`http://localhost:3001/api/order/${orderId}/payment`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ paymentStatus: 'paid' })
            });

            if (res.ok) {
                // Update local state
                setOrders(prev => prev.map(o =>
                    o._id === orderId ? { ...o, paymentStatus: 'paid' } : o
                ));
            } else {
                alert('Có lỗi xảy ra khi cập nhật trạng thái');
            }
        } catch (err) {
            console.error(err);
            alert('Lỗi kết nối');
        }
    };

    const filteredOrders = orders.filter(order => {
        if (filter === 'all') return true;
        return order.paymentStatus === filter;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Newest first

    return (
        <div className="min-h-screen bg-gray-100 font-sans">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-900">💰 Thu Ngân</h1>
                    <button
                        onClick={() => {
                            localStorage.removeItem('token');
                            localStorage.removeItem('admin');
                            window.location.href = '/admin/login';
                        }}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                        Đăng Xuất
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {/* Filters */}
                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => setFilter('unpaid')}
                        className={`px-4 py-2 rounded font-bold ${filter === 'unpaid' ? 'bg-red-600 text-white' : 'bg-white text-gray-700'}`}
                    >
                        Chưa Thanh Toán ({orders.filter(o => o.paymentStatus === 'unpaid').length})
                    </button>
                    <button
                        onClick={() => setFilter('paid')}
                        className={`px-4 py-2 rounded font-bold ${filter === 'paid' ? 'bg-green-600 text-white' : 'bg-white text-gray-700'}`}
                    >
                        Đã Thanh Toán ({orders.filter(o => o.paymentStatus === 'paid').length})
                    </button>
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded font-bold ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                    >
                        Tất Cả
                    </button>
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                    {loading ? <p>Đang tải đơn hàng...</p> : filteredOrders.map(order => (
                        <div key={order._id} className="bg-white p-6 rounded-lg shadow border-l-4 border-l-gray-300 flex justify-between items-center">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-lg font-bold text-gray-800">#{order.orderNumber}</span>
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                        order.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {order.status}
                                    </span>
                                    <span className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString('vi-VN')}</span>
                                </div>
                                <div className="text-gray-600">
                                    <p><span className="font-bold">Khách:</span> {order.customerName || 'Khách lẻ'} - {order.customerPhone}</p>
                                    <p><span className="font-bold">Tổng tiền:</span> <span className="text-red-600 font-bold text-lg">{order.totalAmount.toLocaleString()}₫</span></p>
                                    <p><span className="font-bold">Phương thức:</span> {order.paymentMethod === 'momo' ? 'MoMo' : 'Tiền mặt'}</p>
                                </div>
                                <div className="mt-2 text-sm text-gray-500">
                                    {order.items.map((item, idx) => (
                                        <span key={idx} className="mr-3">• {item.menuItem?.name} (x{item.quantity})</span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                                {order.paymentStatus === 'unpaid' ? (
                                    <button
                                        onClick={() => handlePayment(order._id)}
                                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow transition-all transform hover:scale-105"
                                    >
                                        💵 Xác Nhận Thu Tiền
                                    </button>
                                ) : (
                                    <div className="flex items-center gap-2 text-green-600 font-bold text-lg border-2 border-green-600 px-4 py-2 rounded-lg bg-green-50">
                                        <i className="fas fa-check-circle"></i> Đã Thanh Toán
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {filteredOrders.length === 0 && <p className="text-gray-500 text-center py-10">Không có đơn hàng nào.</p>}
                </div>
            </main>
        </div>
    );
};

export default CashierDashboard;
