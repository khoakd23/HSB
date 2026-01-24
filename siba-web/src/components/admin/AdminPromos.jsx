import React, { useState, useEffect } from 'react';

const AdminPromos = () => {
    const [promoCodes, setPromoCodes] = useState([]);
    const [newPromo, setNewPromo] = useState({ code: '', type: 'amount', discount: 0, minOrder: 0, usageLimit: 0, expirationDate: '' });

    useEffect(() => {
        fetchPromos();
    }, []);

    const fetchPromos = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch('http://localhost:3001/api/promocode/all', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await res.json();
            setPromoCodes(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddPromo = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:3001/api/promocode', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(newPromo)
            });
            if (response.ok) {
                const data = await response.json();
                setPromoCodes([...promoCodes, data]);
                setNewPromo({ code: '', type: 'amount', discount: 0, minOrder: 0, usageLimit: 0, expirationDate: '' });
                alert('Thêm mã giảm giá thành công!');
            } else {
                alert('Lỗi khi thêm mã');
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeletePromo = async (id) => {
        if (window.confirm('Bạn chắc chắn muốn xóa mã này?')) {
            const token = localStorage.getItem('token');
            try {
                await fetch(`http://localhost:3001/api/promocode/${id}`, {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${token}` }
                });
                setPromoCodes(promoCodes.filter(p => p._id !== id));
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="space-y-6">
            {/* Add Promo Form */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#4A1D1D' }}>Thêm Mã Giảm Giá</h2>
                <form onSubmit={handleAddPromo} className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    <input
                        type="text"
                        placeholder="Mã Code (VD: TET2025)"
                        value={newPromo.code}
                        onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value.toUpperCase() })}
                        className="border border-gray-300 rounded px-3 py-2 col-span-1"
                        required
                    />
                    <select
                        value={newPromo.type}
                        onChange={(e) => setNewPromo({ ...newPromo, type: e.target.value })}
                        className="border border-gray-300 rounded px-3 py-2 col-span-1"
                    >
                        <option value="amount">Giảm tiền (VNĐ)</option>
                        <option value="percent">Giảm %</option>
                        <option value="shipping">Freeship</option>
                    </select>
                    <input
                        type="number"
                        placeholder="Giá trị giảm"
                        value={newPromo.discount}
                        onChange={(e) => setNewPromo({ ...newPromo, discount: parseFloat(e.target.value) })}
                        className="border border-gray-300 rounded px-3 py-2 col-span-1"
                        required
                    />
                    <input
                        type="number"
                        placeholder="Đơn tối thiểu"
                        value={newPromo.minOrder}
                        onChange={(e) => setNewPromo({ ...newPromo, minOrder: parseFloat(e.target.value) })}
                        className="border border-gray-300 rounded px-3 py-2 col-span-1"
                    />
                    <input
                        type="number"
                        placeholder="Giới hạn dùng"
                        value={newPromo.usageLimit}
                        onChange={(e) => setNewPromo({ ...newPromo, usageLimit: parseInt(e.target.value) })}
                        className="border border-gray-300 rounded px-3 py-2 col-span-1"
                    />
                    <button
                        type="submit"
                        className="text-white font-bold py-2 px-4 rounded transition bg-[#DC2626] hover:bg-[#991B1B] col-span-1"
                    >
                        Thêm Mã
                    </button>
                </form>
            </div>

            {/* Promos List */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#4A1D1D' }}>Danh Sách Mã Giảm Giá</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead style={{ backgroundColor: '#DC262610' }}>
                            <tr>
                                <th className="px-4 py-3 text-left">Code</th>
                                <th className="px-4 py-3 text-left">Loại</th>
                                <th className="px-4 py-3 text-left">Giá Trị</th>
                                <th className="px-4 py-3 text-left">Đơn Tối Thiểu</th>
                                <th className="px-4 py-3 text-left">Hạn Dùng</th>
                                <th className="px-4 py-3 text-left">Thao Tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {promoCodes.map((promo) => (
                                <tr key={promo._id} className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-3 font-bold text-[#DC2626]">{promo.code}</td>
                                    <td className="px-4 py-3">{promo.type === 'amount' ? 'Tiền mặt' : promo.type === 'percent' ? 'Phần trăm' : 'Freeship'}</td>
                                    <td className="px-4 py-3">{promo.discount.toLocaleString()}</td>
                                    <td className="px-4 py-3">{promo.minOrder.toLocaleString()}₫</td>
                                    <td className="px-4 py-3">{promo.expirationDate ? new Date(promo.expirationDate).toLocaleDateString() : 'Vĩnh viễn'}</td>
                                    <td className="px-4 py-3">
                                        <button
                                            onClick={() => handleDeletePromo(promo._id)}
                                            className="px-3 py-1 rounded text-white text-xs font-bold bg-[#DC2626]"
                                        >
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {promoCodes.length === 0 && <p className="text-center text-gray-400 py-4">Chưa có mã giảm giá nào</p>}
                </div>
            </div>
        </div>
    );
};

export default AdminPromos;
