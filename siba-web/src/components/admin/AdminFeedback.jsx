import React, { useState, useEffect } from 'react';

const AdminFeedback = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    const fetchFeedbacks = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/feedback');
            const data = await response.json();
            setFeedbacks(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching feedbacks:', error);
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const response = await fetch(`http://localhost:3001/api/feedback/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (response.ok) {
                fetchFeedbacks();
            }
        } catch (error) {
            console.error('Error updating feedback status:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa phản hồi này?')) return;
        try {
            const response = await fetch(`http://localhost:3001/api/feedback/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                fetchFeedbacks();
            }
        } catch (error) {
            console.error('Error deleting feedback:', error);
        }
    };

    if (loading) return <div className="p-6">Đang tải...</div>;

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Quản Lý Phản Hồi</h1>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    Tổng: {feedbacks.length}
                </span>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Khách hàng</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Liên hệ</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Nội dung</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Ngày gửi</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Trạng thái</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {feedbacks.map((fb) => (
                            <tr key={fb._id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 font-bold text-gray-800">{fb.fullName}</td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-600">{fb.email}</div>
                                    <div className="text-sm text-gray-400">{fb.phone}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate" title={fb.content}>
                                    {fb.content}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {new Date(fb.createdAt).toLocaleString('vi-VN')}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-lg text-xs font-bold ${fb.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                                        }`}>
                                        {fb.status === 'pending' ? 'Chưa xem' : 'Đã xem'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2">
                                        {fb.status === 'pending' && (
                                            <button
                                                onClick={() => handleUpdateStatus(fb._id, 'reviewed')}
                                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                                                title="Đánh dấu đã xem"
                                            >
                                                <i className="fas fa-check"></i>
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(fb._id)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                            title="Xóa"
                                        >
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminFeedback;
