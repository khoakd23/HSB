import React, { useState, useEffect } from 'react';

const KitchenDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
        // Poll every 15s for kitchen
        const interval = setInterval(fetchOrders, 15000);
        return () => clearInterval(interval);
    }, []);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:3001/api/order', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            // Filter only active orders for kitchen
            const activeOrders = Array.isArray(data) ? data.filter(o =>
                ['pending', 'confirmed', 'preparing'].includes(o.status)
            ) : [];
            setOrders(activeOrders.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))); // Oldest first
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            const res = await fetch(`http://localhost:3001/api/order/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (res.ok) {
                setOrders(prev => prev.map(o =>
                    o._id === orderId ? { ...o, status: newStatus } : o
                ));

                // Remove from view if completed/shipping ?? Or keep them briefly?
                if (!['pending', 'confirmed', 'preparing'].includes(newStatus)) {
                    setTimeout(() => {
                        setOrders(prev => prev.filter(o => o._id !== orderId));
                    }, 2000); // Remove after 2s
                }
            }
        } catch (err) {
            console.error(err);
            alert('Lỗi cập nhật trạng thái');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-[#4A1D1D]">👨‍🍳 Bếp / Pha Chế</h1>
                    <button
                        onClick={() => {
                            localStorage.removeItem('token');
                            localStorage.removeItem('admin');
                            window.location.href = '/admin/login';
                        }}
                        className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                    >
                        Đăng Xuất
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {orders.map(order => (
                        <div key={order._id} className={`bg-white rounded-xl shadow-lg border-t-8 flex flex-col ${order.status === 'pending' ? 'border-red-500' :
                                order.status === 'confirmed' ? 'border-yellow-500' : 'border-blue-500'
                            }`}>
                            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                                <span className="font-black text-xl">#{order.orderNumber.slice(-6)}</span>
                                <span className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleTimeString('vi-VN')}</span>
                            </div>

                            <div className="p-4 flex-1">
                                <ul className="space-y-3">
                                    {order.items.map((item, idx) => (
                                        <li key={idx} className="flex justify-between items-start border-b border-dashed border-gray-200 pb-2 last:border-0">
                                            <span className="font-bold text-lg text-gray-800">{item.menuItem?.name}</span>
                                            <span className="font-black text-red-600 text-xl ml-4">x{item.quantity}</span>
                                        </li>
                                    ))}
                                </ul>
                                {order.notes && (
                                    <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded border border-yellow-200 italic text-sm">
                                        📝 Note: {order.notes}
                                    </div>
                                )}
                            </div>

                            <div className="p-4 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-2">
                                {order.status === 'pending' && (
                                    <button
                                        onClick={() => updateStatus(order._id, 'preparing')}
                                        className="col-span-2 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded text-lg transition"
                                    >
                                        🔥 Bắt Đầu Làm
                                    </button>
                                )}
                                {order.status === 'preparing' && (
                                    <button
                                        onClick={() => updateStatus(order._id, 'waiting_ship')}
                                        className="col-span-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded text-lg transition"
                                    >
                                        ✅ Đã Xong (Ra Món)
                                    </button>
                                )}
                                {order.status === 'confirmed' && ( // Should technically skip confirmed for kitchen?
                                    <button
                                        onClick={() => updateStatus(order._id, 'preparing')}
                                        className="col-span-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded text-lg transition"
                                    >
                                        👨‍🍳 Chuẩn Bị
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                {orders.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">😴</div>
                        <p className="text-gray-500 font-bold text-xl">Hiện không có đơn hàng nào cần làm.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default KitchenDashboard;
