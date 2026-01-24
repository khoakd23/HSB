import React, { useState, useEffect } from 'react';

const AdminStores = () => {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newStore, setNewStore] = useState({ name: '', address: '', phone: '', hours: '', region: 'north' });

    useEffect(() => {
        fetchStores();
    }, []);

    const fetchStores = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/branch');
            const data = await res.json();
            setStores(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddStore = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:3001/api/branch', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newStore)
            });
            if (res.ok) {
                alert('Thêm chi nhánh thành công!');
                setNewStore({ name: '', address: '', phone: '', hours: '', region: 'north' });
                fetchStores();
            } else {
                alert('Thêm thất bại');
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteStore = async (storeId) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa chi nhánh này?')) return;
        try {
            const res = await fetch(`http://localhost:3001/api/branch/${storeId}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setStores(stores.filter(s => s._id !== storeId));
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-6">
            {/* Add Store Form */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#4A1D1D' }}>Thêm Chi Nhánh Mới</h2>
                <form onSubmit={handleAddStore} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                    <input
                        type="text"
                        placeholder="Tên chi nhánh"
                        value={newStore.name}
                        onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
                        className="border border-gray-300 rounded px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Địa chỉ"
                        value={newStore.address}
                        onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
                        className="border border-gray-300 rounded px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Số điện thoại"
                        value={newStore.phone}
                        onChange={(e) => setNewStore({ ...newStore, phone: e.target.value })}
                        className="border border-gray-300 rounded px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Giờ mở cửa"
                        value={newStore.hours}
                        onChange={(e) => setNewStore({ ...newStore, hours: e.target.value })}
                        className="border border-gray-300 rounded px-3 py-2"
                        required
                    />
                    <select
                        value={newStore.region}
                        onChange={(e) => setNewStore({ ...newStore, region: e.target.value })}
                        className="border border-gray-300 rounded px-3 py-2"
                    >
                        <option value="north">Miền Bắc</option>
                        <option value="central">Miền Trung</option>
                        <option value="south">Miền Nam</option>
                    </select>
                    <button
                        type="submit"
                        className="text-white font-bold py-2 px-4 rounded transition bg-[#DC2626] hover:bg-[#991B1B]"
                    >
                        Thêm
                    </button>
                </form>
            </div>

            {/* Stores List */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#4A1D1D' }}>Danh Sách Chi Nhánh ({stores.length})</h2>
                {loading ? <p>Đang tải...</p> : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {stores.map((store) => (
                            <div key={store._id} className="border-2 border-gray-200 rounded-lg p-4 relative overflow-hidden"
                                style={{ borderColor: store.region === 'north' ? '#DC262633' : store.region === 'central' ? '#EAB30833' : '#3B82F633' }}>
                                <div className={`absolute top-0 right-0 px-2 py-1 text-xs font-bold text-white rounded-bl-lg ${store.region === 'north' ? 'bg-red-500' :
                                        store.region === 'central' ? 'bg-yellow-500' : 'bg-blue-500'
                                    }`}>
                                    {store.region === 'north' ? 'Miền Bắc' : store.region === 'central' ? 'Miền Trung' : 'Miền Nam'}
                                </div>
                                <h3 className="font-bold text-lg" style={{ color: '#4A1D1D' }}>{store.name}</h3>
                                <p className="text-sm text-gray-600 mt-2">📍 {store.address}</p>
                                <p className="text-sm text-gray-600 mt-1">📞 {store.phone}</p>
                                <p className="text-sm text-gray-600 mt-1">🕒 {store.openingHours || store.hours}</p>
                                <button
                                    onClick={() => handleDeleteStore(store._id)}
                                    className="mt-3 px-3 py-1 rounded text-white text-xs font-bold bg-[#DC2626] hover:bg-[#991B1B]"
                                >
                                    Xóa Chi Nhánh
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminStores;
