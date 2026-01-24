import React, { useEffect, useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';

const AdminHome = () => {
    const [stats, setStats] = useState({
        totalRevenue: 0,
        totalOrders: 0,
        pendingOrders: 0,
        totalVisits: 8520
    });
    const [revenueData, setRevenueData] = useState([]);
    const [statusData, setStatusData] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('token');
            // Fetch Orders for calculation (In a real app, backend should provide aggregated stats)
            const res = await fetch('http://localhost:3001/api/order', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const orders = await res.json();

            if (Array.isArray(orders)) {
                // 1. Calculate Summary Stats
                const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
                const totalOrders = orders.length;
                const pendingOrders = orders.filter(o => o.status === 'pending').length;

                setStats(prev => ({ ...prev, totalRevenue, totalOrders, pendingOrders }));

                // 2. Prepare Revenue Chart Data (Last 7 Days)
                const last7Days = [...Array(7)].map((_, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() - i);
                    return d.toISOString().split('T')[0];
                }).reverse();

                const chartData = last7Days.map(date => {
                    const dayRevenue = orders
                        .filter(o => o.createdAt.startsWith(date))
                        .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
                    return { name: date.split('-').slice(1).join('/'), revenue: dayRevenue };
                });
                setRevenueData(chartData);

                // 3. Prepare Status Pie Chart Data
                const statusCounts = orders.reduce((acc, order) => {
                    acc[order.status] = (acc[order.status] || 0) + 1;
                    return acc;
                }, {});

                const pieData = Object.keys(statusCounts).map(key => ({
                    name: key,
                    value: statusCounts[key]
                }));
                setStatusData(pieData);

                // 4. Fetch Real Visits
                const statsRes = await fetch('http://localhost:3001/api/stats');
                const statsData = await statsRes.json();

                setStats(prev => ({
                    ...prev,
                    totalRevenue,
                    totalOrders,
                    pendingOrders,
                    totalVisits: statsData.totalVisits || 0
                }));
            }

        } catch (err) {
            console.error(err);
        }
    };

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#DC2626', '#8884d8'];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-black text-[#4A1D1D]">Bảng Điều Khiển Tổng Quan</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm">Tổng Doanh Thu</p>
                        <h3 className="text-2xl font-black text-[#DC2626]">{stats.totalRevenue.toLocaleString()}₫</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#DC2626]">
                        <i className="fas fa-coins text-xl"></i>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm">Tổng Đơn Hàng</p>
                        <h3 className="text-2xl font-black text-[#4A1D1D]">{stats.totalOrders}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                        <i className="fas fa-shopping-cart text-xl"></i>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm">Đơn Chờ Xử Lý</p>
                        <h3 className="text-2xl font-black text-orange-500">{stats.pendingOrders}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                        <i className="fas fa-clock text-xl"></i>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm">Lượt Truy Cập</p>
                        <h3 className="text-2xl font-black text-purple-600">{stats.totalVisits.toLocaleString()}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                        <i className="fas fa-users text-xl"></i>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-700 mb-6">Biểu Đồ Doanh Thu (7 Ngày Gần Nhất)</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <RechartsTooltip formatter={(value) => value.toLocaleString() + '₫'} />
                                <Legend />
                                <Bar dataKey="revenue" name="Doanh Thu" fill="#DC2626" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Status Pie Chart */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-700 mb-6">Tỷ Lệ Trạng Thái Đơn Hàng</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminHome;
