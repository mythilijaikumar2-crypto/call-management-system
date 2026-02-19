import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock, HiOutlineExclamation, HiOutlineUsers, HiOutlineUserGroup } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import StatCard from '../../components/StatCard';
import api from '../../services/api';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

export default function AdminDashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/analytics').then(res => {
            setData(res.data.analytics);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    if (loading || !data) {
        return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading dashboard...</div>;
    }

    const pieData = [
        { name: 'Completed', value: data.completedTasks },
        { name: 'In Progress', value: data.pendingTasks },
        { name: 'Not Started', value: data.notStartedTasks },
    ].filter(d => d.value > 0);

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Overview of your call management system</p>
                </div>
            </div>

            <div className="stats-grid">
                <StatCard icon={<HiOutlineClipboardList />} label="Total Tasks" value={data.totalTasks} color="green" delay={0} />
                <StatCard icon={<HiOutlineCheckCircle />} label="Completed" value={data.completedTasks} color="blue" delay={1} />
                <StatCard icon={<HiOutlineClock />} label="In Progress" value={data.pendingTasks} color="yellow" delay={2} />
                <StatCard icon={<HiOutlineExclamation />} label="Not Started" value={data.notStartedTasks} color="red" delay={3} />
                <StatCard icon={<HiOutlineUsers />} label="Employees" value={data.totalEmployees} color="green" delay={4} />
                <StatCard icon={<HiOutlineUserGroup />} label="Teams" value={data.totalTeams} color="blue" delay={5} />
            </div>

            <div className="charts-grid">
                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <h3>Task Status Distribution</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" animationDuration={1200}>
                                {pieData.map((entry, i) => <Cell key={i} fill={COLORS[i]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <h3>Team Performance</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={data.teamPerformance}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Bar dataKey="completed" fill="#22c55e" name="Completed" radius={[4, 4, 0, 0]} animationDuration={1200} />
                            <Bar dataKey="total" fill="#e5e7eb" name="Total" radius={[4, 4, 0, 0]} animationDuration={1200} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <h3>Monthly Trend</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={data.monthlyTrend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="created" stroke="#3b82f6" strokeWidth={2} name="Created" dot={{ r: 4 }} animationDuration={1500} />
                            <Line type="monotone" dataKey="completed" stroke="#22c55e" strokeWidth={2} name="Completed" dot={{ r: 4 }} animationDuration={1500} />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                    <h3>Employee Performance</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={data.employeePerformance.slice(0, 8)} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis type="number" tick={{ fontSize: 12 }} />
                            <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={90} />
                            <Tooltip />
                            <Bar dataKey="performance" fill="#22c55e" name="Performance %" radius={[0, 4, 4, 0]} animationDuration={1200} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>
        </PageTransition>
    );
}
